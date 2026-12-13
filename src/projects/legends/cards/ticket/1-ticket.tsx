import { Minus, Plus } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export const title = 'Ticket'

export default function TicketCard() {
  const [n, setN] = useState(1)
  return (
    <Card className="w-[411px] max-w-full gap-0 py-0">
      <div className="flex flex-col gap-1 p-(--card-padding)">
        <p className="text-sm text-muted-foreground">Adult, all rides</p>
        <h3 className="text-lg font-semibold">One day ticket</h3>
      </div>
      <div className="border-t border-dashed" />
      <div className="flex items-center justify-between p-(--card-padding)">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon-sm" aria-label="Less" onClick={() => setN(Math.max(0, n - 1))}><Minus /></Button>
          <span className="w-6 text-center font-medium">{n}</span>
          <Button variant="outline" size="icon-sm" aria-label="More" onClick={() => setN(n + 1)}><Plus /></Button>
        </div>
        <span className="text-lg font-semibold">₽ {(n * 2400).toLocaleString('en')}</span>
      </div>
    </Card>
  )
}
