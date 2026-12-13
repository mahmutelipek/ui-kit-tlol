import type { ReactNode } from 'react'
import { Bold, Mail } from 'lucide-react'
import { H2, P, PageIntro } from '@/components/docs'
import { KitScope } from '@/components/kit-scope'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { Toggle } from '@/components/ui/toggle'
import { useT } from '@/lib/i18n'

export const statesToc = [
  { id: 'buttons', label: 'Buttons', depth: 0 },
  { id: 'fields', label: 'Text fields', depth: 0 },
  { id: 'selection', label: 'Selection controls', depth: 0 },
  { id: 'other', label: 'Slider, toggle, tabs', depth: 0 },
]

type Row = { label: string; cells: ReactNode[] }

/** Hover, pressed and focus are shown by applying the same classes the real state uses, so the page needs no mouse. */
const FOCUS = 'border-ring ring-[3px] ring-(--focus-ring)'
const FOCUS_DESTRUCTIVE = 'border-destructive ring-[3px] ring-destructive/25'

function Matrix({ cols, rows, label }: { cols: string[]; rows: Row[]; label: string }) {
  const t = useT()
  return (
    <KitScope className="mt-4 rounded-lg border">
      <Table aria-label={label}>
        <TableHeader>
          <TableRow>
            <TableHead className="sticky left-0 bg-background">{t('Component')}</TableHead>
            {cols.map((c) => <TableHead key={c} className="px-2 whitespace-nowrap">{t(c)}</TableHead>)}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.label}>
              <TableCell className="sticky left-0 bg-background font-medium whitespace-nowrap">{r.label}</TableCell>
              {r.cells.map((c, i) => <TableCell key={i} className="px-2 py-3">{c ?? <><span aria-hidden className="text-muted-foreground">–</span><span className="sr-only">{t('Not applicable')}</span></>}</TableCell>)}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </KitScope>
  )
}

const buttonVariants = [
  { v: 'default', hover: 'bg-primary-hover', pressed: 'bg-primary-pressed' },
  { v: 'secondary', hover: 'bg-secondary-hover text-secondary-foreground-hover', pressed: 'bg-secondary-pressed text-secondary-foreground-pressed' },
  { v: 'outline', hover: 'bg-accent text-accent-foreground', pressed: 'bg-accent text-accent-foreground' },
  { v: 'ghost', hover: 'bg-accent text-accent-foreground', pressed: 'bg-accent text-accent-foreground' },
  { v: 'destructive', hover: 'bg-destructive-hover', pressed: 'bg-destructive-pressed' },
  { v: 'link', hover: 'underline', pressed: 'underline' },
] as const

function ButtonRows(): Row[] {
  return buttonVariants.map(({ v, hover, pressed }) => ({
    label: v,
    cells: [
      <Button key="d" variant={v}>Button</Button>,
      <Button key="h" variant={v} className={hover}>Button</Button>,
      <Button key="p" variant={v} className={pressed}>Button</Button>,
      <Button key="f" variant={v} className={v === 'destructive' ? FOCUS_DESTRUCTIVE : FOCUS}>Button</Button>,
      <Button key="x" variant={v} disabled>Button</Button>,
      <Button key="l" variant={v} loading>Loading</Button>,
    ],
  }))
}

function FieldRows(): Row[] {
  const sel = (props: { disabled?: boolean; invalid?: boolean; focus?: boolean; value?: string; label: string }) => (
    <Select defaultValue={props.value} disabled={props.disabled}>
      <SelectTrigger aria-label={props.label} aria-invalid={props.invalid || undefined} className={`w-[6.5rem] ${props.focus ? FOCUS : ''}`}><SelectValue placeholder="Select..." /></SelectTrigger>
      <SelectContent><SelectItem value="land">Land of Legends</SelectItem></SelectContent>
    </Select>
  )
  const nat = (props: { disabled?: boolean; invalid?: boolean; focus?: boolean; value?: string; label: string }) => (
    <NativeSelect aria-label={props.label} disabled={props.disabled} aria-invalid={props.invalid || undefined} defaultValue={props.value ?? ''} className={props.focus ? FOCUS : ''}>
      <NativeSelectOption value="">Select...</NativeSelectOption>
      <NativeSelectOption value="land">Land of Legends</NativeSelectOption>
    </NativeSelect>
  )
  return [
    {
      label: 'Input',
      cells: [
        <Input key="d" aria-label="Input default" placeholder="Email" className="w-[6.5rem]" />,
        <Input key="f" aria-label="Input focus" placeholder="Email" className={`w-[6.5rem] ${FOCUS}`} />,
        <Input key="v" aria-label="Input filled" defaultValue="ada@legends.com" className="w-[6.5rem]" />,
        <Input key="r" aria-label="Input read-only" defaultValue="ada@legends.com" readOnly className="w-[6.5rem]" />,
        <Input key="x" aria-label="Input disabled" placeholder="Email" disabled className="w-[6.5rem]" />,
        <Input key="i" aria-label="Input invalid" defaultValue="ada@" aria-invalid className="w-[6.5rem]" />,
      ],
    },
    {
      label: 'Textarea',
      cells: [
        <Textarea key="d" aria-label="Textarea default" placeholder="Message" className="min-h-16 w-[6.5rem]" />,
        <Textarea key="f" aria-label="Textarea focus" placeholder="Message" className={`min-h-16 w-[6.5rem] ${FOCUS}`} />,
        <Textarea key="v" aria-label="Textarea filled" defaultValue="Hello there" className="min-h-16 w-[6.5rem]" />,
        <Textarea key="r" aria-label="Textarea read-only" defaultValue="Hello there" readOnly className="min-h-16 w-[6.5rem]" />,
        <Textarea key="x" aria-label="Textarea disabled" placeholder="Message" disabled className="min-h-16 w-[6.5rem]" />,
        <Textarea key="i" aria-label="Textarea invalid" defaultValue="Hi" aria-invalid className="min-h-16 w-[6.5rem]" />,
      ],
    },
    {
      label: 'Select',
      cells: [sel({ label: 'Select default' }), sel({ label: 'Select focus', focus: true }), sel({ label: 'Select filled', value: 'land' }), null, sel({ label: 'Select disabled', disabled: true }), sel({ label: 'Select invalid', invalid: true })],
    },
    {
      label: 'Native Select',
      cells: [nat({ label: 'Native select default' }), nat({ label: 'Native select focus', focus: true }), nat({ label: 'Native select filled', value: 'land' }), null, nat({ label: 'Native select disabled', disabled: true }), nat({ label: 'Native select invalid', invalid: true })],
    },
  ]
}

function SelectionRows(): Row[] {
  const radio = (name: string, props: { checked?: boolean; disabled?: boolean; invalid?: boolean; focus?: boolean }) => (
    <RadioGroup value={props.checked ? 'a' : ''} disabled={props.disabled} aria-label={name}>
      <RadioGroupItem value="a" aria-label={name} aria-invalid={props.invalid || undefined} className={props.focus ? FOCUS : ''} />
    </RadioGroup>
  )
  return [
    {
      label: 'Checkbox',
      cells: [
        <Checkbox key="o" aria-label="Checkbox off" />,
        <Checkbox key="n" aria-label="Checkbox on" defaultChecked />,
        <Checkbox key="m" aria-label="Checkbox mixed" checked="indeterminate" />,
        <Checkbox key="f" aria-label="Checkbox focus" defaultChecked className={FOCUS} />,
        <Checkbox key="x" aria-label="Checkbox disabled off" disabled />,
        <Checkbox key="y" aria-label="Checkbox disabled on" disabled defaultChecked />,
        <Checkbox key="i" aria-label="Checkbox invalid" aria-invalid />,
      ],
    },
    {
      label: 'Radio',
      cells: [radio('Radio off', {}), radio('Radio on', { checked: true }), null, radio('Radio focus', { checked: true, focus: true }), radio('Radio disabled off', { disabled: true }), radio('Radio disabled on', { checked: true, disabled: true }), radio('Radio invalid', { invalid: true })],
    },
    {
      label: 'Switch',
      cells: [
        <Switch key="o" aria-label="Switch off" />,
        <Switch key="n" aria-label="Switch on" defaultChecked />,
        null,
        <Switch key="f" aria-label="Switch focus" defaultChecked className={FOCUS} />,
        <Switch key="x" aria-label="Switch disabled off" disabled />,
        <Switch key="y" aria-label="Switch disabled on" disabled defaultChecked />,
        <Switch key="i" aria-label="Switch invalid" aria-invalid />,
      ],
    },
  ]
}

function OtherRows(): Row[] {
  return [
    {
      label: 'Slider',
      cells: [
        <Slider key="d" aria-label="Slider default" defaultValue={[40]} className="w-32" />,
        null,
        null,
        <Slider key="x" aria-label="Slider disabled" defaultValue={[40]} disabled className="w-32" />,
        <Slider key="i" aria-label="Slider invalid" defaultValue={[40]} aria-invalid className="w-32" />,
      ],
    },
    {
      label: 'Toggle',
      cells: [
        <Toggle key="d" aria-label="Toggle off"><Bold /></Toggle>,
        <Toggle key="n" aria-label="Toggle on" defaultPressed><Bold /></Toggle>,
        <Toggle key="h" aria-label="Toggle hover" className="bg-accent text-accent-foreground"><Bold /></Toggle>,
        <Toggle key="x" aria-label="Toggle disabled" disabled><Mail /></Toggle>,
        null,
      ],
    },
    {
      label: 'Tabs',
      cells: [
        <Tabs key="d" defaultValue="a"><TabsList><TabsTrigger value="a">Active</TabsTrigger><TabsTrigger value="b">Idle</TabsTrigger></TabsList><TabsContent value="a" className="sr-only">Active panel</TabsContent></Tabs>,
        null,
        null,
        <Tabs key="x" defaultValue="a"><TabsList><TabsTrigger value="a">Active</TabsTrigger><TabsTrigger value="b" disabled>Disabled</TabsTrigger></TabsList><TabsContent value="a" className="sr-only">Active panel</TabsContent></Tabs>,
        null,
      ],
    },
  ]
}

export function StatesPage() {
  const t = useT()
  return (
    <>
      <PageIntro crumbs={['Docs', 'Foundations', 'States']} title="States" description="Every control in every state: default, hover, pressed, focus, disabled, loading, read-only and invalid." />
      <P className="mt-4 text-sm text-muted-foreground">{t('Hover, pressed and focus are drawn with the same classes the real state uses, so you can compare them without a mouse. Switch the theme in the header to check both.')}</P>

      <H2 id="buttons">Buttons</H2>
      <Matrix label="Button states" cols={['Default', 'Hover', 'Pressed', 'Focus', 'Disabled', 'Loading']} rows={ButtonRows()} />

      <H2 id="fields">Text fields</H2>
      <Matrix label="Text field states" cols={['Default', 'Focus', 'Filled', 'Read-only', 'Disabled', 'Invalid']} rows={FieldRows()} />

      <H2 id="selection">Selection controls</H2>
      <Matrix label="Selection control states" cols={['Off', 'On', 'Mixed', 'Focus', 'Disabled off', 'Disabled on', 'Invalid']} rows={SelectionRows()} />

      <H2 id="other">Slider, toggle, tabs</H2>
      <Matrix label="Other control states" cols={['Default', 'On', 'Hover', 'Disabled', 'Invalid']} rows={OtherRows()} />
    </>
  )
}
