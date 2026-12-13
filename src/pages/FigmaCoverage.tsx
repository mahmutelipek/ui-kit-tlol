import { H2, P, PageIntro } from '@/components/docs'
import { Badge } from '@/components/ui/badge'
import { useT } from '@/lib/i18n'

const codeOnly = ['Sheet', 'Toggle', 'Toggle Group', 'Hover Card', 'Menubar', 'Resizable', 'Scroll Area', 'Sidebar', 'Kbd', 'Label', 'Chart', 'Table', 'Data Table', 'Native Select', 'Typography']
const appMissing = ['Breadcrumb', 'Calendar', 'Card', 'Collapsible', 'Combobox', 'Command', 'Context Menu', 'Dropdown Menu', 'Form', 'Navigation Menu', 'Sonner', 'Tooltip']
const figmaOnly = ['Hero', 'Native Picker']
const waiting = [
  'Touch targets: on a touch screen every control has a 44 px hit area.',
  'No dark mode in the kits. The Dark mode is removed from the App kit.',
  'The mode in the App and Nickelodeon kits is still called Light. The Website kit calls it Default.',
]
const sameJob: [string, string][] = [['Pop up', 'Dialog'], ['Bottom Sheet', 'Drawer']]

export const coverageToc = [
  { id: 'code-only', label: 'In code, not in Figma', depth: 0 },
  { id: 'figma-only', label: 'In Figma, not in code', depth: 0 },
  { id: 'app-missing', label: 'Missing in the App kit', depth: 0 },
  { id: 'waiting', label: 'Decided, waiting for Figma', depth: 0 },
]

const List = ({ items }: { items: string[] }) => (
  <ul className="mt-4 flex flex-wrap gap-2">{items.map((i) => <li key={i}><Badge variant="secondary">{i}</Badge></li>)}</ul>
)

export function FigmaCoveragePage() {
  const t = useT()
  return (
    <>
      <PageIntro crumbs={['Docs', 'Foundations', 'Figma coverage']} title="Figma coverage" description="Where the code kit and the Figma kits do not match yet. Read from the kits, nothing was changed in Figma." />
      <H2 id="code-only">In code, not in Figma</H2>
      <P>These components exist here and have no component in the Website or App kit.</P>
      <List items={codeOnly} />
      <H2 id="figma-only">In Figma, not in code</H2>
      <P>Built in the kits and not built here yet.</P>
      <List items={figmaOnly} />
      <P>These do the same job as a component that exists here.</P>
      <ul className="mt-4 flex flex-col gap-1 text-sm">{sameJob.map(([a, b]) => <li key={a}><span className="font-medium">{a}</span> <span className="text-muted-foreground">→</span> {b}</li>)}</ul>
      <H2 id="app-missing">Missing in the App kit</H2>
      <P>The Website kit has these and the App kit does not.</P>
      <List items={appMissing} />
      <H2 id="waiting">Decided, waiting for Figma</H2>
      <P>Agreed for the kit and already in code. Figma is not changed yet.</P>
      <ul className="mt-4 flex list-disc flex-col gap-2 pl-6 text-sm leading-7">
        {waiting.map((w) => <li key={w}>{t(w)}</li>)}
      </ul>
    </>
  )
}
