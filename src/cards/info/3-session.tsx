import { Clock } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'

export const title = 'Session list item'

const sessions = [['10:00', '12 seats'], ['13:30', '4 seats'], ['16:00', 'Sold out']]

export default function SessionItems() {
  return (
    <div className="flex w-[346px] max-w-full flex-col gap-2">
      {sessions.map(([t, s]) => (
        <Card key={t} className="flex-row items-center justify-between p-4">
          <span className="flex items-center gap-2 font-medium"><Clock className="size-4 text-muted-foreground" /> {t}</span>
          <Badge variant={s === 'Sold out' ? 'outline' : 'secondary'}>{s}</Badge>
        </Card>
      ))}
    </div>
  )
}
