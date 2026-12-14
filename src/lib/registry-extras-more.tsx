import { useState } from 'react'
import { FileIcon, FolderIcon, GithubIcon, HomeIcon, ChromeIcon, SettingsIcon, UserIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Announcement } from '@/components/extras/announcement'
import { Chip } from '@/components/extras/chip'
import { CloseButton } from '@/components/extras/close-button'
import { ColorPicker } from '@/components/extras/color-picker'
import { CommandPalette } from '@/components/extras/command-palette'
import { SortableTable, type DataColumn } from '@/components/extras/sortable-table'
import { LinkButton } from '@/components/extras/link-button'
import { Meter } from '@/components/extras/meter'
import { Notification } from '@/components/extras/notification'
import { NumberField } from '@/components/extras/number-field'
import { SocialButton } from '@/components/extras/social-button'
import { TagGroup } from '@/components/extras/tag-group'
import { TimeField } from '@/components/extras/time-field'
import { TreeView, type TreeNode } from '@/components/extras/tree-view'
import type { Item } from '@/lib/registry'

export const EXTRA_MORE_IDS = ['announcement', 'chip', 'close-button', 'color-picker', 'command-palette', 'sortable-table', 'link-button', 'meter', 'notification', 'number-field', 'social-button', 'tag-group', 'time-field', 'tree-view']

function AnnouncementDemo() {
  const [shown, setShown] = useState(true)
  return shown
    ? <div className="w-full overflow-hidden rounded-md border"><Announcement label="Product news" onDismiss={() => setShown(false)} action={<LinkButton>Read more</LinkButton>}>Day tickets now work on the new gate.</Announcement></div>
    : <Button variant="outline" onClick={() => setShown(true)}>Show the banner again</Button>
}
function ChipDemo() {
  const [tags, setTags] = useState(['Design', 'Tickets', 'Mobile'])
  return <div className="flex flex-wrap gap-2">{tags.map((t) => <Chip key={t} removeLabel={`Remove ${t}`} onRemove={() => setTags(tags.filter((x) => x !== t))}>{t}</Chip>)}<Chip icon={<UserIcon />}>Ada</Chip></div>
}
function ColorDemo() {
  const [c, setC] = useState('#8b5cf6')
  return <ColorPicker label="Brand color" value={c} onValueChange={setC} />
}
function PaletteDemo() {
  const [open, setOpen] = useState(false)
  const [last, setLast] = useState('')
  const go = (n: string) => () => setLast(n)
  return (
    <div className="flex flex-col items-start gap-3">
      <Button variant="outline" onClick={() => setOpen(true)}>Open the palette</Button>
      <p role="status" className="m-0 text-sm text-muted-foreground">{last ? `Chose: ${last}` : 'Or press Ctrl+J or ⌘J. The docs keep Ctrl+K for their own search.'}</p>
      <CommandPalette hotkey="j" open={open} onOpenChange={setOpen} groups={[
        { heading: 'Pages', items: [{ id: 'home', label: 'Home', icon: <HomeIcon />, shortcut: 'G H', onSelect: go('Home') }, { id: 'orders', label: 'Orders', icon: <FileIcon />, onSelect: go('Orders') }] },
        { heading: 'Settings', items: [{ id: 'profile', label: 'Profile', icon: <UserIcon />, onSelect: go('Profile') }, { id: 'prefs', label: 'Preferences', icon: <SettingsIcon />, keywords: ['theme'], onSelect: go('Preferences') }] },
      ]} />
    </div>
  )
}
type Row = { id: string; name: string; plan: string; seats: number }
const rows: Row[] = [{ id: 'a', name: 'Ada Lovelace', plan: 'Pro', seats: 12 }, { id: 'g', name: 'Grace Hopper', plan: 'Team', seats: 40 }, { id: 'k', name: 'Katherine Johnson', plan: 'Pro', seats: 7 }, { id: 'm', name: 'Margaret Hamilton', plan: 'Free', seats: 2 }]
const cols: DataColumn<Row>[] = [
  { id: 'name', header: 'Name', sortValue: (r) => r.name },
  { id: 'plan', header: 'Plan', sortValue: (r) => r.plan },
  { id: 'seats', header: 'Seats', align: 'right', sortValue: (r) => r.seats },
]
function TableDemo() {
  const [sel, setSel] = useState<string[]>([])
  return <div className="w-full"><SortableTable label="Accounts" columns={cols} rows={rows} getRowId={(r) => r.id} selected={sel} onSelectedChange={setSel} selectRowLabel={(r) => `Select ${r.name}`} /><p role="status" className="m-0 mt-2 text-sm text-muted-foreground">{sel.length} selected</p></div>
}
function MeterDemo() {
  return <div className="flex w-full max-w-sm flex-col gap-4"><Meter label="Storage" value={3.2} max={10} valueText="3.2 GB of 10 GB" /><Meter label="Seats" value={8} max={10} valueText="8 of 10" /><Meter label="API calls" value={970} max={1000} valueText="970 of 1,000" /></div>
}
function NotificationDemo() {
  const [open, setOpen] = useState(true)
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      {open && <Notification status="success" title="Payment received" description="Your tickets are in your wallet." onDismiss={() => setOpen(false)} actions={<><Button size="sm">View tickets</Button><Button size="sm" variant="ghost" onClick={() => setOpen(false)}>Later</Button></>} />}
      <Notification status="warning" title="Your card expires soon" description="Update it before the end of the month." />
      <Notification status="error" title="Payment failed" description="The bank declined the card." />
    </div>
  )
}
function NumberDemo() {
  const [n, setN] = useState(2)
  const [w, setW] = useState(70.5)
  return <div className="flex flex-wrap items-center gap-4"><NumberField label="Tickets" value={n} onValueChange={setN} min={1} max={10} /><NumberField label="Weight" value={w} onValueChange={setW} min={0} max={300} step={0.5} unit="kg" /></div>
}
function SocialDemo() {
  return <div className="flex w-72 flex-col gap-2"><SocialButton icon={<GithubIcon />}>Continue with GitHub</SocialButton><SocialButton icon={<ChromeIcon />}>Continue with Google</SocialButton></div>
}
const interests = [{ value: 'music', label: 'Music' }, { value: 'food', label: 'Food' }, { value: 'sport', label: 'Sport' }, { value: 'art', label: 'Art' }, { value: 'night', label: 'Night events', disabled: true }]
function TagDemo() {
  const [sel, setSel] = useState(['music'])
  const [left, setLeft] = useState(interests.slice(0, 3))
  return <div className="flex flex-col gap-4"><TagGroup label="Interests" tags={interests} selected={sel} onSelectedChange={setSel} /><TagGroup label="Chosen interests" tags={left} onRemove={(v) => setLeft(left.filter((t) => t.value !== v))} /></div>
}
function TimeDemo() {
  const [t, setT] = useState('09:30')
  return <div className="flex items-center gap-3"><TimeField label="Start time" value={t} onValueChange={setT} /><span role="status" className="text-sm text-muted-foreground">{t}</span></div>
}
const files: TreeNode[] = [
  { id: 'src', label: 'src', icon: <FolderIcon />, children: [{ id: 'components', label: 'components', icon: <FolderIcon />, children: [{ id: 'button', label: 'button.tsx', icon: <FileIcon /> }, { id: 'input', label: 'input.tsx', icon: <FileIcon /> }] }, { id: 'main', label: 'main.tsx', icon: <FileIcon /> }] },
  { id: 'public', label: 'public', icon: <FolderIcon />, children: [{ id: 'logo', label: 'logo.svg', icon: <FileIcon /> }] },
  { id: 'readme', label: 'README.md', icon: <FileIcon /> },
]
function TreeDemo() {
  const [sel, setSel] = useState('button')
  return <div className="w-64"><TreeView label="Files" nodes={files} selected={sel} onSelectedChange={setSel} defaultExpanded={['src', 'components']} /></div>
}

const x = (id: string, title: string, description: string, usage: string, preview: React.ReactNode, code: string, deps = 'lucide-react', align?: 'start'): Item => ({
  id, title, file: id, deps, description, usage, examples: [{ title: 'Default', preview, code, ...(align ? { align } : {}) }],
})
const imp = (name: string, id: string) => `import { ${name} } from "@/components/extras/${id}"\n\n`

export const extraMoreItems: Item[] = [
  x('announcement', 'Announcement', 'A thin banner with product news. It has an optional action and a close button.', imp('Announcement', 'announcement') + '<Announcement onDismiss={hide} action={<LinkButton>Read more</LinkButton>}>New gate is open.</Announcement>', <AnnouncementDemo />, '<Announcement label="Product news" onDismiss={() => setShown(false)} action={<LinkButton>Read more</LinkButton>}>\n  Day tickets now work on the new gate.\n</Announcement>', 'lucide-react', 'start'),
  x('chip', 'Chip', 'A small token for a filter or a choice. With `onRemove` it has a remove button.', imp('Chip', 'chip') + '<Chip onRemove={remove} removeLabel="Remove Design">Design</Chip>', <ChipDemo />, '<Chip removeLabel="Remove Design" onRemove={() => remove("Design")}>Design</Chip>\n<Chip icon={<UserIcon />}>Ada</Chip>'),
  x('close-button', 'Close Button', 'The × button for a panel, a banner or a card. The words for screen readers are required.', imp('CloseButton', 'close-button') + '<CloseButton label="Close" onClick={close} />', <div className="flex items-center gap-3"><CloseButton label="Close" /><CloseButton label="Close" variant="outline" /></div>, '<CloseButton label="Close" onClick={close} />\n<CloseButton label="Close" variant="outline" />'),
  x('color-picker', 'Color Picker', 'Pick a color by eye, by its hex code or from presets. The value is always `#rrggbb`.', imp('ColorPicker', 'color-picker') + '<ColorPicker label="Brand color" value={color} onValueChange={setColor} />', <ColorDemo />, 'const [color, setColor] = useState("#8b5cf6")\n\n<ColorPicker label="Brand color" value={color} onValueChange={setColor} />', 'radix-ui lucide-react'),
  x('command-palette', 'Command Palette', 'Every page and action behind one search field. It opens with Ctrl+K or ⌘K and closes after a choice.', imp('CommandPalette', 'command-palette') + '<CommandPalette groups={groups} />', <PaletteDemo />, '<CommandPalette\n  hotkey="k"\n  open={open}\n  onOpenChange={setOpen}\n  groups={[\n    { heading: "Pages", items: [{ id: "home", label: "Home", icon: <HomeIcon />, shortcut: "G H", onSelect: () => go("/") }] },\n  ]}\n/>', 'radix-ui cmdk lucide-react', 'start'),
  x('sortable-table', 'Sortable Table', 'A table whose columns sort and whose rows can be picked. Small and without filters or paging; for those, see Data Table.', imp('SortableTable', 'sortable-table') + '<SortableTable label="Accounts" columns={columns} rows={rows} getRowId={(r) => r.id} />', <TableDemo />, 'const columns: DataColumn<Row>[] = [\n  { id: "name", header: "Name", sortValue: (r) => r.name },\n  { id: "seats", header: "Seats", align: "right", sortValue: (r) => r.seats },\n]\n\n<SortableTable\n  label="Accounts"\n  columns={columns}\n  rows={rows}\n  getRowId={(r) => r.id}\n  selected={selected}\n  onSelectedChange={setSelected}\n  selectRowLabel={(r) => `Select ${r.name}`}\n/>', 'lucide-react', 'start'),
  x('link-button', 'Link Button', 'An action that looks like a link. It does something on the page; it does not go to another page.', imp('LinkButton', 'link-button') + '<LinkButton onClick={resend}>Send the code again</LinkButton>', <p className="m-0 text-sm">Did not get the code? <LinkButton>Send it again</LinkButton> or <LinkButton tone="muted">use another way</LinkButton>.</p>, '<LinkButton onClick={resend}>Send it again</LinkButton>\n<LinkButton tone="muted">use another way</LinkButton>', ''),
  x('meter', 'Meter', 'How much of a limit is used. The bar turns warning and then danger as it fills.', imp('Meter', 'meter') + '<Meter label="Storage" value={3.2} max={10} valueText="3.2 GB of 10 GB" />', <MeterDemo />, '<Meter label="Storage" value={3.2} max={10} valueText="3.2 GB of 10 GB" />\n<Meter label="API calls" value={970} max={1000} valueText="970 of 1,000" />', ''),
  x('notification', 'Notification', 'A status message with an icon, a title, a text and actions. An error is announced at once, the others politely.', imp('Notification', 'notification') + '<Notification status="success" title="Payment received" onDismiss={close} />', <NotificationDemo />, '<Notification\n  status="success"\n  title="Payment received"\n  description="Your tickets are in your wallet."\n  onDismiss={close}\n  actions={<Button size="sm">View tickets</Button>}\n/>', 'lucide-react', 'start'),
  x('number-field', 'Number Field', 'A number with a minus and a plus button, a unit and limits. The arrow keys step it; Page Up and Page Down step by ten.', imp('NumberField', 'number-field') + '<NumberField label="Tickets" value={n} onValueChange={setN} min={1} max={10} />', <NumberDemo />, '<NumberField label="Tickets" value={n} onValueChange={setN} min={1} max={10} />\n<NumberField label="Weight" value={w} onValueChange={setW} step={0.5} unit="kg" />'),
  x('social-button', 'Social Button', 'A sign in button for one service. You give it the logo: the kit does not ship brand marks.', imp('SocialButton', 'social-button') + '<SocialButton icon={<GithubIcon />}>Continue with GitHub</SocialButton>', <SocialDemo />, '<SocialButton icon={<GithubIcon />}>Continue with GitHub</SocialButton>'),
  x('tag-group', 'Tag Group', 'Tags to filter by or to remove. Picked tags are toggle buttons; with `onRemove` each tag has a remove button.', imp('TagGroup', 'tag-group') + '<TagGroup label="Interests" tags={tags} selected={selected} onSelectedChange={setSelected} />', <TagDemo />, '<TagGroup label="Interests" tags={tags} selected={selected} onSelectedChange={setSelected} />\n<TagGroup label="Chosen interests" tags={tags} onRemove={(v) => remove(v)} />'),
  x('time-field', 'Time Field', 'A time typed segment by segment. Type digits or use the arrow keys on the hour and the minute. The value is `HH:mm` on the 24 hour clock.', imp('TimeField', 'time-field') + '<TimeField label="Start time" value={time} onValueChange={setTime} />', <TimeDemo />, '<TimeField label="Start time" value={time} onValueChange={setTime} />', ''),
  x('tree-view', 'Tree View', 'Nested folders with keyboard control: Up and Down move, Right opens or goes in, Left closes or goes out, Home and End jump.', imp('TreeView', 'tree-view') + '<TreeView label="Files" nodes={nodes} selected={id} onSelectedChange={setId} />', <TreeDemo />, '<TreeView label="Files" nodes={files} selected={selected} onSelectedChange={setSelected} defaultExpanded={["src"]} />'),
]
