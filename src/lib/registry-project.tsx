import { useState } from 'react'
import { CalendarDays, Camera, Home, Instagram, MapPin, Ticket, User, Youtube } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { project } from '@/project'
import { BottomNav } from '@/components/project/bottom-nav'
import { Counter } from '@/components/project/counter'
import { Footer } from '@/components/project/footer'
import { NavigationBar } from '@/components/project/navigation-bar'
import { SelectionBar } from '@/components/project/selection-bar'
import { Stepper } from '@/components/project/stepper'
import type { Item } from '@/lib/registry'

const links = [
  { label: 'Tickets', href: '#/', current: true },
  { label: 'Attractions', href: '#/' },
  { label: 'Hotels', href: '#/' },
  { label: 'Events', href: '#/' },
]
const steps = [{ label: 'Tickets' }, { label: 'Details' }, { label: 'Payment' }, { label: 'Done' }]

function CounterDemo() {
  const [adults, setAdults] = useState(2)
  const [kids, setKids] = useState(1)
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <div className="flex items-center justify-between gap-4"><span className="text-sm font-medium">Adults</span><Counter value={adults} onValueChange={setAdults} min={1} max={10} /></div>
      <div className="flex items-center justify-between gap-4"><span className="text-sm font-medium">Children</span><Counter value={kids} onValueChange={setKids} max={10} /></div>
    </div>
  )
}

function BottomNavDemo() {
  const [tab, setTab] = useState('home')
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-lg border">
      <BottomNav
        value={tab}
        onValueChange={setTab}
        items={[
          { id: 'home', label: 'Home', icon: <Home /> },
          { id: 'tickets', label: 'Tickets', icon: <Ticket /> },
          { id: 'map', label: 'Map', icon: <MapPin /> },
          { id: 'profile', label: 'Profile', icon: <User /> },
        ]}
      />
    </div>
  )
}

function SelectionDemo() {
  const [n, setN] = useState(3)
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Counter value={n} onValueChange={setN} max={20} />
      <div className="overflow-hidden rounded-lg border">
        <SelectionBar summary={`${n} tickets, Saturday`} totalLabel="Total" total={`${n * 45} TRY`} action={<Button disabled={n === 0}>Continue</Button>} />
      </div>
    </div>
  )
}

const brand = <project.Logo height={24} />

export const projectItems: Item[] = [
  {
    id: 'counter',
    title: 'Counter',
    description: 'A number with a minus and a plus button, for ticket and guest quantities.',
    deps: '',
    file: '',
    usage: `import { Counter } from "@/components/project/counter"

<Counter defaultValue={2} min={1} max={10} />`,
    examples: [
      { title: 'Default', preview: <CounterDemo />, code: `const [adults, setAdults] = useState(2)

<Counter value={adults} onValueChange={setAdults} min={1} max={10} />` },
      {
        title: 'Sizes',
        preview: <div className="flex flex-col items-center gap-4"><Counter size="sm" defaultValue={1} /><Counter defaultValue={1} /></div>,
        code: `<Counter size="sm" defaultValue={1} />
<Counter defaultValue={1} />`,
      },
      {
        title: 'Limits and disabled',
        preview: <div className="flex flex-col items-center gap-4"><Counter defaultValue={0} /><Counter defaultValue={10} max={10} /><Counter defaultValue={2} disabled /></div>,
        code: `<Counter defaultValue={0} />            {/* minus is off at min */}
<Counter defaultValue={10} max={10} />  {/* plus is off at max */}
<Counter defaultValue={2} disabled />`,
      },
    ],
  },
  {
    id: 'stepper',
    title: 'Stepper',
    description: 'Shows where the person is in a flow such as checkout.',
    deps: '',
    file: '',
    usage: `import { Stepper } from "@/components/project/stepper"

<Stepper current={1} steps={[{ label: "Tickets" }, { label: "Details" }, { label: "Payment" }]} />`,
    examples: [
      { title: 'Default', align: 'start', preview: <div className="w-full max-w-xl"><Stepper current={1} steps={steps} aria-label="Checkout progress" /></div>, code: `<Stepper current={1} steps={[{ label: "Tickets" }, { label: "Details" }, { label: "Payment" }, { label: "Done" }]} />` },
      {
        title: 'With descriptions',
        align: 'start',
        preview: <div className="w-full max-w-xl"><Stepper current={2} aria-label="Booking progress" steps={[{ label: 'Dates', description: 'Pick a day' }, { label: 'Guests', description: 'Who is coming' }, { label: 'Pay', description: 'Card or wallet' }]} /></div>,
        code: `<Stepper current={2} steps={[{ label: "Dates", description: "Pick a day" }, ...]} />`,
      },
      {
        title: 'First and last step',
        align: 'start',
        preview: <div className="flex w-full max-w-xl flex-col gap-8"><Stepper current={0} steps={steps} aria-label="First step" /><Stepper current={3} steps={steps} aria-label="Last step" /></div>,
        code: `<Stepper current={0} steps={steps} />
<Stepper current={3} steps={steps} />`,
      },
    ],
  },
  {
    id: 'navigation-bar',
    title: 'Navigation Bar',
    description: 'The site header with logo, links and actions. The links fold into a menu when the bar is narrow.',
    deps: '',
    file: '',
    usage: `import { NavigationBar } from "@/components/project/navigation-bar"

<NavigationBar brand={<Logo />} links={[{ label: "Tickets", href: "/tickets", current: true }]} actions={<Button>Buy</Button>} />`,
    examples: [
      {
        title: 'Default',
        align: 'start',
        preview: <div className="w-full overflow-hidden rounded-lg border"><NavigationBar brand={brand} links={links} actions={<Button size="sm">Buy</Button>} /></div>,
        code: `<NavigationBar
  brand={<Logo />}
  links={[{ label: "Tickets", href: "/tickets", current: true }, { label: "Attractions", href: "/attractions" }]}
  actions={<Button size="sm">Buy</Button>}
/>`,
      },
      {
        title: 'Narrow (menu)',
        align: 'start',
        preview: <div className="w-full max-w-sm overflow-hidden rounded-lg border"><NavigationBar brand={brand} links={links} actions={<Button size="sm">Buy</Button>} /></div>,
        code: `{/* Same component in a narrow container: the links move into the menu button. */}
<div className="max-w-sm"><NavigationBar brand={<Logo />} links={links} /></div>`,
      },
    ],
  },
  {
    id: 'footer',
    title: 'Footer',
    description: 'The site footer with a brand block, link columns and a legal line.',
    deps: '',
    file: '',
    usage: `import { Footer } from "@/components/project/footer"

<Footer brand={<Logo />} columns={[{ title: "Visit", links: [{ label: "Tickets", href: "/tickets" }] }]} legal="2026 The Land of Legends" />`,
    examples: [
      {
        title: 'Default',
        align: 'start',
        preview: (
          <div className="w-full overflow-hidden rounded-lg border">
            <Footer
              brand={brand}
              description="Rides, hotels and shows in one place."
              social={<><Button variant="outline" size="icon-sm" aria-label="Instagram"><Instagram /></Button><Button variant="outline" size="icon-sm" aria-label="YouTube"><Youtube /></Button></>}
              columns={[
                { title: 'Visit', links: [{ label: 'Tickets', href: '#/' }, { label: 'Attractions', href: '#/' }, { label: 'Opening hours', href: '#/' }] },
                { title: 'Stay', links: [{ label: 'Hotels', href: '#/' }, { label: 'Restaurants', href: '#/' }] },
                { title: 'Help', links: [{ label: 'Contact', href: '#/' }, { label: 'FAQ', href: '#/' }, { label: 'Terms', href: '#/' }] },
              ]}
              legal="2026 The Land of Legends. All rights reserved."
            />
          </div>
        ),
        code: `<Footer
  brand={<Logo />}
  description="Rides, hotels and shows in one place."
  columns={[{ title: "Visit", links: [{ label: "Tickets", href: "/tickets" }] }]}
  legal="2026 The Land of Legends. All rights reserved."
/>`,
      },
      {
        title: 'Narrow',
        align: 'start',
        preview: (
          <div className="w-full max-w-sm overflow-hidden rounded-lg border">
            <Footer brand={brand} columns={[{ title: 'Visit', links: [{ label: 'Tickets', href: '#/' }, { label: 'Attractions', href: '#/' }] }, { title: 'Help', links: [{ label: 'Contact', href: '#/' }, { label: 'FAQ', href: '#/' }] }]} legal="2026 The Land of Legends. All rights reserved." />
          </div>
        ),
        code: `{/* Columns stack when the footer is narrow. */}`,
      },
    ],
  },
  {
    id: 'bottom-nav',
    title: 'Bottom Nav',
    description: 'The tab bar at the bottom of the mobile app. One tab is current.',
    deps: '',
    file: '',
    usage: `import { BottomNav } from "@/components/project/bottom-nav"

<BottomNav value="home" onValueChange={setTab} items={[{ id: "home", label: "Home", icon: <Home /> }]} />`,
    examples: [
      { title: 'Default', preview: <BottomNavDemo />, code: `const [tab, setTab] = useState("home")

<BottomNav
  value={tab}
  onValueChange={setTab}
  items={[
    { id: "home", label: "Home", icon: <Home /> },
    { id: "tickets", label: "Tickets", icon: <Ticket /> },
    { id: "map", label: "Map", icon: <MapPin /> },
    { id: "profile", label: "Profile", icon: <User /> },
  ]}
/>` },
      {
        title: 'Three tabs',
        preview: <div className="w-full max-w-sm overflow-hidden rounded-lg border"><BottomNav value="events" items={[{ id: 'home', label: 'Home', icon: <Home /> }, { id: 'events', label: 'Events', icon: <CalendarDays /> }, { id: 'photos', label: 'Photos', icon: <Camera /> }]} /></div>,
        code: `<BottomNav value="events" items={[...]} />`,
      },
    ],
  },
  {
    id: 'selection-bar',
    title: 'Selection Bar',
    description: 'A bar that shows what is selected, the total and the main action. Used in ticket and store flows.',
    deps: '',
    file: '',
    usage: `import { SelectionBar } from "@/components/project/selection-bar"

<SelectionBar summary="3 tickets, Saturday" totalLabel="Total" total="135 TRY" action={<Button>Continue</Button>} />`,
    examples: [
      { title: 'Default', preview: <SelectionDemo />, code: `<SelectionBar
  summary="3 tickets, Saturday"
  totalLabel="Total"
  total="135 TRY"
  action={<Button>Continue</Button>}
/>` },
    ],
  },
]
