import { ComponentPreview, H2, H3, P, PageIntro } from '@/components/docs'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { byFamily, examplesOf, families, stats, type Action } from '@/lib/cards'

const label: Record<Action, string> = { keep: 'Keep', same: 'Merge (same size)', variant: 'Becomes variant', rename: 'Rename', review: 'Needs review', other: 'Not a card' }
const tone: Record<Action, 'default' | 'secondary' | 'outline' | 'destructive'> = { keep: 'default', same: 'secondary', variant: 'secondary', rename: 'outline', review: 'destructive', other: 'outline' }
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export function cardsToc(id: string) {
  if (id === 'cards') return [{ id: 'families', label: 'Families', depth: 0 }, { id: 'why', label: 'Why merge', depth: 0 }]
  const ex = examplesOf(id)
  return [{ id: 'examples', label: 'Examples', depth: 0 }, ...ex.map((e) => ({ id: `ex-${slug(e.title)}`, label: e.title, depth: 1 })), { id: 'kits', label: 'In the Figma kits', depth: 0 }]
}

export function CardsOverview({ go }: { go: (id: string) => void }) {
  const s = stats()
  return (
    <>
      <PageIntro crumbs={['Docs', 'Cards']} title="Cards" description="The project has many card designs. They fall into six families that share one base.">
        <div className="flex flex-wrap gap-2 pt-1">
          <Badge variant="secondary">{s.total} cards in the kits</Badge>
          <Badge variant="secondary">{s.canonical} canonical cards</Badge>
          <Badge variant="secondary">{s.same} exact duplicates</Badge>
          <Badge variant="outline">{s.other} not cards</Badge>
        </div>
      </PageIntro>
      <H2 id="families">Families</H2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {families.map((f) => (
          <a key={f.id} href={`#/${f.id}`} onClick={(e) => { e.preventDefault(); go(f.id) }} className="no-underline">
            <Card className="h-full gap-2 py-4 transition-colors hover:bg-muted/50">
              <CardHeader className="gap-1 px-4">
                <CardTitle className="text-base">{f.title}</CardTitle>
                <CardDescription>{f.description}</CardDescription>
              </CardHeader>
              <CardContent className="px-4 text-xs text-muted-foreground">{f.rows.filter((x) => x.action !== 'other').length} cards in kits → {f.canonical.length} canonical</CardContent>
            </Card>
          </a>
        ))}
      </div>
      <H2 id="why">Why merge</H2>
      <P>The same card exists in the Web kit and the App kit under different names (Card/Base and BaseCard, Information Card three times, Ticket Card three times). Where the sizes are identical the two are the same card, so one component with a <code>platform</code> or <code>size</code> variant replaces them. Cards that look different on purpose become variants of one canonical card instead of separate components.</P>
      <P>In the Figma kits every card now carries a <code>[Cards audit]</code> note in its description saying whether it is canonical, a duplicate or a future variant. One typo was fixed (Highligh Card → Highlight Card). Nothing was merged or deleted yet: other files may use these components, so the actual merge is done after checking where each one is used.</P>
    </>
  )
}

export function CardsFamily({ id }: { id: string }) {
  const f = byFamily[id]
  const ex = examplesOf(id)
  return (
    <>
      <PageIntro crumbs={['Docs', 'Cards', f.title]} title={f.title} description={f.description}>
        <div className="flex flex-wrap gap-2 pt-1">
          {f.canonical.map((c) => <Badge key={c} variant="secondary" className="h-auto max-w-full whitespace-normal py-0.5">{c}</Badge>)}
        </div>
      </PageIntro>
      <H2 id="examples">Examples</H2>
      {ex.map((e) => (
        <div key={e.title}>
          <H3 id={`ex-${slug(e.title)}`}>{e.title}</H3>
          <ComponentPreview preview={<e.Demo />} code={e.code} />
        </div>
      ))}
      <H2 id="kits">In the Figma kits</H2>
      <P>Every card of this family found in the kits and what happens to it.</P>
      <div className="mt-4 overflow-x-auto rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow><TableHead>Component</TableHead><TableHead>Kit</TableHead><TableHead>Size</TableHead><TableHead>Action</TableHead></TableRow>
          </TableHeader>
          <TableBody>
            {f.rows.map((x) => (
              <TableRow key={x.kit + x.name + x.size}>
                <TableCell className="font-medium">{x.name}{x.note && <div className="text-xs font-normal text-muted-foreground">{x.note}</div>}</TableCell>
                <TableCell>{x.kit}</TableCell>
                <TableCell className="whitespace-nowrap text-muted-foreground">{x.size}</TableCell>
                <TableCell><Badge variant={tone[x.action]}>{label[x.action]}</Badge></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  )
}
