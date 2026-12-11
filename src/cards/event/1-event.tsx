import { MapPin } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'

export const title = 'Event'

export default function EventCard() {
  return (
    <Card className="w-[480px] max-w-full flex-row items-center gap-4 p-(--card-padding)">
      <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <span className="text-xs uppercase">Dec</span>
        <span className="text-xl leading-none font-semibold">24</span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="truncate font-medium">Winter parade</h3>
        <p className="flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="size-3.5" /> Main square, 18:00</p>
      </div>
      <Badge variant="secondary">Few seats</Badge>
    </Card>
  )
}
