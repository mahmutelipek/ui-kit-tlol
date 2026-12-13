import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, XAxis } from 'recharts'
import { Calendar, Home, Inbox, Search, Settings, Ticket } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card'
import { Input } from '@/components/ui/input'
import { Kbd, KbdGroup } from '@/components/ui/kbd'
import { Label } from '@/components/ui/label'
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from '@/components/ui/menubar'
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from '@/components/ui/sheet'
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { Checkbox } from '@/components/ui/checkbox'
import type { Item } from '@/lib/registry'

const visits = [
  { month: 'Jan', adults: 186, kids: 80 },
  { month: 'Feb', adults: 305, kids: 200 },
  { month: 'Mar', adults: 237, kids: 120 },
  { month: 'Apr', adults: 273, kids: 190 },
  { month: 'May', adults: 409, kids: 230 },
  { month: 'Jun', adults: 514, kids: 340 },
]
const visitsConfig = {
  adults: { label: 'Adults', color: 'var(--chart-1)' },
  kids: { label: 'Kids', color: 'var(--chart-2)' },
} satisfies ChartConfig

const mix = [
  { name: 'online', value: 420, fill: 'var(--chart-1)' },
  { name: 'gate', value: 210, fill: 'var(--chart-2)' },
  { name: 'partner', value: 130, fill: 'var(--chart-3)' },
  { name: 'group', value: 90, fill: 'var(--chart-4)' },
]
const mixConfig = {
  value: { label: 'Tickets' },
  online: { label: 'Online', color: 'var(--chart-1)' },
  gate: { label: 'At the gate', color: 'var(--chart-2)' },
  partner: { label: 'Partners', color: 'var(--chart-3)' },
  group: { label: 'Groups', color: 'var(--chart-4)' },
} satisfies ChartConfig

function SidebarFrame() {
  const items = [
    { title: 'Home', icon: Home },
    { title: 'Tickets', icon: Ticket },
    { title: 'Inbox', icon: Inbox },
    { title: 'Calendar', icon: Calendar },
    { title: 'Search', icon: Search },
    { title: 'Settings', icon: Settings },
  ]
  // the transform makes this box the containing block of the fixed sidebar, so it stays inside the preview
  return (
    <div className="relative h-[360px] w-full max-w-2xl overflow-hidden rounded-lg border [transform:translateZ(0)]">
      <SidebarProvider className="min-h-0 h-full" style={{ '--sidebar-width': '12rem' } as React.CSSProperties}>
        <Sidebar collapsible="none" className="h-full border-r">
          <SidebarHeader className="px-4 py-3 font-semibold">Legends</SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Application</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((i, k) => (
                    <SidebarMenuItem key={i.title}>
                      <SidebarMenuButton isActive={k === 1}><i.icon /><span>{i.title}</span></SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <header className="flex h-12 items-center gap-2 border-b px-3">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-4" />
            <span className="text-sm font-medium">Tickets</span>
          </header>
          <div className="p-4 text-sm text-muted-foreground">Page content goes here.</div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

function SheetDemo({ side }: { side: 'top' | 'right' | 'bottom' | 'left' }) {
  return (
    <Sheet>
      <SheetTrigger asChild><Button variant="outline" className="capitalize">{side}</Button></SheetTrigger>
      <SheetContent side={side}>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>Make changes to your profile here. Click save when you are done.</SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 px-4">
          <div className="grid gap-2"><Label htmlFor={`sn-${side}`}>Name</Label><Input id={`sn-${side}`} defaultValue="Mahmut" /></div>
        </div>
        <SheetFooter>
          <Button>Save changes</Button>
          <SheetClose asChild><Button variant="outline">Close</Button></SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

function ScrollDemo() {
  const tags = Array.from({ length: 30 }, (_, i) => `v1.${30 - i}.0`)
  return (
    <ScrollArea className="h-56 w-48 rounded-md border">
      <div className="p-4">
        <h4 className="mb-4 text-sm leading-none font-medium">Releases</h4>
        {tags.map((t) => (
          <div key={t}>
            <div className="text-sm">{t}</div>
            <Separator className="my-2" />
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}

function LabelDemo() {
  const [on, setOn] = useState(false)
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="terms-l" checked={on} onCheckedChange={(v) => setOn(v === true)} />
      <Label htmlFor="terms-l">Accept terms and conditions</Label>
    </div>
  )
}

export const moreItems: Item[] = [
  {
    id: 'kbd', title: 'Kbd', description: 'Used to display textual user input from keyboard.', deps: 'none', file: 'kbd',
    usage: `import { Kbd, KbdGroup } from "@/components/ui/kbd"

<KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>`,
    examples: [
      { title: 'Default', preview: <><Kbd>Ctrl</Kbd><Kbd>B</Kbd><Kbd>⌘</Kbd><Kbd>⇧</Kbd><Kbd>⌥</Kbd><Kbd>⌃</Kbd></>, code: `<Kbd>Ctrl</Kbd>\n<Kbd>B</Kbd>\n<Kbd>⌘</Kbd>` },
      { title: 'Group', preview: <KbdGroup><Kbd>Ctrl</Kbd><span className="text-muted-foreground">+</span><Kbd>K</Kbd></KbdGroup>, code: `<KbdGroup>\n  <Kbd>Ctrl</Kbd>\n  <span>+</span>\n  <Kbd>K</Kbd>\n</KbdGroup>` },
      { title: 'In a button', preview: <Button variant="outline" size="sm">Accept <Kbd>⏎</Kbd></Button>, code: `<Button variant="outline" size="sm">Accept <Kbd>⏎</Kbd></Button>` },
    ],
  },
  {
    id: 'label', title: 'Label', description: 'Renders an accessible label associated with controls.', deps: 'radix-ui', file: 'label',
    usage: `import { Label } from "@/components/ui/label"

<Label htmlFor="email">Your email address</Label>`,
    examples: [
      { title: 'With checkbox', preview: <LabelDemo />, code: `<div className="flex items-center gap-2">\n  <Checkbox id="terms" />\n  <Label htmlFor="terms">Accept terms and conditions</Label>\n</div>` },
      { title: 'With input', preview: <div className="grid w-full max-w-sm gap-2"><Label htmlFor="em-l">Email</Label><Input id="em-l" type="email" placeholder="you@example.com" /></div>, code: `<Label htmlFor="email">Email</Label>\n<Input id="email" type="email" placeholder="you@example.com" />` },
    ],
  },
  {
    id: 'scroll-area', title: 'Scroll Area', description: 'Augments native scroll functionality for custom, cross-browser styling.', deps: 'radix-ui', file: 'scroll-area',
    usage: `import { ScrollArea } from "@/components/ui/scroll-area"

<ScrollArea className="h-72 w-48 rounded-md border">...</ScrollArea>`,
    examples: [
      { title: 'Vertical', preview: <ScrollDemo />, code: `<ScrollArea className="h-56 w-48 rounded-md border">\n  <div className="p-4">...</div>\n</ScrollArea>` },
    ],
  },
  {
    id: 'sheet', title: 'Sheet', description: 'Extends the Dialog component to display content that complements the main content of the screen.', deps: 'radix-ui lucide-react', file: 'sheet',
    usage: `import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

<Sheet>
  <SheetTrigger>Open</SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Are you absolutely sure?</SheetTitle>
      <SheetDescription>This action cannot be undone.</SheetDescription>
    </SheetHeader>
  </SheetContent>
</Sheet>`,
    examples: [
      { title: 'Side', preview: <>{(['top', 'right', 'bottom', 'left'] as const).map((s) => <SheetDemo key={s} side={s} />)}</>, code: `<SheetContent side="right"> // top | right | bottom | left` },
    ],
  },
  {
    id: 'hover-card', title: 'Hover Card', description: 'For sighted users to preview content available behind a link.', deps: 'radix-ui', file: 'hover-card',
    usage: `import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

<HoverCard>
  <HoverCardTrigger>Hover</HoverCardTrigger>
  <HoverCardContent>The React Framework</HoverCardContent>
</HoverCard>`,
    examples: [
      {
        title: 'Default',
        preview: (
          <HoverCard>
            <HoverCardTrigger asChild><Button variant="link">@legends</Button></HoverCardTrigger>
            <HoverCardContent className="w-72">
              <div className="flex gap-3">
                <Avatar><AvatarFallback>LL</AvatarFallback></Avatar>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold">@legends</h4>
                  <p className="text-sm">Rides, shows and stories for the whole family.</p>
                  <span className="text-xs text-muted-foreground">Joined December 2024</span>
                </div>
              </div>
            </HoverCardContent>
          </HoverCard>
        ),
        code: `<HoverCard>\n  <HoverCardTrigger asChild><Button variant="link">@legends</Button></HoverCardTrigger>\n  <HoverCardContent className="w-72">...</HoverCardContent>\n</HoverCard>`,
      },
    ],
  },
  {
    id: 'menubar', title: 'Menubar', description: 'A visually persistent menu common in desktop applications that provides quick access to a consistent set of commands.', deps: 'radix-ui lucide-react', file: 'menubar',
    usage: `import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/ui/menubar"

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent><MenubarItem>New Tab</MenubarItem></MenubarContent>
  </MenubarMenu>
</Menubar>`,
    examples: [
      {
        title: 'Default',
        preview: (
          <Menubar>
            <MenubarMenu>
              <MenubarTrigger>File</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>New Tab <MenubarShortcut>⌘T</MenubarShortcut></MenubarItem>
                <MenubarItem>New Window <MenubarShortcut>⌘N</MenubarShortcut></MenubarItem>
                <MenubarSeparator />
                <MenubarItem>Print <MenubarShortcut>⌘P</MenubarShortcut></MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>Edit</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Undo <MenubarShortcut>⌘Z</MenubarShortcut></MenubarItem>
                <MenubarItem>Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut></MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>View</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>Reload <MenubarShortcut>⌘R</MenubarShortcut></MenubarItem>
                <MenubarItem disabled>Force Reload</MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
        ),
        code: `<Menubar>\n  <MenubarMenu>\n    <MenubarTrigger>File</MenubarTrigger>\n    <MenubarContent>\n      <MenubarItem>New Tab <MenubarShortcut>⌘T</MenubarShortcut></MenubarItem>\n      <MenubarSeparator />\n      <MenubarItem>Print</MenubarItem>\n    </MenubarContent>\n  </MenubarMenu>\n</Menubar>`,
      },
    ],
  },
  {
    id: 'resizable', title: 'Resizable', description: 'Accessible resizable panel groups and layouts with keyboard support.', deps: 'react-resizable-panels lucide-react', file: 'resizable',
    usage: `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

<ResizablePanelGroup orientation="horizontal">
  <ResizablePanel>One</ResizablePanel>
  <ResizableHandle />
  <ResizablePanel>Two</ResizablePanel>
</ResizablePanelGroup>`,
    examples: [
      {
        title: 'Horizontal',
        preview: (
          <ResizablePanelGroup orientation="horizontal" className="min-h-[200px] max-w-md rounded-lg border">
            <ResizablePanel defaultSize={50}><div className="flex h-full items-center justify-center p-6"><span className="font-semibold">One</span></div></ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={50}><div className="flex h-full items-center justify-center p-6"><span className="font-semibold">Two</span></div></ResizablePanel>
          </ResizablePanelGroup>
        ),
        code: `<ResizablePanelGroup orientation="horizontal" className="min-h-[200px] max-w-md rounded-lg border">\n  <ResizablePanel defaultSize={50}>One</ResizablePanel>\n  <ResizableHandle withHandle />\n  <ResizablePanel defaultSize={50}>Two</ResizablePanel>\n</ResizablePanelGroup>`,
      },
      {
        title: 'Vertical',
        preview: (
          <ResizablePanelGroup orientation="vertical" className="min-h-[240px] max-w-md rounded-lg border">
            <ResizablePanel defaultSize={30}><div className="flex h-full items-center justify-center p-6"><span className="font-semibold">Header</span></div></ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize={70}><div className="flex h-full items-center justify-center p-6"><span className="font-semibold">Content</span></div></ResizablePanel>
          </ResizablePanelGroup>
        ),
        code: `<ResizablePanelGroup orientation="vertical">...</ResizablePanelGroup>`,
      },
    ],
  },
  {
    id: 'sidebar', title: 'Sidebar', description: 'A composable, themeable and customizable sidebar component.', deps: 'radix-ui class-variance-authority lucide-react', file: 'sidebar sheet tooltip skeleton separator input',
    usage: `import { Sidebar, SidebarContent, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"

<SidebarProvider>
  <Sidebar><SidebarContent>...</SidebarContent></Sidebar>
  <main><SidebarTrigger />...</main>
</SidebarProvider>`,
    examples: [
      { title: 'Default', align: 'start', preview: <SidebarFrame />, code: `<SidebarProvider>\n  <Sidebar>\n    <SidebarHeader>Legends</SidebarHeader>\n    <SidebarContent>\n      <SidebarGroup>\n        <SidebarGroupLabel>Application</SidebarGroupLabel>\n        <SidebarGroupContent>\n          <SidebarMenu>\n            <SidebarMenuItem>\n              <SidebarMenuButton isActive><Ticket /><span>Tickets</span></SidebarMenuButton>\n            </SidebarMenuItem>\n          </SidebarMenu>\n        </SidebarGroupContent>\n      </SidebarGroup>\n    </SidebarContent>\n  </Sidebar>\n  <SidebarInset>...</SidebarInset>\n</SidebarProvider>` },
    ],
  },
  {
    id: 'chart', title: 'Chart', description: 'Beautiful charts built with Recharts. Series colors come from the chart tokens, so they follow the theme.', deps: 'recharts', file: 'chart',
    usage: `import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

const config = { adults: { label: "Adults", color: "var(--chart-1)" } } satisfies ChartConfig

<ChartContainer config={config} className="h-[260px] w-full">
  <BarChart data={data}>...</BarChart>
</ChartContainer>`,
    examples: [
      {
        title: 'Bar',
        align: 'start',
        preview: (
          <ChartContainer config={visitsConfig} className="aspect-auto h-[260px] w-full">
            <BarChart data={visits}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="adults" fill="var(--color-adults)" radius={4} />
              <Bar dataKey="kids" fill="var(--color-kids)" radius={4} />
            </BarChart>
          </ChartContainer>
        ),
        code: `<ChartContainer config={config} className="aspect-auto h-[260px] w-full">\n  <BarChart data={data}>\n    <CartesianGrid vertical={false} />\n    <XAxis dataKey="month" tickLine={false} axisLine={false} />\n    <ChartTooltip content={<ChartTooltipContent />} />\n    <Bar dataKey="adults" fill="var(--color-adults)" radius={4} />\n    <Bar dataKey="kids" fill="var(--color-kids)" radius={4} />\n  </BarChart>\n</ChartContainer>`,
      },
      {
        title: 'Line',
        align: 'start',
        preview: (
          <ChartContainer config={visitsConfig} className="aspect-auto h-[260px] w-full">
            <LineChart data={visits}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line dataKey="adults" type="monotone" stroke="var(--color-adults)" strokeWidth={2} dot={false} />
              <Line dataKey="kids" type="monotone" stroke="var(--color-kids)" strokeWidth={2} dot={false} />
            </LineChart>
          </ChartContainer>
        ),
        code: `<LineChart data={data}>\n  <Line dataKey="adults" type="monotone" stroke="var(--color-adults)" strokeWidth={2} dot={false} />\n</LineChart>`,
      },
      {
        title: 'Donut',
        preview: (
          <ChartContainer config={mixConfig} className="mx-auto aspect-square h-[240px]">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="name" />} />
              <Pie data={mix} dataKey="value" nameKey="name" innerRadius={60} strokeWidth={4}>
                {mix.map((m) => <Cell key={m.name} fill={m.fill} />)}
              </Pie>
              <ChartLegend content={<ChartLegendContent nameKey="name" />} />
            </PieChart>
          </ChartContainer>
        ),
        code: `<PieChart>\n  <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} strokeWidth={4} />\n</PieChart>`,
      },
    ],
  },
]
