import { Castle, Ticket, UtensilsCrossed, Hotel } from 'lucide-react'
import { Card } from '@/components/ui/card'

export const title = 'Category'

const items = [
  { label: 'Attractions', icon: Castle },
  { label: 'Tickets', icon: Ticket },
  { label: 'Food', icon: UtensilsCrossed },
  { label: 'Hotels', icon: Hotel },
]

export default function CategoryCards() {
  return (
    <div className="grid w-full max-w-md grid-cols-2 gap-3">
      {items.map(({ label, icon: Icon }) => (
        <Card key={label} className="items-center gap-2 py-5 text-center transition-colors hover:bg-muted">
          <Icon className="size-6 text-primary" />
          <span className="text-sm font-medium">{label}</span>
        </Card>
      ))}
    </div>
  )
}
