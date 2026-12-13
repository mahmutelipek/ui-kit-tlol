import { useState } from 'react'
import { Check, Clock, Flame, Gift, Sparkles, Star, Ticket, TriangleAlert, Utensils } from 'lucide-react'
import { ComponentPreview, H2, P, PageIntro } from '@/components/docs'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { badgeColorNames, badgeColors, badgeStyle, type BadgeColor } from '@/lib/badge-colors'
import { useT } from '@/lib/i18n'

export const badgesToc = [
  { id: 'matrix', label: 'Colors and looks', depth: 0 },
  { id: 'sizes', label: 'Sizes and shapes', depth: 0 },
  { id: 'extras', label: 'Dot, icon, remove', depth: 0 },
  { id: 'pool', label: 'Badges in use', depth: 0 },
  { id: 'primitives', label: 'Primitives', depth: 0 },
]

const looks = ['solid', 'subtle', 'outline'] as const

function Matrix() {
  return (
    <div className="flex w-full flex-col gap-4">
      {looks.map((look) => (
        <div key={look} className="flex flex-wrap items-center gap-2">
          {badgeColorNames.map((c) => (
            <Badge key={c} color={c} appearance={look}>{badgeColors[c].label}</Badge>
          ))}
        </div>
      ))}
    </div>
  )
}

function Removable() {
  const [tags, setTags] = useState(['Roller coasters', 'Water rides', 'Kids', 'Shows'])
  return (
    <div className="flex flex-wrap items-center gap-2">
      {tags.map((x, i) => (
        <Badge key={x} color={(['theme', 'blue', 'green', 'orange'] as BadgeColor[])[i % 4]} onRemove={() => setTags(tags.filter((y) => y !== x))}>{x}</Badge>
      ))}
      {tags.length === 0 && <Badge color="neutral" appearance="outline">No filters</Badge>}
    </div>
  )
}

const poolGroups: { title: string; items: { label: string; color: BadgeColor; look: (typeof looks)[number]; icon?: typeof Star; dot?: boolean }[] }[] = [
  { title: 'Ticket status', items: [
    { label: 'Available', color: 'green', look: 'subtle', dot: true },
    { label: 'Few left', color: 'amber', look: 'subtle', dot: true },
    { label: 'Sold out', color: 'red', look: 'solid' },
    { label: 'Coming soon', color: 'neutral', look: 'outline' },
    { label: 'Best seller', color: 'theme', look: 'solid', icon: Star },
    { label: 'Free entry', color: 'lime', look: 'subtle', icon: Gift },
  ] },
  { title: 'Ride info', items: [
    { label: 'Thrill', color: 'red', look: 'subtle', icon: Flame },
    { label: 'Family', color: 'blue', look: 'subtle' },
    { label: 'Kids', color: 'turquoise', look: 'subtle' },
    { label: 'Min 120 cm', color: 'neutral', look: 'outline' },
    { label: 'Wait 15 min', color: 'amber', look: 'outline', icon: Clock },
    { label: 'Closed today', color: 'neutral', look: 'solid' },
  ] },
  { title: 'Dining and shop', items: [
    { label: 'Restaurant', color: 'orange', look: 'subtle', icon: Utensils },
    { label: 'Vegan', color: 'green', look: 'outline' },
    { label: 'Gluten free', color: 'gold', look: 'subtle' },
    { label: '-20%', color: 'pink', look: 'solid' },
    { label: 'New', color: 'purple', look: 'solid', icon: Sparkles },
    { label: 'Gift card', color: 'yellow', look: 'solid', icon: Ticket },
  ] },
]

function Pool() {
  const t = useT()
  return (
    <div className="flex w-full flex-col gap-6">
      {poolGroups.map((g) => (
        <div key={g.title} className="flex flex-col gap-2">
          <span className="text-xs font-medium text-muted-foreground">{t(g.title)}</span>
          <div className="flex flex-wrap items-center gap-2">
            {g.items.map((i) => (
              <Badge key={i.label} color={i.color} appearance={i.look} dot={i.dot}>
                {i.icon && <i.icon />}
                {t(i.label)}
              </Badge>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function PrimitiveTable() {
  const t = useT()
  const stops = ['solid', 'solidOn', 'subtle', 'subtleText', 'line'] as const
  const names: Record<(typeof stops)[number], string> = { solid: 'Solid', solidOn: 'Solid text', subtle: 'Subtle', subtleText: 'Subtle text', line: 'Line' }
  return (
    <div className="my-6 overflow-x-auto rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t('Color')}</TableHead>
            {stops.map((s) => <TableHead key={s}>{t(names[s])}</TableHead>)}
          </TableRow>
        </TableHeader>
        <TableBody>
          {badgeColorNames.map((c) => {
            const style = badgeStyle(c)
            const vars = ['--b-solid', '--b-solid-on', '--b-subtle', '--b-subtle-text', '--b-line']
            return (
              <TableRow key={c}>
                <TableCell><Badge color={c}>{badgeColors[c].label}</Badge></TableCell>
                {stops.map((s, i) => (
                  <TableCell key={s}>
                    <span className="flex items-center gap-2">
                      <span className="size-4 shrink-0 rounded border" style={{ background: style[vars[i]] }} />
                      <code className="text-xs text-muted-foreground">{badgeColors[c][s].replace('@', '')}</code>
                    </span>
                  </TableCell>
                ))}
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}

export function BadgesPage() {
  const t = useT()
  return (
    <>
      <PageIntro crumbs={['Docs', 'Custom Components', 'Badges']} title="Badges" description="A badge pool built from the color primitives: 13 colors, 3 looks, 3 sizes." />

      <H2 id="matrix">Colors and looks</H2>
      <P className="text-muted-foreground">{t('Solid for the loudest state, subtle for most labels, outline for quiet ones. The Theme color follows Legends or Nickelodeon.')}</P>
      <ComponentPreview
        align="start"
        preview={<Matrix />}
        code={`<Badge color="theme" appearance="solid">Theme</Badge>
<Badge color="green" appearance="subtle">Green</Badge>
<Badge color="red" appearance="outline">Red</Badge>`}
      />

      <H2 id="sizes">Sizes and shapes</H2>
      <ComponentPreview
        align="start"
        preview={
          <div className="flex w-full flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge color="theme" appearance="solid" size="sm">Small</Badge>
              <Badge color="theme" appearance="solid">Medium</Badge>
              <Badge color="theme" appearance="solid" size="lg">Large</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge color="blue" shape="square" size="sm">Small</Badge>
              <Badge color="blue" shape="square">Medium</Badge>
              <Badge color="blue" shape="square" size="lg">Large</Badge>
            </div>
          </div>
        }
        code={`<Badge color="theme" appearance="solid" size="sm">Small</Badge>
<Badge color="blue" shape="square" size="lg">Large</Badge>`}
      />

      <H2 id="extras">Dot, icon, remove</H2>
      <ComponentPreview
        align="start"
        preview={
          <div className="flex w-full flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge color="green" dot>Open</Badge>
              <Badge color="amber" dot>Busy</Badge>
              <Badge color="red" dot>Closed</Badge>
              <Badge color="neutral" appearance="outline" dot>Draft</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge color="green"><Check />Verified</Badge>
              <Badge color="amber"><TriangleAlert />Check</Badge>
              <Badge color="theme" appearance="solid"><Star />Favorite</Badge>
            </div>
            <Removable />
          </div>
        }
        code={`<Badge color="green" dot>Open</Badge>
<Badge color="green"><Check />Verified</Badge>
<Badge color="theme" onRemove={() => remove("Kids")}>Kids</Badge>`}
      />

      <H2 id="pool">Badges in use</H2>
      <ComponentPreview align="start" preview={<Pool />} code={`<Badge color="green" dot>Available</Badge>
<Badge color="amber" dot>Few left</Badge>
<Badge color="red" appearance="solid">Sold out</Badge>
<Badge color="theme" appearance="solid"><Star />Best seller</Badge>`} />

      <H2 id="primitives">Primitives</H2>
      <P>{t('Every stop points at a color primitive, so changing a primitive changes the badge. The table is generated from the same data the component uses.')}</P>
      <PrimitiveTable />
    </>
  )
}
