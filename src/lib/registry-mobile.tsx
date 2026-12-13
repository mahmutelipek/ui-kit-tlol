import { useState, type ReactNode } from 'react'
import { BellIcon, ChevronRightIcon, PencilIcon, Share2Icon, Trash2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PortalContainerContext } from '@/components/portal-container'
import { ActionSheet } from '@/components/mobile/action-sheet'
import { BottomSheet } from '@/components/mobile/bottom-sheet'
import { LargeTitleHeader } from '@/components/mobile/large-title-header'
import { PullToRefresh } from '@/components/mobile/pull-to-refresh'
import { SearchBar } from '@/components/mobile/search-bar'
import { SegmentedControl } from '@/components/mobile/segmented-control'
import { StatusBar } from '@/components/mobile/status-bar'
import { SwipeRow } from '@/components/mobile/swipe-row'
import type { Item } from '@/lib/registry'

export const MOBILE_IDS = new Set(['bottom-sheet', 'action-sheet', 'status-bar', 'large-title-header', 'search-bar', 'segmented-control', 'swipe-row', 'pull-to-refresh'])

/** A phone sized box. Sheets and dialogs open inside it, not over the docs. */
function Phone({ children, height = 520 }: { children: ReactNode; height?: number }) {
  const [el, setEl] = useState<HTMLElement | null>(null)
  return (
    <div ref={setEl} className="relative w-[340px] max-w-full overflow-hidden rounded-[2rem] border-4 border-foreground/80 bg-background [transform:translateZ(0)]" style={{ height }}>
      <PortalContainerContext.Provider value={el}>
        <div className="flex h-full flex-col">{children}</div>
      </PortalContainerContext.Provider>
    </div>
  )
}

const names = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Katherine Johnson', 'Linus Pauling', 'Marie Curie', 'Rosalind Franklin', 'Tim Berners-Lee']

function SheetDemo() {
  return (
    <Phone>
      <StatusBar />
      <div className="flex flex-1 flex-col items-center justify-center gap-3 p-4">
        <BottomSheet title="Choose a time" description="Pick one of the open slots." snapPoints={["300px", "460px"]} trigger={<Button>Open the sheet</Button>} footer={<Button className="w-full" size="lg">Confirm</Button>}>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">{['9:00', '10:30', '12:00', '13:30', '15:00', '16:30', '18:00', '19:30'].map((t) => <li key={t} className="rounded-lg border px-4 py-3 text-sm">{t}</li>)}</ul>
        </BottomSheet>
      </div>
    </Phone>
  )
}
function ActionDemo() {
  const [last, setLast] = useState('')
  return (
    <Phone height={420}>
      <StatusBar />
      <div className="flex flex-1 flex-col items-center justify-center gap-3 p-4">
        <ActionSheet title="Ticket TL-208841" trigger={<Button variant="outline">More actions</Button>} onAction={setLast} actions={[{ id: 'share', label: 'Share', icon: <Share2Icon /> }, { id: 'edit', label: 'Edit guests', icon: <PencilIcon /> }, { id: 'cancel', label: 'Cancel ticket', icon: <Trash2Icon />, destructive: true }]} />
        <p className="m-0 text-sm text-muted-foreground" role="status">{last && `Chose: ${last}`}</p>
      </div>
    </Phone>
  )
}
function LargeTitleDemo() {
  return (
    <Phone height={480}>
      <StatusBar />
      <div className="min-h-0 flex-1 overflow-y-auto">
        <LargeTitleHeader title="Contacts" backLabel="Back" onBack={() => {}} actions={<Button variant="ghost" size="icon-sm" aria-label="Notifications"><BellIcon /></Button>} />
        <ul className="m-0 list-none p-0">{[...names, ...names].map((n, i) => <li key={i} className="flex items-center justify-between border-b px-4 py-3 text-base">{n}<ChevronRightIcon className="size-4 text-muted-foreground" /></li>)}</ul>
      </div>
    </Phone>
  )
}
function SearchDemo() {
  const [q, setQ] = useState('')
  const shown = names.filter((n) => n.toLowerCase().includes(q.toLowerCase()))
  return (
    <Phone height={420}>
      <StatusBar />
      <div className="flex min-h-0 flex-1 flex-col gap-3 p-3">
        <SearchBar label="Search contacts" value={q} onValueChange={setQ} />
        <ul tabIndex={0} aria-label="Contacts" className="m-0 min-h-0 flex-1 list-none overflow-y-auto p-0 outline-none focus-visible:ring-2 focus-visible:ring-ring">{shown.map((n) => <li key={n} className="border-b px-1 py-3 text-base">{n}</li>)}{shown.length === 0 && <li className="py-6 text-center text-sm text-muted-foreground">No results</li>}</ul>
      </div>
    </Phone>
  )
}
function SegmentDemo() {
  const [v, setV] = useState('week')
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <SegmentedControl label="Period" fullWidth value={v} onValueChange={setV} options={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year', disabled: true }]} />
      <p className="m-0 text-sm text-muted-foreground" role="status">Showing: {v}</p>
    </div>
  )
}
function SwipeDemo() {
  const [log, setLog] = useState<string[]>([])
  return (
    <Phone height={380}>
      <StatusBar />
      <ul className="m-0 list-none p-0">
        {names.slice(0, 4).map((n) => (
          <li key={n} className="border-b">
            <SwipeRow label={`${n}. Press the left arrow for actions.`} onAction={(id) => setLog([`${id}: ${n}`])} actions={[{ id: 'edit', label: 'Edit', icon: <PencilIcon /> }, { id: 'delete', label: 'Delete', icon: <Trash2Icon />, destructive: true }]}>
              <div className="px-4 py-4 text-base">{n}</div>
            </SwipeRow>
          </li>
        ))}
      </ul>
      <p className="m-0 p-3 text-xs text-muted-foreground" role="status">{log[0]}</p>
    </Phone>
  )
}
function PullDemo() {
  const [items, setItems] = useState(names.slice(0, 5))
  return (
    <Phone height={420}>
      <StatusBar />
      <PullToRefresh className="min-h-0 flex-1" onRefresh={() => new Promise((r) => window.setTimeout(() => { setItems((i) => [`New message ${i.length}`, ...i]); r(null) }, 900))}>
        <ul className="m-0 list-none p-0">{items.map((n) => <li key={n} className="border-b px-4 py-3 text-base">{n}</li>)}</ul>
      </PullToRefresh>
    </Phone>
  )
}

const m = (id: string, title: string, file: string, description: string, usage: string, preview: ReactNode, code: string, deps = ''): Item => ({
  id, title, file, deps, description, usage: `import { ${title.replace(/ /g, '')} } from "@/components/mobile/${file}"\n\n${usage}`,
  examples: [{ title: 'Default', preview, code }],
})

export const mobileItems: Item[] = [
  m('bottom-sheet', 'Bottom Sheet', 'bottom-sheet', 'A panel that slides up from the bottom. It can be dragged down to close, rests at the snap points you give, and keeps its footer in view while the content scrolls.', '<BottomSheet title="Choose a time" snapPoints={["300px", "460px"]} trigger={<Button>Open</Button>}>...</BottomSheet>', <SheetDemo />, '<BottomSheet\n  title="Choose a time"\n  description="Pick one of the open slots."\n  snapPoints={["300px", "460px"]}\n  trigger={<Button>Open the sheet</Button>}\n  footer={<Button className="w-full" size="lg">Confirm</Button>}\n>\n  ...\n</BottomSheet>', 'vaul radix-ui'),
  m('action-sheet', 'Action Sheet', 'action-sheet', 'A short list of choices from the bottom, with a separate cancel button. Destructive actions are red.', '<ActionSheet title="Ticket" trigger={<Button>More</Button>} actions={actions} onAction={(id) => {}} />', <ActionDemo />, '<ActionSheet\n  title="Ticket TL-208841"\n  trigger={<Button variant="outline">More actions</Button>}\n  onAction={setLast}\n  actions={[\n    { id: "share", label: "Share" },\n    { id: "cancel", label: "Cancel ticket", destructive: true },\n  ]}\n/>', 'vaul radix-ui'),
  m('status-bar', 'Status Bar', 'status-bar', 'The strip at the top of a phone: time, signal, wifi and battery. For mockups and screens shown in a frame. It is decoration, so screen readers skip it.', '<StatusBar time="9:41" />', <div className="w-80 overflow-hidden rounded-lg border"><StatusBar /></div>, '<StatusBar time="9:41" />', 'lucide-react'),
  m('large-title-header', 'Large Title Header', 'large-title-header', 'A screen header with a large title. When the large title scrolls out of view, a small one takes its place in the bar. Scroll the example.', '<LargeTitleHeader title="Contacts" backLabel="Back" onBack={goBack} />', <LargeTitleDemo />, '<LargeTitleHeader title="Contacts" backLabel="Back" onBack={goBack} actions={<Button variant="ghost" size="icon-sm" aria-label="Notifications"><BellIcon /></Button>} />', 'lucide-react'),
  m('search-bar', 'Search Bar', 'search-bar', 'A rounded search field. A clear button shows when there is text, and a cancel button appears while the field has focus.', '<SearchBar label="Search contacts" value={q} onValueChange={setQ} />', <SearchDemo />, '<SearchBar label="Search contacts" value={q} onValueChange={setQ} />', 'lucide-react'),
  m('segmented-control', 'Segmented Control', 'segmented-control', 'A pill with a few exclusive segments for switching a view. It is a radio group, so the arrow keys work.', '<SegmentedControl label="Period" options={options} value={v} onValueChange={setV} />', <SegmentDemo />, '<SegmentedControl\n  label="Period"\n  fullWidth\n  value={v}\n  onValueChange={setV}\n  options={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }]}\n/>'),
  m('swipe-row', 'Swipe Row', 'swipe-row', 'A list row that slides left to show actions. A touch swipe, a mouse drag or the left arrow key opens it.', '<SwipeRow label="Ada. Press the left arrow for actions." actions={actions} onAction={(id) => {}}>Ada</SwipeRow>', <SwipeDemo />, '<SwipeRow\n  label="Ada Lovelace. Press the left arrow for actions."\n  onAction={(id) => run(id)}\n  actions={[{ id: "edit", label: "Edit" }, { id: "delete", label: "Delete", destructive: true }]}\n>\n  <div className="px-4 py-4">Ada Lovelace</div>\n</SwipeRow>'),
  m('pull-to-refresh', 'Pull to Refresh', 'pull-to-refresh', 'Wraps a scrolling list. Pulling down at the top shows a spinner and calls onRefresh. Touch and mouse drag both work.', '<PullToRefresh className="h-96" onRefresh={() => reload()}>...list...</PullToRefresh>', <PullDemo />, '<PullToRefresh className="h-96" onRefresh={() => reload()}>\n  <ul>...</ul>\n</PullToRefresh>', 'lucide-react'),
]
