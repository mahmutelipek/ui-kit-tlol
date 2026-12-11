import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export const title = 'Product wide'

export default function ProductWideCard() {
  return (
    <Card className="w-[480px] max-w-full flex-row items-center gap-4 p-(--card-padding)">
      <div className="size-24 shrink-0 rounded-lg bg-muted" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="truncate font-medium">Souvenir mug</h3>
        <p className="text-sm text-muted-foreground">Ceramic, 350 ml</p>
        <span className="font-semibold">₽ 790</span>
      </div>
      <Button variant="outline" size="sm">Add</Button>
    </Card>
  )
}
