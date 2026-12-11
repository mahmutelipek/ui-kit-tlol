import { ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { LightScope, useLightVars } from '@/components/light-scope'
import { Code, CodeBlock, H2, P, PageIntro } from '@/components/docs'
import { useSettings } from '@/lib/settings'
import { registry } from '@/lib/registry'

function SampleCard({ id }: { id: string }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Family day pass</CardTitle>
        <CardDescription>Entry for 2 adults and 2 children.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor={`e-${id}`}>Email</FieldLabel>
            <Input id={`e-${id}`} placeholder="you@example.com" />
          </Field>
          <div className="flex items-center gap-2">
            <Checkbox id={`c-${id}`} defaultChecked />
            <Label htmlFor={`c-${id}`}>Send me offers</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch id={`s-${id}`} defaultChecked />
            <Label htmlFor={`s-${id}`}>Priority entry</Label>
          </div>
        </FieldGroup>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2">
        <Button>Buy now <ArrowRight /></Button>
        <Button variant="secondary">Details</Button>
        <Button variant="outline">Save</Button>
        <Badge>New</Badge>
      </CardFooter>
    </Card>
  )
}

export function Home({ go }: { go: (id: string) => void }) {
  return (
    <>
      <div className="flex flex-col items-start gap-4">
        <Badge variant="secondary">v0.1</Badge>
        <h1 className="scroll-m-20 text-4xl font-bold tracking-tight text-balance sm:text-5xl">Legends UI</h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          shadcn/ui, themed for The Land of Legends. Real shadcn components; colors and radius come from the Figma variables, so switching theme or mode re-skins everything.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => go('button')}>Browse components <ArrowRight /></Button>
          <Button variant="outline" onClick={() => go('theming')}>How theming works</Button>
        </div>
      </div>

      <H2 id="themes">One component set, two themes</H2>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {(['legends', 'nickelodeon'] as const).map((t) => (
          <div key={t}>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-medium capitalize">{t}</span>
              <Badge variant="outline" className="font-mono">data-theme="{t}"</Badge>
            </div>
            <LightScope theme={t} className="rounded-xl border p-4">
              <SampleCard id={t} />
            </LightScope>
          </div>
        ))}
      </div>

      <H2 id="components">Components</H2>
      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {registry.map((r) => (
          <button key={r.id} onClick={() => go(r.id)} className="cursor-pointer rounded-lg border bg-card p-3 text-left text-sm font-medium transition-colors hover:bg-accent">
            {r.title}
          </button>
        ))}
      </div>
    </>
  )
}

const mapping: [string, string][] = [
  ['--background', 'surface-page'],
  ['--foreground', 'text-primary'],
  ['--card', 'surface-card'],
  ['--popover', 'surface-card'],
  ['--primary', 'action-primary-default'],
  ['--primary-foreground', 'action-primary-on'],
  ['--secondary', 'action-secondary-default'],
  ['--secondary-foreground', 'action-secondary-on'],
  ['--muted', 'surface-muted'],
  ['--muted-foreground', 'text-tertiary'],
  ['--accent', 'surface-muted'],
  ['--destructive', 'feedback-error-default'],
  ['--border', 'border-default'],
  ['--input', 'border-strong'],
  ['--ring', 'border-focus'],
  ['--radius', 'shape-radius-control-md'],
]

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border p-2">
      <span className="size-10 shrink-0 rounded-md border" style={{ background: value }} />
      <span className="min-w-0 text-sm">
        <span className="block truncate font-medium">{name}</span>
        <span className="block truncate font-mono text-xs text-muted-foreground">{value}</span>
      </span>
    </div>
  )
}

export function Theming() {
  const { theme } = useSettings()
  const values = useLightVars(mapping.map(([v]) => v))
  return (
    <>
      <PageIntro crumbs={['Docs', 'Theming']} title="Theming" description="shadcn components read a handful of CSS variables. Here they are pointed at the Figma Theme tokens." />
      <H2 id="how">How it works</H2>
      <P>
        The Figma <Code>Theme</Code> collection has two modes, <Code>Legends</Code> and <Code>Nickelodeon</Code>. In code each mode is a <Code>data-theme</Code> value. The standard shadcn variables
        (<Code>--primary</Code>, <Code>--radius</Code>, ...) are aliases of those tokens, so components never contain a brand value.
      </P>
      <CodeBlock
        className="mt-4"
        code={`<html data-theme="legends" data-mode="dark">

:root, [data-theme] {
  --background: var(--surface-page);
  --primary: var(--action-primary-default);
  --radius: var(--shape-radius-control-md);
  /* ... */
}`}
      />
      <H2 id="mapping">Variable mapping</H2>
      <P className="text-muted-foreground">Live values for the current selection ({theme}).</P>
      <div className="mt-4 rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>shadcn variable</TableHead>
              <TableHead>Figma token</TableHead>
              <TableHead>Value now</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mapping.map(([v, t]) => (
              <TableRow key={v}>
                <TableCell className="font-mono text-xs">{v}</TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">{t}</TableCell>
                <TableCell className="font-mono text-xs">
                  <span className="inline-flex items-center gap-2">
                    {values[v]?.startsWith('#') && <span className="size-4 rounded-sm border" style={{ background: values[v] }} />}
                    {values[v]}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <H2 id="dark">Dark mode</H2>
      <P>
        Dark mode overrides only the semantic Theme tokens (surfaces, text, borders, action colors), in <Code>src/styles/dark.css</Code>. The Figma file has no dark mode yet, so these values live in code only.
      </P>
    </>
  )
}

const semantic = ['--background', '--foreground', '--card', '--popover', '--primary', '--primary-foreground', '--secondary', '--secondary-foreground', '--muted', '--muted-foreground', '--accent', '--destructive', '--border', '--input', '--ring']
const steps = ['25', '50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950']

export function Colors() {
  const { theme } = useSettings()
  const scale = theme === 'legends' ? 'brand' : 'nick-purple'
  const names = [...semantic, ...steps.map((s) => `--color-${scale}-${s}`)]
  const values = useLightVars(names)
  return (
    <>
      <PageIntro crumbs={['Docs', 'Foundations', 'Colors']} title="Colors" description="Semantic variables used by every component, and the brand scale behind the current theme." />
      <H2 id="semantic">Semantic</H2>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {semantic.map((n) => <Swatch key={n} name={n} value={values[n] ?? ''} />)}
      </div>
      <H2 id="scale">Brand scale ({scale})</H2>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {steps.map((s) => <Swatch key={s} name={`${scale}-${s}`} value={values[`--color-${scale}-${s}`] ?? ''} />)}
      </div>
    </>
  )
}

export function Radius() {
  const values = useLightVars(['--radius', '--shape-radius-control-sm', '--shape-radius-control-md', '--shape-radius-control-xl', '--shape-radius-card', '--shape-radius-dialog'])
  return (
    <>
      <PageIntro crumbs={['Docs', 'Foundations', 'Radius']} title="Radius" description="One variable, --radius. shadcn derives sm, md, lg and xl from it. Legends uses 12 everywhere, Nickelodeon steps 10 / 12 / 12 / 14 across control sizes." />
      <H2 id="scale">Scale</H2>
      <LightScope className="mt-6 flex flex-wrap gap-6 rounded-lg border p-6">
        {(['sm', 'md', 'lg', 'xl'] as const).map((s) => (
          <div key={s} className="flex flex-col items-center gap-2">
            <div className={`size-20 border-2 border-primary bg-primary/10 rounded-${s}`} />
            <span className="font-mono text-xs text-muted-foreground">rounded-{s}</span>
          </div>
        ))}
      </LightScope>
      <H2 id="tokens">Figma tokens</H2>
      <div className="mt-4 rounded-lg border">
        <Table>
          <TableBody>
            {Object.entries(values).map(([k, v]) => (
              <TableRow key={k}>
                <TableCell className="font-mono text-xs">{k}</TableCell>
                <TableCell className="font-mono text-xs">{v}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  )
}
