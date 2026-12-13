import type { ComponentType } from 'react'
import type { Example } from '@/lib/registry'

// Every file in src/dialogs (generic) and src/projects/<name>/dialogs (project specific) is one example.
// The file exports `group`, `title` and a default component; the Code tab shows the whole file, so it can be copied as it is.
// Files are ordered by their name, so the number prefix decides the place.
type Mod = { group: string; title: string; default: ComponentType }
const mods = import.meta.glob<Mod>(['/src/dialogs/*.tsx', '/src/projects/*/dialogs/*.tsx'], { eager: true })
const raws = import.meta.glob<string>(['/src/dialogs/*.tsx', '/src/projects/*/dialogs/*.tsx'], { eager: true, query: '?raw', import: 'default' })
const base = (p: string) => p.slice(p.lastIndexOf('/') + 1)

export const dialogExamples = (): Example[] =>
  Object.keys(mods).sort((a, b) => base(a).localeCompare(base(b))).map((p) => {
    const Demo = mods[p].default
    return { title: mods[p].title, group: mods[p].group, preview: <Demo />, code: raws[p] }
  })
