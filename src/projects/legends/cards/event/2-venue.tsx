import { Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'

export const title = 'Venue (hotel, restaurant, room)'

export default function VenueCard() {
  return (
    <Card className="w-[411px] max-w-full overflow-hidden pt-0">
      <div className="aspect-[16/9] bg-muted" />
      <CardContent className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <h3 className="font-medium">Legends Hotel</h3>
          <span className="flex items-center gap-1 text-sm"><Star className="size-4 fill-current" /> 4.8</span>
        </div>
        <p className="text-sm text-muted-foreground">Family room, breakfast included</p>
      </CardContent>
      <CardFooter className="justify-between">
        <span><span className="text-lg font-semibold">₽ 8 400</span> <span className="text-sm text-muted-foreground">/ night</span></span>
        <Button>Book</Button>
      </CardFooter>
    </Card>
  )
}
