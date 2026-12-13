import { ChevronsUpDown, Mail } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { ButtonGroup } from '@/components/ui/button-group'
import { Calendar } from '@/components/ui/calendar'
import { Checkbox } from '@/components/ui/checkbox'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'
import { Label } from '@/components/ui/label'
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { Example } from '@/lib/registry'

const G = 'States'
const otp = (props: Record<string, unknown>) => (
  <InputOTP maxLength={4} aria-label="One-time code" {...props}>
    <InputOTPGroup>{[0, 1, 2, 3].map((i) => <InputOTPSlot key={i} index={i} />)}</InputOTPGroup>
  </InputOTP>
)

/** Extra State examples that are appended to a component page. Kept apart so the base examples stay short. */
export const stateExamples: Record<string, Example[]> = {
  button: [
    {
      group: G, title: 'Loading',
      preview: (<>
        <Button loading>Please wait</Button>
        <Button variant="secondary" loading>Saving</Button>
        <Button variant="outline" loading>Loading</Button>
        <Button variant="destructive" loading>Deleting</Button>
      </>),
      code: `<Button loading>Please wait</Button>
<Button variant="outline" loading>Loading</Button>

// loading disables the button, shows a spinner and sets aria-busy`,
    },
  ],
  input: [
    {
      group: G, title: 'Invalid',
      preview: (
        <Field className="w-72" data-invalid>
          <FieldLabel htmlFor="in-invalid">Email</FieldLabel>
          <Input id="in-invalid" aria-invalid defaultValue="ada@" />
          <FieldError>Enter a valid email address.</FieldError>
        </Field>
      ),
      code: `<Field data-invalid>
  <FieldLabel htmlFor="email">Email</FieldLabel>
  <Input id="email" aria-invalid defaultValue="ada@" />
  <FieldError>Enter a valid email address.</FieldError>
</Field>`,
    },
    {
      group: G, title: 'Read-only',
      preview: <Input aria-label="Ticket code" className="w-72" readOnly defaultValue="LEG-2026-4821" />,
      code: `<Input readOnly defaultValue="LEG-2026-4821" />`,
    },
  ],
  textarea: [
    { group: G, title: 'Disabled', preview: <Textarea aria-label="Message" className="w-72" disabled placeholder="Type your message here." />, code: `<Textarea disabled placeholder="Type your message here." />` },
    {
      group: G, title: 'Invalid',
      preview: (
        <Field className="w-72" data-invalid>
          <FieldLabel htmlFor="ta-invalid">Message</FieldLabel>
          <Textarea id="ta-invalid" aria-invalid defaultValue="Hi" />
          <FieldError>Message must be at least 10 characters.</FieldError>
        </Field>
      ),
      code: `<Field data-invalid>
  <FieldLabel htmlFor="message">Message</FieldLabel>
  <Textarea id="message" aria-invalid />
  <FieldError>Message must be at least 10 characters.</FieldError>
</Field>`,
    },
    { group: G, title: 'Read-only', preview: <Textarea aria-label="Terms" className="w-72" readOnly defaultValue="Tickets are valid for one day only." />, code: `<Textarea readOnly defaultValue="..." />` },
  ],
  select: [
    {
      group: G, title: 'Disabled',
      preview: (
        <Select disabled>
          <SelectTrigger className="w-[220px]" aria-label="Park"><SelectValue placeholder="Select a park" /></SelectTrigger>
          <SelectContent><SelectItem value="land">The Land of Legends</SelectItem></SelectContent>
        </Select>
      ),
      code: `<Select disabled>
  <SelectTrigger className="w-[220px]"><SelectValue placeholder="Select a park" /></SelectTrigger>
  ...
</Select>`,
    },
    {
      group: G, title: 'Invalid',
      preview: (
        <Field className="w-[220px]" data-invalid>
          <FieldLabel>Park</FieldLabel>
          <Select>
            <SelectTrigger aria-label="Park" aria-invalid><SelectValue placeholder="Select a park" /></SelectTrigger>
            <SelectContent><SelectItem value="land">The Land of Legends</SelectItem></SelectContent>
          </Select>
          <FieldError>Please choose a park.</FieldError>
        </Field>
      ),
      code: `<Select>
  <SelectTrigger aria-invalid><SelectValue placeholder="Select a park" /></SelectTrigger>
  ...
</Select>
<FieldError>Please choose a park.</FieldError>`,
    },
  ],
  checkbox: [
    {
      group: G, title: 'Invalid',
      preview: (
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2"><Checkbox id="cb-invalid" aria-invalid /><Label htmlFor="cb-invalid">Accept terms and conditions</Label></div>
          <p className="text-sm text-destructive">You must accept the terms to continue.</p>
        </div>
      ),
      code: `<Checkbox id="terms" aria-invalid />`,
    },
    {
      group: G, title: 'Indeterminate',
      preview: <div className="flex items-center gap-2"><Checkbox id="cb-mixed" checked="indeterminate" /><Label htmlFor="cb-mixed">Select all</Label></div>,
      code: `<Checkbox checked="indeterminate" />`,
    },
  ],
  'radio-group': [
    {
      group: G, title: 'Disabled',
      preview: (
        <RadioGroup defaultValue="a" disabled>
          {['a', 'b'].map((v) => <div key={v} className="flex items-center gap-2"><RadioGroupItem value={v} id={`rg-d-${v}`} /><Label htmlFor={`rg-d-${v}`}>Option {v.toUpperCase()}</Label></div>)}
        </RadioGroup>
      ),
      code: `<RadioGroup defaultValue="a" disabled>...</RadioGroup>`,
    },
    {
      group: G, title: 'Invalid',
      preview: (
        <div className="flex flex-col gap-2">
          <RadioGroup aria-label="Ticket type">
            {['adult', 'child'].map((v) => <div key={v} className="flex items-center gap-2"><RadioGroupItem value={v} id={`rg-i-${v}`} aria-invalid /><Label htmlFor={`rg-i-${v}`}>{v === 'adult' ? 'Adult' : 'Child'}</Label></div>)}
          </RadioGroup>
          <p className="text-sm text-destructive">Choose a ticket type.</p>
        </div>
      ),
      code: `<RadioGroupItem value="adult" aria-invalid />`,
    },
  ],
  switch: [
    {
      group: G, title: 'Disabled',
      preview: (<>
        <div className="flex items-center gap-2"><Switch id="sw-d1" disabled /><Label htmlFor="sw-d1">Off</Label></div>
        <div className="flex items-center gap-2"><Switch id="sw-d2" disabled defaultChecked /><Label htmlFor="sw-d2">On</Label></div>
      </>),
      code: `<Switch disabled />
<Switch disabled defaultChecked />`,
    },
    {
      group: G, title: 'Invalid',
      preview: <div className="flex items-center gap-2"><Switch id="sw-i" aria-invalid /><Label htmlFor="sw-i">Accept the terms</Label></div>,
      code: `<Switch aria-invalid />`,
    },
  ],
  slider: [
    { group: G, title: 'Disabled', preview: <Slider aria-label="Volume" defaultValue={[40]} disabled className="w-[60%]" />, code: `<Slider defaultValue={[40]} disabled />` },
    { group: G, title: 'Invalid', preview: <Slider aria-label="Budget" defaultValue={[90]} aria-invalid className="w-[60%]" />, code: `<Slider defaultValue={[90]} aria-invalid />` },
  ],
  tabs: [
    {
      group: G, title: 'Disabled tab',
      preview: (
        <Tabs defaultValue="account">
          <TabsList>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
            <TabsTrigger value="billing" disabled>Billing</TabsTrigger>
          </TabsList>
          <TabsContent value="account" className="sr-only">Account panel</TabsContent>
        </Tabs>
      ),
      code: `<TabsTrigger value="billing" disabled>Billing</TabsTrigger>`,
    },
  ],
  accordion: [
    {
      group: G, title: 'Disabled item',
      preview: (
        <Accordion type="single" collapsible className="w-full max-w-sm">
          <AccordionItem value="a"><AccordionTrigger>Opening hours</AccordionTrigger><AccordionContent>Every day from 10:00 to 18:00.</AccordionContent></AccordionItem>
          <AccordionItem value="b"><AccordionTrigger disabled>Group bookings (unavailable)</AccordionTrigger><AccordionContent>Not available right now.</AccordionContent></AccordionItem>
        </Accordion>
      ),
      code: `<AccordionTrigger disabled>Group bookings (unavailable)</AccordionTrigger>`,
    },
  ],
  'input-otp': [
    { group: G, title: 'Disabled', preview: otp({ disabled: true, defaultValue: '12' }), code: `<InputOTP maxLength={4} disabled>...</InputOTP>` },
    {
      group: G, title: 'Invalid',
      preview: (
        <div className="flex flex-col gap-2">
          {otp({ defaultValue: '1234', 'aria-invalid': true })}
          <p className="text-sm text-destructive">That code is not correct.</p>
        </div>
      ),
      code: `<InputOTP maxLength={4} aria-invalid>...</InputOTP>`,
    },
  ],
  'toggle-group': [
    {
      group: G, title: 'Disabled',
      preview: (
        <ToggleGroup type="single" variant="outline" disabled defaultValue="a" aria-label="Alignment">
          <ToggleGroupItem value="a" aria-label="Left">L</ToggleGroupItem>
          <ToggleGroupItem value="b" aria-label="Center">C</ToggleGroupItem>
          <ToggleGroupItem value="c" aria-label="Right">R</ToggleGroupItem>
        </ToggleGroup>
      ),
      code: `<ToggleGroup type="single" disabled>...</ToggleGroup>`,
    },
  ],
  calendar: [
    {
      group: G, title: 'Disabled days',
      preview: <Calendar mode="single" defaultMonth={new Date(2026, 11)} disabled={{ dayOfWeek: [0, 6] }} className="rounded-md border" />,
      code: `<Calendar mode="single" disabled={{ dayOfWeek: [0, 6] }} />`,
    },
  ],
  combobox: [
    {
      group: G, title: 'Disabled',
      preview: <Button variant="outline" role="combobox" aria-label="Framework" aria-expanded={false} disabled className="w-[220px] justify-between font-normal">Select framework...<ChevronsUpDown className="opacity-50" /></Button>,
      code: `<Button variant="outline" role="combobox" disabled>Select framework...</Button>`,
    },
    {
      group: G, title: 'Invalid',
      preview: (
        <div className="flex flex-col gap-2">
          <Button variant="outline" role="combobox" aria-label="Framework" aria-expanded={false} aria-invalid className="w-[220px] justify-between font-normal">Select framework...<ChevronsUpDown className="opacity-50" /></Button>
          <p className="text-sm text-destructive">Choose a framework.</p>
        </div>
      ),
      code: `<Button variant="outline" role="combobox" aria-invalid>Select framework...</Button>`,
    },
  ],
  'date-picker': [
    {
      group: G, title: 'Disabled and invalid',
      preview: (<>
        <Button variant="outline" disabled className="w-[220px] justify-start font-normal text-muted-foreground">Pick a date</Button>
        <Button variant="outline" aria-invalid className="w-[220px] justify-start font-normal text-muted-foreground">Pick a date</Button>
      </>),
      code: `<Button variant="outline" disabled>Pick a date</Button>
<Button variant="outline" aria-invalid>Pick a date</Button>`,
    },
  ],
  'button-group': [
    {
      group: G, title: 'Disabled',
      preview: (
        <ButtonGroup>
          <Button variant="outline" disabled>Archive</Button>
          <Button variant="outline" disabled>Report</Button>
          <Button variant="outline">Snooze</Button>
        </ButtonGroup>
      ),
      code: `<ButtonGroup>
  <Button variant="outline" disabled>Archive</Button>
  <Button variant="outline">Snooze</Button>
</ButtonGroup>`,
    },
  ],
  'dropdown-menu': [
    {
      group: G, title: 'Disabled item',
      preview: (
        <DropdownMenu>
          <DropdownMenuTrigger asChild><Button variant="outline">Open</Button></DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem disabled>Billing (coming soon)</DropdownMenuItem>
            <DropdownMenuItem>Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
      code: `<DropdownMenuItem disabled>Billing (coming soon)</DropdownMenuItem>`,
    },
  ],
  pagination: [
    {
      group: G, title: 'Disabled previous',
      preview: (
        <Pagination>
          <PaginationContent>
            <PaginationItem><PaginationPrevious href="#" aria-disabled="true" tabIndex={-1} className="pointer-events-none opacity-50" /></PaginationItem>
            <PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem>
            <PaginationItem><PaginationLink href="#">2</PaginationLink></PaginationItem>
            <PaginationItem><PaginationNext href="#" /></PaginationItem>
          </PaginationContent>
        </Pagination>
      ),
      code: `<PaginationPrevious href="#" aria-disabled="true" tabIndex={-1} className="pointer-events-none opacity-50" />`,
    },
  ],
  field: [
    {
      group: G, title: 'Invalid with message',
      preview: (
        <Field className="w-72" data-invalid>
          <FieldLabel htmlFor="f-inv">Username</FieldLabel>
          <Input id="f-inv" aria-invalid defaultValue="ab" />
          <FieldDescription>Use 3 to 20 characters.</FieldDescription>
          <FieldError>Username is too short.</FieldError>
        </Field>
      ),
      code: `<Field data-invalid>
  <FieldLabel htmlFor="username">Username</FieldLabel>
  <Input id="username" aria-invalid />
  <FieldDescription>Use 3 to 20 characters.</FieldDescription>
  <FieldError>Username is too short.</FieldError>
</Field>`,
    },
  ],
  'input-group': [
    {
      group: G, title: 'Invalid and disabled',
      preview: (
        <div className="flex w-72 flex-col gap-3">
          <InputGroup><InputGroupAddon><Mail /></InputGroupAddon><InputGroupInput aria-label="Email" aria-invalid defaultValue="ada@" /></InputGroup>
          <InputGroup data-disabled="true"><InputGroupAddon><Mail /></InputGroupAddon><InputGroupInput aria-label="Email disabled" disabled placeholder="Email" /></InputGroup>
        </div>
      ),
      code: `<InputGroup>
  <InputGroupAddon><Mail /></InputGroupAddon>
  <InputGroupInput aria-invalid />
</InputGroup>
<InputGroup data-disabled="true">
  <InputGroupAddon><Mail /></InputGroupAddon>
  <InputGroupInput disabled />
</InputGroup>`,
    },
  ],
}
