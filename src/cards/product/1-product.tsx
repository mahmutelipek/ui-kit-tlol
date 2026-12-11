import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'

export const title = 'Product'

export default function ProductCard() {
  return (
    <Card className="w-[302px] max-w-full overflow-hidden pt-0">
      <div className="relative aspect-square bg-muted">
        <Badge className="absolute top-3 left-3">New</Badge>
      </div>
      <CardContent className="flex flex-col gap-1">
        <h3 className="font-medium">Plush mascot</h3>
        <p className="text-sm text-muted-foreground">Soft toy, 30 cm</p>
      </CardContent>
      <CardFooter className="justify-between">
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-semibold">₽ 1 290</span>
          <span className="text-sm text-muted-foreground line-through">₽ 1 590</span>
        </div>
        <Button size="sm">Add</Button>
      </CardFooter>
    </Card>
  )
}
