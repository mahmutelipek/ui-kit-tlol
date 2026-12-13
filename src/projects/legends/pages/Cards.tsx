import { ComponentPreview, H2, H3, P, PageIntro } from '@/components/docs'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { byFamily, examplesOf, type Action } from '@/projects/legends/cards-data'
import { useT } from '@/lib/i18n'

const label: Record<Action, string> = { keep: 'Keep', same: 'Merge (same size)', variant: 'Becomes variant', rename: 'Rename', review: 'Needs review', other: 'Not a card' }
const tone: Record<Action, 'default' | 'secondary' | 'outline' | 'destructive'> = { keep: 'default', same: 'secondary', variant: 'secondary', rename: 'outline', review: 'destructive', other: 'outline' }
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export function cardsToc(id: string) {
  const ex = examplesOf(id)
  return [{ id: 'examples', label: 'Examples', depth: 0 }, ...ex.map((e) => ({ id: `ex-${slug(e.title)}`, label: e.title, depth: 1 })), { id: 'kits', label: 'In the Figma kits', depth: 0 }]
}

export function CardsFamily({ id }: { id: string }) {
  const t = useT()
  const f = byFamily[id]
  const ex = examplesOf(id)
  return (
    <>
      <PageIntro crumbs={['Docs', 'Custom Components', f.title]} title={f.title} description={f.description}>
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
            <TableRow><TableHead>{t('Component')}</TableHead><TableHead>{t('Kit')}</TableHead><TableHead>{t('Size')}</TableHead><TableHead>{t('Action')}</TableHead></TableRow>
          </TableHeader>
          <TableBody>
            {f.rows.map((x) => (
              <TableRow key={x.kit + x.name + x.size}>
                <TableCell className="font-medium">{x.name}{x.note && <div className="text-xs font-normal text-muted-foreground">{x.note}</div>}</TableCell>
                <TableCell>{x.kit}</TableCell>
                <TableCell className="whitespace-nowrap text-muted-foreground">{x.size}</TableCell>
                <TableCell><Badge variant={tone[x.action]}>{t(label[x.action])}</Badge></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  )
}
