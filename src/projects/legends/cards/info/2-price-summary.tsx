import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

export const title = 'Price and summary'

const rows = [['One day ticket × 2', '₽ 4 800'], ['Parking', '₽ 400'], ['Service fee', '₽ 0']]

export default function PriceSummary() {
  return (
    <Card className="w-[379px] max-w-full gap-3 p-(--card-padding)">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between text-sm"><span className="text-muted-foreground">{k}</span><span>{v}</span></div>
      ))}
      <Separator />
      <div className="flex justify-between font-semibold"><span>Total</span><span>₽ 5 200</span></div>
    </Card>
  )
}
