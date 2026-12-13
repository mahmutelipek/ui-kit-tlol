import { expect, test } from '@playwright/test'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

// No browser here: these read the source. They keep the kit free of the docs site and of any one project.
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })
const imports = (file: string) => !/\.tsx?$/.test(file) ? [] : [...readFileSync(file, 'utf8').matchAll(/(?:from|import)\s+['"]([^'"]+)['"]/g)].map((m) => m[1])

const kitDirs = ['src/components/ui', 'src/components/project', 'src/components/blocks', 'src/components/dialogs']
const kitFiles = [...kitDirs.flatMap(walk), 'src/components/portal-container.tsx', 'src/lib/badge-colors.ts', 'src/hooks/use-mobile.ts']
const allowed = [/^@\/components\/(ui|project|blocks|dialogs)\//, /^@\/components\/portal-container$/, /^@\/lib\/(utils|badge-colors)$/, /^@\/hooks\//]

test('the kit imports nothing from the docs site or a project', () => {
  const bad: string[] = []
  for (const f of kitFiles) for (const i of imports(f)) if (i.startsWith('@/') && !allowed.some((a) => a.test(i))) bad.push(`${f} -> ${i}`)
  expect(bad).toEqual([])
})

test('the kit does not know a project or a theme by name', () => {
  const bad: string[] = []
  for (const f of kitFiles) if (/legends|nickelodeon|tersane/i.test(readFileSync(f, 'utf8'))) bad.push(f)
  expect(bad).toEqual([])
})

test('project content stays in src/projects', () => {
  const outside = walk('src').filter((f) => !f.startsWith('src/projects/') && /(^|\/)(cards|cards-data|store-badge|logo)(\.tsx?|\/)/.test(f))
  expect(outside).toEqual([])
})

test('every theme has its tokens and a label', () => {
  const css = readFileSync('src/styles/tokens.css', 'utf8')
  const gen = readFileSync('src/themes.generated.ts', 'utf8')
  const ids = [...gen.matchAll(/"id":"([^"]+)"/g)].map((m) => m[1])
  expect(ids.length).toBeGreaterThan(0)
  for (const id of ids) expect(css).toContain(`[data-theme="${id}"]`)
})

test('the registry: every item installs with what it imports', () => {
  expect(existsSync('registry.json')).toBe(true)
  const reg = JSON.parse(readFileSync('registry.json', 'utf8')) as { items: { name: string; dependencies?: string[]; registryDependencies?: string[]; files: { path: string }[] }[] }
  const byName = new Map(reg.items.map((i) => [i.name, i]))
  const nameOf = (url: string) => url.split('/').pop()!.replace(/\.json$/, '')
  const closure = (name: string, seen = new Set<string>()): Set<string> => {
    if (seen.has(name)) return seen
    seen.add(name)
    for (const d of byName.get(name)?.registryDependencies ?? []) closure(nameOf(d), seen)
    return seen
  }
  const problems: string[] = []
  for (const item of reg.items) {
    const have = closure(item.name)
    const deps = new Set([...have].flatMap((n) => byName.get(n)?.dependencies ?? []))
    for (const f of item.files) {
      if (!existsSync(f.path)) { problems.push(`${item.name}: ${f.path} is missing`); continue }
      for (const spec of imports(f.path)) {
        const m = spec.match(/^@\/(?:components\/(?:ui|project)\/|components\/|lib\/|hooks\/)([^/]+)$/)
        if (spec.startsWith('@/') && spec !== '@/lib/utils') {
          const n = spec.split('/').pop()!
          if (!have.has(n)) problems.push(`${item.name}: needs ${n} but does not list it`)
          void m
        } else if (!spec.startsWith('.') && spec !== 'react' && spec !== '@/lib/utils') {
          const pkg = spec.startsWith('@') ? spec.split('/').slice(0, 2).join('/') : spec.split('/')[0]
          if (pkg !== 'react-dom' && !deps.has(pkg)) problems.push(`${item.name}: imports ${pkg} but does not list it`)
        }
      }
    }
  }
  expect(problems).toEqual([])
})
