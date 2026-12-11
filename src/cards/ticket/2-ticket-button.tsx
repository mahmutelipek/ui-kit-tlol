import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export const title = 'Ticket button bar'

export default function TicketButtonBar() {
  return (
    <Card className="w-[370px] max-w-full flex-row items-center justify-between p-(--card-padding)">
      <div>
        <p className="text-sm text-muted-foreground">2 tickets</p>
        <p className="text-lg font-semibold">₽ 4 800</p>
      </div>
      <Button size="lg">Continue</Button>
    </Card>
  )
}
