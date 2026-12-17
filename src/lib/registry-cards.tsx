import { ClockIcon, ShieldCheckIcon, StarIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ContentCard } from '@/components/blocks/content-card'
import { InfoCard } from '@/components/blocks/info-card'
import { pic } from '@/lib/registry-blocks'
import type { Item } from '@/lib/registry'

export const CARD_IDS = ['content-card', 'info-card']

const a = pic('#6d5bd0', '#f6a5c0')
const b = pic('#2f80ed', '#9be7ff')
const c = pic('#f2994a', '#f2c94c')

function ContentCardDemo() {
  return (
    <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
      <ContentCard image={{ src: a }} badge={<Badge color="purple" appearance="solid">New</Badge>} eyebrow="Rides" title="Thrill Land" description="Fast rides for the brave." details={<span className="inline-flex items-center gap-1 text-muted-foreground"><StarIcon className="size-4" />4.8</span>} action={<Button variant="outline" size="sm">Discover</Button>} href="#thrill" />
      <ContentCard image={{ src: b }} eyebrow="Hotel" title="Seaside Resort" description="Rooms with a view of the water." details="from €120 / night" />
      <ContentCard image={{ src: c }} eyebrow="Dining" title="Fine Dine" description="Dinner under the lights." />
    </div>
  )
}

export const cardItems: Item[] = [
  {
    id: 'content-card', title: 'Content Card', file: 'content-card', deps: '',
    description: 'One card for places, events, offers and hotels, in three layouts: stacked, side and overlay. Use it instead of a new card for every section.',
    usage: `import { ContentCard } from "@/components/blocks/content-card"

<ContentCard
  layout="stacked"
  image={{ src: "/land.jpg", alt: "" }}
  eyebrow="Rides"
  title="Thrill Land"
  description="Fast rides for the brave."
  href="/lands/thrill"
/>`,
    examples: [
      { title: 'Stacked', align: 'start', preview: <ContentCardDemo />, code: `<ContentCard\n  image={{ src }} badge={<Badge color="purple" appearance="solid">New</Badge>}\n  eyebrow="Rides" title="Thrill Land" description="Fast rides for the brave."\n  details="4.8" action={<Button variant="outline" size="sm">Discover</Button>} href="/lands/thrill"\n/>` },
      { title: 'Side', align: 'start', preview: <div className="flex w-full max-w-lg flex-col gap-3"><ContentCard layout="side" image={{ src: b }} eyebrow="Hotel" title="Seaside Resort" description="Rooms with a view of the water." details="from €120 / night" /><ContentCard layout="side" image={{ src: c }} eyebrow="Dining" title="Fine Dine" description="Dinner under the lights." /></div>, code: '<ContentCard layout="side" image={{ src }} eyebrow="Hotel" title="Seaside Resort" details="from €120 / night" />' },
      { title: 'Overlay', align: 'start', preview: <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2"><ContentCard layout="overlay" image={{ src: a }} badge={<Badge color="purple" appearance="solid">Summer</Badge>} title="Summer campaign" description="Two days for the price of one." action={<Button size="sm">See offer</Button>} /><ContentCard layout="overlay" image={{ src: b }} eyebrow="Event" title="Night show" /></div>, code: '<ContentCard layout="overlay" image={{ src }} title="Summer campaign" action={<Button size="sm">See offer</Button>} />' },
    ],
  },
  {
    id: 'info-card', title: 'Info Card', file: 'info-card', deps: '',
    description: 'A short fact or a privilege: an icon, a title and a line of text. For tips, benefits and highlights.',
    usage: `import { InfoCard } from "@/components/blocks/info-card"

<InfoCard icon={<ClockIcon />} title="Open 10:00 - 18:00" description="Last entry at 17:00." />`,
    examples: [{ title: 'Default', align: 'start', preview: <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-2"><InfoCard icon={<ClockIcon />} title="Open 10:00 - 18:00" description="Last entry at 17:00." /><InfoCard icon={<ShieldCheckIcon />} title="Free cancel" description="Up to 24 hours before your visit." action={<Button variant="link" size="sm" className="h-auto p-0">Read the rules</Button>} /></div>, code: '<InfoCard icon={<ClockIcon />} title="Open 10:00 - 18:00" description="Last entry at 17:00." />' }],
  },
]
