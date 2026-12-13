import { useState } from 'react'
import { toast } from 'sonner'
import { Bell, ChevronsUpDown, CalendarIcon, Check, FolderOpen, Search, Settings, User } from 'lucide-react'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { ButtonGroup, ButtonGroupSeparator } from '@/components/ui/button-group'
import { Calendar } from '@/components/ui/calendar'
import { Card, CardContent } from '@/components/ui/card'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from '@/components/ui/context-menu'
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from '@/components/ui/input-group'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@/components/ui/item'
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle } from '@/components/ui/navigation-menu'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Progress } from '@/components/ui/progress'
import { Slider } from '@/components/ui/slider'
import { Spinner } from '@/components/ui/spinner'
import { cn } from '@/lib/utils'
import type { Item as DocItem } from '@/lib/registry'

function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  return <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-lg border" />
}

function DatePickerDemo() {
  const [date, setDate] = useState<Date | undefined>()
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className={cn('w-[240px] justify-start font-normal', !date && 'text-muted-foreground')}>
          <CalendarIcon /> {date ? date.toLocaleDateString() : 'Pick a date'}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar mode="single" selected={date} onSelect={setDate} />
      </PopoverContent>
    </Popover>
  )
}

const frameworks = ['Next.js', 'SvelteKit', 'Nuxt.js', 'Remix', 'Astro']
function ComboboxDemo() {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" role="combobox" aria-label="Framework" aria-expanded={open} className="w-[220px] justify-between font-normal">
          {value || 'Select framework...'}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[220px] p-0">
        <Command>
          <CommandInput placeholder="Search framework..." />
          <CommandList>
            <CommandEmpty>No framework found.</CommandEmpty>
            <CommandGroup>
              {frameworks.map((f) => (
                <CommandItem key={f} value={f} onSelect={(v) => { setValue(v === value ? '' : v); setOpen(false) }}>
                  {f}
                  <Check className={cn('ml-auto', value === f ? 'opacity-100' : 'opacity-0')} />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

function FormDemo() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const invalid = submitted && !/^\S+@\S+\.\S+$/.test(email)
  return (
    <form className="w-full max-w-sm" onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}>
      <FieldGroup>
        <Field data-invalid={invalid || undefined}>
          <FieldLabel htmlFor="form-email">Email</FieldLabel>
          <Input id="form-email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={invalid} placeholder="you@example.com" />
          {invalid ? <FieldError>Enter a valid email address.</FieldError> : <FieldDescription>We will send your tickets here.</FieldDescription>}
        </Field>
        <Button type="submit">Submit</Button>
      </FieldGroup>
    </form>
  )
}

export const extra: DocItem[] = [
  {
    id: 'alert-dialog', title: 'Alert Dialog', description: 'A modal dialog that interrupts the user with important content and expects a response.',
    deps: 'radix-ui', file: 'alert-dialog',
    usage: `import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"

<AlertDialog>
  <AlertDialogTrigger>Open</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    examples: [{
      title: 'Default',
      preview: (
        <AlertDialog>
          <AlertDialogTrigger asChild><Button variant="outline">Show Dialog</Button></AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
              <AlertDialogDescription>This action cannot be undone. This will permanently delete your booking.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>Continue</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      ),
      code: `<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="outline">Show Dialog</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone. This will permanently delete your booking.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    }],
  },
  {
    id: 'aspect-ratio', title: 'Aspect Ratio', description: 'Displays content within a desired ratio.', deps: 'radix-ui', file: 'aspect-ratio',
    usage: `import { AspectRatio } from "@/components/ui/aspect-ratio"

<AspectRatio ratio={16 / 9}>
  <img src="..." alt="Image" className="rounded-md object-cover" />
</AspectRatio>`,
    examples: [{
      title: '16 / 9',
      preview: (
        <div className="w-full max-w-sm">
          <AspectRatio ratio={16 / 9} className="flex items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground">16 / 9</AspectRatio>
        </div>
      ),
      code: `<AspectRatio ratio={16 / 9} className="bg-muted rounded-lg">
  <img src="..." alt="Photo" className="size-full rounded-lg object-cover" />
</AspectRatio>`,
    }],
  },
  {
    id: 'breadcrumb', title: 'Breadcrumb', description: 'Displays the path to the current resource using a hierarchy of links.', deps: 'radix-ui lucide-react', file: 'breadcrumb',
    usage: `import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Breadcrumb</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
    examples: [{
      title: 'Default',
      preview: (
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink href="#">Home</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbLink href="#">Tickets</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem><BreadcrumbPage>Family pass</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      ),
      code: `<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbLink href="/tickets">Tickets</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Family pass</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
    }],
  },
  {
    id: 'button-group', title: 'Button Group', description: 'A container that groups related buttons together with consistent styling.', deps: 'radix-ui class-variance-authority', file: 'button-group',
    usage: `import { ButtonGroup } from "@/components/ui/button-group"

<ButtonGroup>
  <Button variant="outline">Archive</Button>
  <Button variant="outline">Report</Button>
</ButtonGroup>`,
    examples: [
      {
        title: 'Default',
        preview: (
          <ButtonGroup>
            <Button variant="outline">Archive</Button>
            <Button variant="outline">Report</Button>
            <Button variant="outline">Snooze</Button>
          </ButtonGroup>
        ),
        code: `<ButtonGroup>
  <Button variant="outline">Archive</Button>
  <Button variant="outline">Report</Button>
  <Button variant="outline">Snooze</Button>
</ButtonGroup>`,
      },
      {
        title: 'With separator',
        preview: (
          <ButtonGroup>
            <Button variant="secondary">Copy</Button>
            <ButtonGroupSeparator />
            <Button variant="secondary">Paste</Button>
          </ButtonGroup>
        ),
        code: `<ButtonGroup>
  <Button variant="secondary">Copy</Button>
  <ButtonGroupSeparator />
  <Button variant="secondary">Paste</Button>
</ButtonGroup>`,
      },
      {
        title: 'With input',
        preview: (
          <ButtonGroup>
            <Input placeholder="Search..." />
            <Button variant="outline" size="icon" aria-label="Search"><Search /></Button>
          </ButtonGroup>
        ),
        code: `<ButtonGroup>
  <Input placeholder="Search..." />
  <Button variant="outline" size="icon"><Search /></Button>
</ButtonGroup>`,
      },
    ],
  },
  {
    id: 'calendar', title: 'Calendar', description: 'A date field component that allows users to enter and edit date.', deps: 'react-day-picker date-fns', file: 'calendar',
    usage: `import { Calendar } from "@/components/ui/calendar"

const [date, setDate] = useState<Date | undefined>(new Date())

<Calendar mode="single" selected={date} onSelect={setDate} className="rounded-lg border" />`,
    examples: [{
      title: 'Default',
      preview: <CalendarDemo />,
      code: `const [date, setDate] = useState<Date | undefined>(new Date())

<Calendar
  mode="single"
  selected={date}
  onSelect={setDate}
  className="rounded-lg border"
/>`,
    }],
  },
  {
    id: 'carousel', title: 'Carousel', description: 'A carousel with motion and swipe built using Embla.', deps: 'embla-carousel-react', file: 'carousel',
    usage: `import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

<Carousel>
  <CarouselContent>
    <CarouselItem>...</CarouselItem>
    <CarouselItem>...</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`,
    examples: [{
      title: 'Default',
      preview: (
        <Carousel className="w-[calc(100%-6rem)] max-w-xs">
          <CarouselContent>
            {[1, 2, 3, 4, 5].map((n) => (
              <CarouselItem key={n}>
                <Card><CardContent className="flex aspect-square items-center justify-center p-6"><span className="text-4xl font-semibold">{n}</span></CardContent></Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      ),
      code: `<Carousel className="w-full max-w-xs">
  <CarouselContent>
    {Array.from({ length: 5 }).map((_, i) => (
      <CarouselItem key={i}>
        <Card>
          <CardContent className="flex aspect-square items-center justify-center p-6">
            <span className="text-4xl font-semibold">{i + 1}</span>
          </CardContent>
        </Card>
      </CarouselItem>
    ))}
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`,
    }],
  },
  {
    id: 'collapsible', title: 'Collapsible', description: 'An interactive component which expands/collapses a panel.', deps: 'radix-ui', file: 'collapsible',
    usage: `import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

<Collapsible>
  <CollapsibleTrigger>Can I use this in my project?</CollapsibleTrigger>
  <CollapsibleContent>Yes. Free to use for personal and commercial projects.</CollapsibleContent>
</Collapsible>`,
    examples: [{
      title: 'Default',
      preview: (
        <Collapsible className="flex w-[320px] flex-col gap-2">
          <div className="flex items-center justify-between gap-4">
            <h4 className="text-sm font-semibold">3 items in your cart</h4>
            <CollapsibleTrigger asChild><Button variant="ghost" size="icon-sm" aria-label="Toggle items"><ChevronsUpDown /></Button></CollapsibleTrigger>
          </div>
          <div className="rounded-md border px-4 py-2 font-mono text-sm">Family pass</div>
          <CollapsibleContent className="flex flex-col gap-2">
            <div className="rounded-md border px-4 py-2 font-mono text-sm">Parking</div>
            <div className="rounded-md border px-4 py-2 font-mono text-sm">Locker</div>
          </CollapsibleContent>
        </Collapsible>
      ),
      code: `<Collapsible className="flex w-[320px] flex-col gap-2">
  <div className="flex items-center justify-between gap-4">
    <h4 className="text-sm font-semibold">3 items in your cart</h4>
    <CollapsibleTrigger asChild>
      <Button variant="ghost" size="icon-sm"><ChevronsUpDown /></Button>
    </CollapsibleTrigger>
  </div>
  <div className="rounded-md border px-4 py-2 font-mono text-sm">Family pass</div>
  <CollapsibleContent className="flex flex-col gap-2">
    <div className="rounded-md border px-4 py-2 font-mono text-sm">Parking</div>
    <div className="rounded-md border px-4 py-2 font-mono text-sm">Locker</div>
  </CollapsibleContent>
</Collapsible>`,
    }],
  },
  {
    id: 'combobox', title: 'Combobox', description: 'Autocomplete input and command palette with a list of suggestions.', deps: 'radix-ui cmdk', file: 'command popover',
    usage: `// Compose Popover + Command
<Popover>
  <PopoverTrigger asChild><Button variant="outline" role="combobox" aria-label="Framework">Select...</Button></PopoverTrigger>
  <PopoverContent className="p-0">
    <Command>
      <CommandInput placeholder="Search..." />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup><CommandItem>Item</CommandItem></CommandGroup>
      </CommandList>
    </Command>
  </PopoverContent>
</Popover>`,
    examples: [{
      title: 'Default',
      preview: <ComboboxDemo />,
      code: `const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"]

export function Combobox() {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState("")
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" role="combobox" aria-label="Framework" className="w-[220px] justify-between">
          {value || "Select framework..."}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[220px] p-0">
        <Command>
          <CommandInput placeholder="Search framework..." />
          <CommandList>
            <CommandEmpty>No framework found.</CommandEmpty>
            <CommandGroup>
              {frameworks.map((f) => (
                <CommandItem key={f} value={f} onSelect={(v) => { setValue(v); setOpen(false) }}>
                  {f}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}`,
    }],
  },
  {
    id: 'command', title: 'Command', description: 'Fast, composable, unstyled command menu for React.', deps: 'cmdk', file: 'command',
    usage: `import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"

<Command>
  <CommandInput placeholder="Type a command or search..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem>Calendar</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`,
    examples: [{
      title: 'Default',
      preview: (
        <Command className="max-w-sm rounded-lg border shadow-md">
          <CommandInput placeholder="Type a command or search..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              <CommandItem><CalendarIcon /> Calendar</CommandItem>
              <CommandItem><User /> Profile</CommandItem>
              <CommandItem><Settings /> Settings</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      ),
      code: `<Command className="max-w-sm rounded-lg border shadow-md">
  <CommandInput placeholder="Type a command or search..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem><CalendarIcon /> Calendar</CommandItem>
      <CommandItem><User /> Profile</CommandItem>
      <CommandItem><Settings /> Settings</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`,
    }],
  },
  {
    id: 'context-menu', title: 'Context Menu', description: 'Displays a menu to the user, such as a set of actions or functions, triggered by a right click.', deps: 'radix-ui lucide-react', file: 'context-menu',
    usage: `import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu"

<ContextMenu>
  <ContextMenuTrigger>Right click</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Profile</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
    examples: [{
      title: 'Default',
      preview: (
        <ContextMenu>
          <ContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed text-sm">Right click here</ContextMenuTrigger>
          <ContextMenuContent className="w-52">
            <ContextMenuItem>Back</ContextMenuItem>
            <ContextMenuItem>Forward</ContextMenuItem>
            <ContextMenuItem>Reload</ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem>Save as...</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      ),
      code: `<ContextMenu>
  <ContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed text-sm">
    Right click here
  </ContextMenuTrigger>
  <ContextMenuContent className="w-52">
    <ContextMenuItem>Back</ContextMenuItem>
    <ContextMenuItem>Forward</ContextMenuItem>
    <ContextMenuItem>Reload</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem>Save as...</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
    }],
  },
  {
    id: 'date-picker', title: 'Date Picker', description: 'A date picker component with range and presets.', deps: 'react-day-picker date-fns radix-ui', file: 'calendar popover',
    usage: `// Compose Popover + Calendar
<Popover>
  <PopoverTrigger asChild><Button variant="outline">Pick a date</Button></PopoverTrigger>
  <PopoverContent className="w-auto p-0">
    <Calendar mode="single" selected={date} onSelect={setDate} />
  </PopoverContent>
</Popover>`,
    examples: [{
      title: 'Default',
      preview: <DatePickerDemo />,
      code: `const [date, setDate] = useState<Date | undefined>()

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline" className="w-[240px] justify-start font-normal">
      <CalendarIcon /> {date ? date.toLocaleDateString() : "Pick a date"}
    </Button>
  </PopoverTrigger>
  <PopoverContent className="w-auto p-0" align="start">
    <Calendar mode="single" selected={date} onSelect={setDate} />
  </PopoverContent>
</Popover>`,
    }],
  },
  {
    id: 'drawer', title: 'Drawer', description: 'A drawer component for React.', deps: 'vaul', file: 'drawer',
    usage: `import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"

<Drawer>
  <DrawerTrigger>Open</DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Are you absolutely sure?</DrawerTitle>
      <DrawerDescription>This action cannot be undone.</DrawerDescription>
    </DrawerHeader>
  </DrawerContent>
</Drawer>`,
    examples: [{
      title: 'Default',
      preview: (
        <Drawer>
          <DrawerTrigger asChild><Button variant="outline">Open Drawer</Button></DrawerTrigger>
          <DrawerContent>
            <div className="mx-auto w-full max-w-sm">
              <DrawerHeader>
                <DrawerTitle>Move goal</DrawerTitle>
                <DrawerDescription>Set your daily activity goal.</DrawerDescription>
              </DrawerHeader>
              <DrawerFooter>
                <Button>Submit</Button>
                <DrawerClose asChild><Button variant="outline">Cancel</Button></DrawerClose>
              </DrawerFooter>
            </div>
          </DrawerContent>
        </Drawer>
      ),
      code: `<Drawer>
  <DrawerTrigger asChild>
    <Button variant="outline">Open Drawer</Button>
  </DrawerTrigger>
  <DrawerContent>
    <div className="mx-auto w-full max-w-sm">
      <DrawerHeader>
        <DrawerTitle>Move goal</DrawerTitle>
        <DrawerDescription>Set your daily activity goal.</DrawerDescription>
      </DrawerHeader>
      <DrawerFooter>
        <Button>Submit</Button>
        <DrawerClose asChild><Button variant="outline">Cancel</Button></DrawerClose>
      </DrawerFooter>
    </div>
  </DrawerContent>
</Drawer>`,
    }],
  },
  {
    id: 'empty', title: 'Empty', description: 'Use the Empty component to display an empty state.', deps: 'class-variance-authority', file: 'empty',
    usage: `import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon"><FolderOpen /></EmptyMedia>
    <EmptyTitle>No projects yet</EmptyTitle>
    <EmptyDescription>Get started by creating your first project.</EmptyDescription>
  </EmptyHeader>
</Empty>`,
    examples: [{
      title: 'Default',
      preview: (
        <Empty className="border border-dashed">
          <EmptyHeader>
            <EmptyMedia variant="icon"><FolderOpen /></EmptyMedia>
            <EmptyTitle>No tickets yet</EmptyTitle>
            <EmptyDescription>You have not purchased any tickets. Start planning your visit.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent><Button>Buy tickets</Button></EmptyContent>
        </Empty>
      ),
      code: `<Empty className="border border-dashed">
  <EmptyHeader>
    <EmptyMedia variant="icon"><FolderOpen /></EmptyMedia>
    <EmptyTitle>No tickets yet</EmptyTitle>
    <EmptyDescription>
      You have not purchased any tickets. Start planning your visit.
    </EmptyDescription>
  </EmptyHeader>
  <EmptyContent><Button>Buy tickets</Button></EmptyContent>
</Empty>`,
    }],
  },
  {
    id: 'field', title: 'Field', description: 'Combine labels, controls, and help text to compose accessible form fields and grouped inputs.', deps: 'class-variance-authority radix-ui', file: 'field',
    usage: `import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"

<FieldGroup>
  <Field>
    <FieldLabel htmlFor="name">Name</FieldLabel>
    <Input id="name" />
    <FieldDescription>Your full name.</FieldDescription>
  </Field>
</FieldGroup>`,
    examples: [{
      title: 'Fieldset',
      preview: (
        <FieldSet className="w-full max-w-sm">
          <FieldLegend>Guest details</FieldLegend>
          <FieldDescription>We use this to prepare your tickets.</FieldDescription>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="field-name">Full name</FieldLabel>
              <Input id="field-name" placeholder="Evil Rabbit" />
            </Field>
            <Field>
              <FieldLabel htmlFor="field-email">Email</FieldLabel>
              <Input id="field-email" type="email" placeholder="you@example.com" />
              <FieldDescription>We will never share your email.</FieldDescription>
            </Field>
          </FieldGroup>
        </FieldSet>
      ),
      code: `<FieldSet>
  <FieldLegend>Guest details</FieldLegend>
  <FieldDescription>We use this to prepare your tickets.</FieldDescription>
  <FieldGroup>
    <Field>
      <FieldLabel htmlFor="name">Full name</FieldLabel>
      <Input id="name" placeholder="Evil Rabbit" />
    </Field>
    <Field>
      <FieldLabel htmlFor="email">Email</FieldLabel>
      <Input id="email" type="email" placeholder="you@example.com" />
      <FieldDescription>We will never share your email.</FieldDescription>
    </Field>
  </FieldGroup>
</FieldSet>`,
    }],
  },
  {
    id: 'form', title: 'Form', description: 'Build forms with Field, validation state and helper text.', deps: 'class-variance-authority radix-ui', file: 'field input button',
    usage: `<form onSubmit={onSubmit}>
  <FieldGroup>
    <Field data-invalid={invalid}>
      <FieldLabel htmlFor="email">Email</FieldLabel>
      <Input id="email" aria-invalid={invalid} />
      {invalid && <FieldError>Enter a valid email address.</FieldError>}
    </Field>
    <Button type="submit">Submit</Button>
  </FieldGroup>
</form>`,
    examples: [{
      title: 'Validation',
      preview: <FormDemo />,
      code: `const [email, setEmail] = useState("")
const [submitted, setSubmitted] = useState(false)
const invalid = submitted && !/^\\S+@\\S+\\.\\S+$/.test(email)

<form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}>
  <FieldGroup>
    <Field data-invalid={invalid || undefined}>
      <FieldLabel htmlFor="form-email">Email</FieldLabel>
      <Input id="form-email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={invalid} />
      {invalid ? <FieldError>Enter a valid email address.</FieldError> : <FieldDescription>We will send your tickets here.</FieldDescription>}
    </Field>
    <Button type="submit">Submit</Button>
  </FieldGroup>
</form>`,
    }],
  },
  {
    id: 'input-group', title: 'Input Group', description: 'Add icons, text, buttons and other content to inputs.', deps: 'class-variance-authority', file: 'input-group',
    usage: `import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

<InputGroup>
  <InputGroupInput placeholder="Search..." />
  <InputGroupAddon><Search /></InputGroupAddon>
</InputGroup>`,
    examples: [
      {
        title: 'Icon',
        preview: (
          <InputGroup className="max-w-sm">
            <InputGroupInput placeholder="Search..." />
            <InputGroupAddon><Search /></InputGroupAddon>
          </InputGroup>
        ),
        code: `<InputGroup>
  <InputGroupInput placeholder="Search..." />
  <InputGroupAddon><Search /></InputGroupAddon>
</InputGroup>`,
      },
      {
        title: 'Text and button',
        preview: (
          <InputGroup className="max-w-sm">
            <InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon>
            <InputGroupInput placeholder="example.com" />
            <InputGroupAddon align="inline-end"><InputGroupButton>Copy</InputGroupButton></InputGroupAddon>
          </InputGroup>
        ),
        code: `<InputGroup>
  <InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon>
  <InputGroupInput placeholder="example.com" />
  <InputGroupAddon align="inline-end">
    <InputGroupButton>Copy</InputGroupButton>
  </InputGroupAddon>
</InputGroup>`,
      },
    ],
  },
  {
    id: 'input-otp', title: 'Input OTP', description: 'Accessible one-time password component with copy paste functionality.', deps: 'input-otp', file: 'input-otp',
    usage: `import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"

<InputOTP maxLength={6}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
  </InputOTPGroup>
</InputOTP>`,
    examples: [{
      title: 'Default',
      preview: (
        <InputOTP maxLength={6} aria-label="One-time code">
          <InputOTPGroup>
            {[0, 1, 2, 3, 4, 5].map((i) => <InputOTPSlot key={i} index={i} />)}
          </InputOTPGroup>
        </InputOTP>
      ),
      code: `<InputOTP maxLength={6}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`,
    }],
  },
  {
    id: 'item', title: 'Item', description: 'A versatile component for displaying content with media, title, description and actions.', deps: 'class-variance-authority radix-ui', file: 'item',
    usage: `import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"

<Item variant="outline">
  <ItemContent>
    <ItemTitle>Title</ItemTitle>
    <ItemDescription>Description</ItemDescription>
  </ItemContent>
  <ItemActions><Button size="sm">Action</Button></ItemActions>
</Item>`,
    examples: [{
      title: 'Outline',
      preview: (
        <Item variant="outline" className="w-full max-w-md">
          <ItemMedia variant="icon"><Bell /></ItemMedia>
          <ItemContent>
            <ItemTitle>Notifications</ItemTitle>
            <ItemDescription>Get a message when your tickets are ready.</ItemDescription>
          </ItemContent>
          <ItemActions><Button size="sm" variant="outline">Enable</Button></ItemActions>
        </Item>
      ),
      code: `<Item variant="outline">
  <ItemMedia variant="icon"><Bell /></ItemMedia>
  <ItemContent>
    <ItemTitle>Notifications</ItemTitle>
    <ItemDescription>Get a message when your tickets are ready.</ItemDescription>
  </ItemContent>
  <ItemActions><Button size="sm" variant="outline">Enable</Button></ItemActions>
</Item>`,
    }],
  },
  {
    id: 'navigation-menu', title: 'Navigation Menu', description: 'A collection of links for navigating websites.', deps: 'radix-ui class-variance-authority', file: 'navigation-menu',
    usage: `import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu"

<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuLink href="/docs" className={navigationMenuTriggerStyle()}>Docs</NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
    examples: [{
      title: 'Default',
      align: 'start',
      preview: (
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Plan your visit</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[300px] gap-1 p-2">
                  {['Tickets', 'Opening hours', 'Getting here'].map((t) => (
                    <li key={t}><NavigationMenuLink href="#" className="block rounded-md p-2 text-sm hover:bg-accent">{t}</NavigationMenuLink></li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem><NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>Hotels</NavigationMenuLink></NavigationMenuItem>
            <NavigationMenuItem><NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>Events</NavigationMenuLink></NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      ),
      code: `<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Plan your visit</NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="grid w-[300px] gap-1 p-2">
          <li><NavigationMenuLink href="#">Tickets</NavigationMenuLink></li>
          <li><NavigationMenuLink href="#">Opening hours</NavigationMenuLink></li>
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>Hotels</NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>`,
    }],
  },
  {
    id: 'pagination', title: 'Pagination', description: 'Pagination with page navigation, next and previous links.', deps: 'lucide-react', file: 'pagination',
    usage: `import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"

<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
    <PaginationItem><PaginationLink href="#">1</PaginationLink></PaginationItem>
    <PaginationItem><PaginationNext href="#" /></PaginationItem>
  </PaginationContent>
</Pagination>`,
    examples: [{
      title: 'Default',
      preview: (
        <Pagination>
          <PaginationContent>
            <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
            <PaginationItem><PaginationLink href="#">1</PaginationLink></PaginationItem>
            <PaginationItem><PaginationLink href="#" isActive>2</PaginationLink></PaginationItem>
            <PaginationItem><PaginationLink href="#">3</PaginationLink></PaginationItem>
            <PaginationItem><PaginationEllipsis /></PaginationItem>
            <PaginationItem><PaginationNext href="#" /></PaginationItem>
          </PaginationContent>
        </Pagination>
      ),
      code: `<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
    <PaginationItem><PaginationLink href="#">1</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink href="#" isActive>2</PaginationLink></PaginationItem>
    <PaginationItem><PaginationLink href="#">3</PaginationLink></PaginationItem>
    <PaginationItem><PaginationEllipsis /></PaginationItem>
    <PaginationItem><PaginationNext href="#" /></PaginationItem>
  </PaginationContent>
</Pagination>`,
    }],
  },
  {
    id: 'popover', title: 'Popover', description: 'Displays rich content in a portal, triggered by a button.', deps: 'radix-ui', file: 'popover',
    usage: `import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

<Popover>
  <PopoverTrigger>Open</PopoverTrigger>
  <PopoverContent>Place content for the popover here.</PopoverContent>
</Popover>`,
    examples: [{
      title: 'Default',
      preview: (
        <Popover>
          <PopoverTrigger asChild><Button variant="outline">Open popover</Button></PopoverTrigger>
          <PopoverContent className="w-72">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="pop-width">Width</FieldLabel>
                <Input id="pop-width" defaultValue="100%" />
              </Field>
              <Field>
                <FieldLabel htmlFor="pop-height">Height</FieldLabel>
                <Input id="pop-height" defaultValue="25px" />
              </Field>
            </FieldGroup>
          </PopoverContent>
        </Popover>
      ),
      code: `<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Open popover</Button>
  </PopoverTrigger>
  <PopoverContent className="w-72">
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="width">Width</FieldLabel>
        <Input id="width" defaultValue="100%" />
      </Field>
    </FieldGroup>
  </PopoverContent>
</Popover>`,
    }],
  },
  {
    id: 'progress', title: 'Progress', description: 'Displays an indicator showing the completion progress of a task.', deps: 'radix-ui', file: 'progress',
    usage: `import { Progress } from "@/components/ui/progress"

<Progress value={33} />`,
    examples: [{
      title: 'Default',
      preview: <Progress value={60} aria-label="Upload progress" className="w-[60%]" />,
      code: `<Progress value={60} aria-label="Upload progress" className="w-[60%]" />`,
    }],
  },
  {
    id: 'slider', title: 'Slider', description: 'An input where the user selects a value from within a given range.', deps: 'radix-ui', file: 'slider',
    usage: `import { Slider } from "@/components/ui/slider"

<Slider defaultValue={[33]} max={100} step={1} />`,
    examples: [
      { title: 'Default', preview: <Slider defaultValue={[50]} max={100} step={1} aria-label="Volume" className="w-[60%]" />, code: `<Slider defaultValue={[50]} max={100} step={1} aria-label="Volume" className="w-[60%]" />` },
      { title: 'Range', preview: <Slider defaultValue={[25, 75]} max={100} step={1} aria-label="Price range" className="w-[60%]" />, code: `<Slider defaultValue={[25, 75]} max={100} step={1} aria-label="Price range" className="w-[60%]" />` },
    ],
  },
  {
    id: 'sonner', title: 'Sonner', description: 'An opinionated toast component for React.', deps: 'sonner', file: 'sonner',
    usage: `import { toast } from "sonner"
import { Toaster } from "@/components/ui/sonner"

// once, in your layout
<Toaster />

toast("Event has been created")`,
    examples: [
      {
        title: 'Default',
        preview: (
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => toast('Event has been created', { description: 'Sunday, December 03, 2023 at 9:00 AM' })}>Show toast</Button>
            <Button variant="outline" onClick={() => toast.success('Tickets booked')}>Success</Button>
            <Button variant="outline" onClick={() => toast.warning('Long waits expected')}>Warning</Button>
            <Button variant="outline" onClick={() => toast.error('Payment failed')}>Error</Button>
            <Button variant="outline" onClick={() => toast.info('Park opens at 10:00')}>Info</Button>
          </div>
        ),
        code: `toast("Event has been created", { description: "Sunday, December 03, 2023 at 9:00 AM" })
toast.success("Tickets booked")
toast.warning("Long waits expected")
toast.error("Payment failed")
toast.info("Park opens at 10:00")`,
      },
      {
        title: 'With action',
        preview: (
          <Button
            variant="outline"
            onClick={() => toast.success('Ticket removed', { action: { label: 'Undo', onClick: () => toast('Ticket restored') } })}
          >
            Remove ticket
          </Button>
        ),
        code: `toast.success("Ticket removed", {
  action: { label: "Undo", onClick: () => toast("Ticket restored") },
})`,
      },
    ],
  },
  {
    id: 'spinner', title: 'Spinner', description: 'An indicator that can be used to show a loading state.', deps: 'lucide-react', file: 'spinner',
    usage: `import { Spinner } from "@/components/ui/spinner"

<Spinner />`,
    examples: [{
      title: 'Sizes',
      preview: (
        <>
          <Spinner />
          <Spinner className="size-6" />
          <Spinner className="size-8" />
          <Button disabled><Spinner /> Loading</Button>
        </>
      ),
      code: `<Spinner />
<Spinner className="size-6" />
<Spinner className="size-8" />
<Button disabled><Spinner /> Loading</Button>`,
    }],
  },
]

