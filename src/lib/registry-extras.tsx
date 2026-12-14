import { useState } from 'react'
import { CheckIcon, PackageIcon, PaperclipIcon, ShoppingBagIcon, TruckIcon, UsersIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import { ChatMessage } from '@/components/extras/chat-message'
import { Combobox } from '@/components/extras/combobox'
import { CopyButton } from '@/components/extras/copy-button'
import { DatePicker, DateRangePicker, type DateRange } from '@/components/extras/date-picker'
import { FileUpload } from '@/components/extras/file-upload'
import { MultiSelect } from '@/components/extras/multi-select'
import { PasswordInput } from '@/components/extras/password-input'
import { ProgressCircle } from '@/components/extras/progress-circle'
import { PromptInput } from '@/components/extras/prompt-input'
import { Rating } from '@/components/extras/rating'
import { SplitButton } from '@/components/extras/split-button'
import { StatCard } from '@/components/extras/stat-card'
import { ThinkingIndicator } from '@/components/extras/thinking-indicator'
import { Timeline } from '@/components/extras/timeline'
import { EXTRA_MORE_IDS, extraMoreItems } from '@/lib/registry-extras-more'
import type { Item } from '@/lib/registry'

export const EXTRA_IDS = new Set(['combobox', 'multi-select', 'date-picker', 'file-upload', 'rating', 'timeline', 'split-button', 'stat-card', 'progress-circle', 'password-input', 'copy-button', 'chat-message', 'prompt-input', 'thinking-indicator', ...EXTRA_MORE_IDS])

const countries = [{ value: 'tr', label: 'Türkiye' }, { value: 'de', label: 'Germany' }, { value: 'fr', label: 'France' }, { value: 'nl', label: 'Netherlands' }, { value: 'es', label: 'Spain', disabled: true }, { value: 'se', label: 'Sweden' }]

function ComboboxDemo() {
  const [v, setV] = useState<string>()
  return <div className="w-64"><Combobox options={countries} value={v} onValueChange={setV} placeholder="Select a country" clearable aria-label="Country" /></div>
}
function MultiDemo() {
  const [v, setV] = useState(['de', 'fr'])
  return <div className="w-80"><MultiSelect options={countries} value={v} onValueChange={setV} placeholder="Select countries" /></div>
}
function DateDemo() {
  const [d, setD] = useState<Date>()
  const [r, setR] = useState<DateRange>()
  return <div className="flex w-72 flex-col gap-4"><DatePicker value={d} onValueChange={setD} aria-label="Date" /><DateRangePicker months={1} value={r} onValueChange={setR} aria-label="Range" /></div>
}
function UploadDemo() {
  const [files, setFiles] = useState<File[]>([])
  const [err, setErr] = useState<string>()
  return <div className="w-full max-w-md"><FileUpload multiple accept="image/*,.pdf" maxSize={2_000_000} hint="PNG, JPG or PDF, up to 2 MB" files={files} onFilesChange={setFiles} onReject={(f, why) => { setErr(`${f.name}: ${why === 'size' ? 'too big' : 'not allowed'}`); window.setTimeout(() => setErr(undefined), 4000) }} error={err} /></div>
}
function RatingDemo() {
  const [v, setV] = useState(3)
  return <div className="flex flex-col gap-4"><Rating label="Rating" value={v} onValueChange={setV} /><Rating label="Average rating" value={4} readOnly size="sm" /></div>
}
function PromptDemo() {
  const [log, setLog] = useState<string[]>([])
  const [busy, setBusy] = useState(false)
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      {log.map((m, i) => <ChatMessage key={i} from="mine" name="Ada Lovelace" meta="Just now">{m}</ChatMessage>)}
      {busy && <ChatMessage from="theirs" name="Assistant"><ThinkingIndicator /></ChatMessage>}
      <PromptInput label="Message" busy={busy} onStop={() => setBusy(false)} onSubmit={(t) => { setLog([...log, t]); setBusy(true); window.setTimeout(() => setBusy(false), 1500) }} actions={<Button type="button" variant="ghost" size="icon" aria-label="Attach a file"><PaperclipIcon /></Button>} />
    </div>
  )
}

export const extraItems: Item[] = [
  {
    id: 'combobox', title: 'Combobox', file: 'combobox', deps: 'radix-ui cmdk lucide-react',
    description: 'A select with a search field. Type to narrow the list, use the arrow keys, press Enter.',
    usage: `import { Combobox } from "@/components/extras/combobox"

<Combobox options={[{ value: "tr", label: "Türkiye" }]} value={value} onValueChange={setValue} clearable />`,
    examples: [{ title: 'Default', preview: <ComboboxDemo />, code: `const [value, setValue] = useState<string>()\n\n<Combobox\n  options={countries}\n  value={value}\n  onValueChange={setValue}\n  placeholder="Select a country"\n  clearable\n/>` }],
  },
  {
    id: 'multi-select', title: 'Multi Select', file: 'multi-select', deps: 'radix-ui cmdk lucide-react',
    description: 'Choose several options. Each choice is a chip that can be removed.',
    usage: `import { MultiSelect } from "@/components/extras/multi-select"

<MultiSelect options={options} value={value} onValueChange={setValue} max={4} />`,
    examples: [{ title: 'Default', preview: <MultiDemo />, code: `const [value, setValue] = useState(["de", "fr"])\n\n<MultiSelect options={countries} value={value} onValueChange={setValue} placeholder="Select countries" />` }],
  },
  {
    id: 'date-picker', title: 'Date Picker', file: 'date-picker', deps: 'radix-ui react-day-picker date-fns lucide-react',
    description: 'A button that opens a calendar and shows the chosen date. The range version picks a start and an end.',
    usage: `import { DatePicker, DateRangePicker } from "@/components/extras/date-picker"

<DatePicker value={date} onValueChange={setDate} />
<DateRangePicker value={range} onValueChange={setRange} />`,
    examples: [{ title: 'Default', preview: <DateDemo />, code: `const [date, setDate] = useState<Date>()\nconst [range, setRange] = useState<DateRange>()\n\n<DatePicker value={date} onValueChange={setDate} />\n<DateRangePicker months={1} value={range} onValueChange={setRange} />` }],
  },
  {
    id: 'file-upload', title: 'File Upload', file: 'file-upload', deps: 'lucide-react',
    description: 'A drop area and a browse button, with the chosen files listed. Checks the type and the size. It does not upload: the files stay in your hands.',
    usage: `import { FileUpload } from "@/components/extras/file-upload"

<FileUpload multiple accept="image/*,.pdf" maxSize={2_000_000} files={files} onFilesChange={setFiles} onReject={(file, reason) => {}} />`,
    examples: [{ title: 'Default', align: 'start', preview: <UploadDemo />, code: `<FileUpload\n  multiple\n  accept="image/*,.pdf"\n  maxSize={2_000_000}\n  hint="PNG, JPG or PDF, up to 2 MB"\n  files={files}\n  onFilesChange={setFiles}\n  onReject={(file, reason) => setError(file.name)}\n  error={error}\n/>` }],
  },
  {
    id: 'rating', title: 'Rating', file: 'rating', deps: 'lucide-react',
    description: 'Stars to give or show a rating. As an input it is a radio group, so the arrow keys work.',
    usage: `import { Rating } from "@/components/extras/rating"

<Rating label="Rating" value={value} onValueChange={setValue} />
<Rating label="Average rating" value={4} readOnly />`,
    examples: [{ title: 'Default', preview: <RatingDemo />, code: `<Rating label="Rating" value={value} onValueChange={setValue} />\n<Rating label="Average rating" value={4} readOnly size="sm" />` }],
  },
  {
    id: 'timeline', title: 'Timeline', file: 'timeline', deps: '',
    description: 'Events in order, joined by a line. The current item is marked for screen readers.',
    usage: `import { Timeline } from "@/components/extras/timeline"

<Timeline items={[{ id: "a", title: "Order placed", time: "9:12", status: "done" }]} />`,
    examples: [{ title: 'Order tracking', align: 'start', preview: <div className="w-full max-w-sm"><Timeline items={[
      { id: 'a', title: 'Order placed', time: 'Mon, 9:12', description: 'We got your order.', icon: <ShoppingBagIcon />, status: 'done' },
      { id: 'b', title: 'Packed', time: 'Mon, 14:40', icon: <PackageIcon />, status: 'done' },
      { id: 'c', title: 'On the way', time: 'Tue, 8:05', description: 'The courier has your parcel.', icon: <TruckIcon />, status: 'current' },
      { id: 'd', title: 'Delivered', icon: <CheckIcon />, status: 'upcoming' },
    ]} /></div>, code: `<Timeline items={[\n  { id: "a", title: "Order placed", time: "Mon, 9:12", icon: <ShoppingBagIcon />, status: "done" },\n  { id: "c", title: "On the way", description: "The courier has your parcel.", icon: <TruckIcon />, status: "current" },\n  { id: "d", title: "Delivered", icon: <CheckIcon />, status: "upcoming" },\n]} />` }],
  },
  {
    id: 'split-button', title: 'Split Button', file: 'split-button', deps: 'radix-ui lucide-react',
    description: 'A main action and an arrow that opens other actions.',
    usage: `import { SplitButton } from "@/components/extras/split-button"

<SplitButton menuLabel="More options" menu={<DropdownMenuItem>Save as draft</DropdownMenuItem>}>Publish</SplitButton>`,
    examples: [{ title: 'Default', preview: <div className="flex gap-3"><SplitButton menuLabel="More publish options" menu={<><DropdownMenuItem>Save as draft</DropdownMenuItem><DropdownMenuItem>Schedule</DropdownMenuItem></>}>Publish</SplitButton><SplitButton variant="outline" size="sm" menuLabel="More export options" menu={<DropdownMenuItem>Export as PDF</DropdownMenuItem>}>Export</SplitButton></div>, code: `<SplitButton\n  menuLabel="More publish options"\n  menu={<><DropdownMenuItem>Save as draft</DropdownMenuItem><DropdownMenuItem>Schedule</DropdownMenuItem></>}\n>\n  Publish\n</SplitButton>` }],
  },
  {
    id: 'stat-card', title: 'Stat Card', file: 'stat-card', deps: 'lucide-react',
    description: 'A number with its label and how it changed. goodWhen tells which direction is good news, so a drop in costs is green.',
    usage: `import { StatCard } from "@/components/extras/stat-card"

<StatCard label="Revenue" value="$48,200" change="+12%" trend="up" note="vs last month" />`,
    examples: [{ title: 'Default', preview: <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2"><StatCard label="Revenue" value="$48,200" change="+12%" trend="up" note="vs last month" icon={<UsersIcon />} /><StatCard label="Costs" value="$9,100" change="-4%" trend="down" goodWhen="down" note="vs last month" /><StatCard label="Refunds" value="23" change="+9%" trend="up" goodWhen="down" /><StatCard label="Visitors" value="32,910" change="0%" trend="flat" /></div>, code: `<StatCard label="Costs" value="$9,100" change="-4%" trend="down" goodWhen="down" note="vs last month" />` }],
  },
  {
    id: 'progress-circle', title: 'Progress Circle', file: 'progress-circle', deps: '',
    description: 'A ring that fills as the value grows. The middle shows the percentage or anything you put in.',
    usage: `import { ProgressCircle } from "@/components/extras/progress-circle"

<ProgressCircle label="Upload" value={65} />`,
    examples: [{ title: 'Default', preview: <div className="flex items-center gap-6"><ProgressCircle label="Upload" value={65} /><ProgressCircle label="Steps" value={3} max={4} size={88} strokeWidth={8}>3/4</ProgressCircle><ProgressCircle label="Done" value={100} size={48} strokeWidth={4} /></div>, code: `<ProgressCircle label="Upload" value={65} />\n<ProgressCircle label="Steps" value={3} max={4} size={88} strokeWidth={8}>3/4</ProgressCircle>` }],
  },
  {
    id: 'password-input', title: 'Password Input', file: 'password-input', deps: 'lucide-react',
    description: 'A password field with a button that shows or hides what was typed.',
    usage: `import { PasswordInput } from "@/components/extras/password-input"

<PasswordInput autoComplete="new-password" />`,
    examples: [{ title: 'Default', preview: <Field className="w-72"><FieldLabel htmlFor="pw-demo">Password</FieldLabel><PasswordInput id="pw-demo" defaultValue="hunter2hunter2" /><FieldDescription>At least 8 characters.</FieldDescription></Field>, code: `<Field>\n  <FieldLabel htmlFor="pw">Password</FieldLabel>\n  <PasswordInput id="pw" autoComplete="new-password" />\n</Field>` }],
  },
  {
    id: 'copy-button', title: 'Copy Button', file: 'copy-button', deps: 'lucide-react',
    description: 'Copies a text to the clipboard and says so. The new state is announced to screen readers.',
    usage: `import { CopyButton } from "@/components/extras/copy-button"

<CopyButton text="npx shadcn@latest add button" />`,
    examples: [{ title: 'Default', preview: <div className="flex items-center gap-4"><CopyButton text="TL-208841" /><CopyButton text="https://example.com/invite/ada">Copy link</CopyButton></div>, code: `<CopyButton text="TL-208841" />\n<CopyButton text={url}>Copy link</CopyButton>` }],
  },
  {
    id: 'chat-message', title: 'Chat Message', file: 'chat-message', deps: 'radix-ui',
    description: 'One message of a chat: avatar, bubble and a line of meta text. The bubble holds text or any content.',
    usage: `import { ChatMessage } from "@/components/extras/chat-message"

<ChatMessage from="theirs" name="Assistant" meta="9:41">Hello!</ChatMessage>`,
    examples: [{ title: 'Default', align: 'start', preview: <div className="flex w-full max-w-md flex-col gap-3"><ChatMessage from="theirs" name="Grace Hopper" meta="9:41">Did the tickets arrive?</ChatMessage><ChatMessage from="mine" name="Ada Lovelace" meta="Seen 9:42">Yes, thank you!</ChatMessage></div>, code: `<ChatMessage from="theirs" name="Grace Hopper" meta="9:41">Did the tickets arrive?</ChatMessage>\n<ChatMessage from="mine" name="Ada Lovelace" meta="Seen 9:42">Yes, thank you!</ChatMessage>` }],
  },
  {
    id: 'prompt-input', title: 'Prompt Input', file: 'prompt-input', deps: 'lucide-react',
    description: 'A growing text field with a send button. Enter sends, Shift+Enter makes a new line. While a reply is coming the button becomes a stop button.',
    usage: `import { PromptInput } from "@/components/extras/prompt-input"

<PromptInput label="Message" onSubmit={(text) => send(text)} busy={waiting} onStop={stop} />`,
    examples: [{ title: 'With messages', align: 'start', preview: <PromptDemo />, code: `<PromptInput\n  label="Message"\n  busy={waiting}\n  onStop={() => setWaiting(false)}\n  onSubmit={(text) => send(text)}\n  actions={<Button type="button" variant="ghost" size="icon" aria-label="Attach a file"><PaperclipIcon /></Button>}\n/>` }],
  },
  {
    id: 'thinking-indicator', title: 'Thinking Indicator', file: 'thinking-indicator', deps: '',
    description: 'Three dots that tell the person a reply is being written. They stand still for people who prefer less motion.',
    usage: `import { ThinkingIndicator } from "@/components/extras/thinking-indicator"

<ThinkingIndicator label="Thinking" showLabel />`,
    examples: [{ title: 'Default', preview: <div className="flex flex-col gap-4"><ThinkingIndicator /><ThinkingIndicator showLabel label="Thinking" /></div>, code: `<ThinkingIndicator />\n<ThinkingIndicator showLabel label="Thinking" />` }],
  },
  ...extraMoreItems,
]
