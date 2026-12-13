import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

export const title = 'Base card'

export default function BaseCard() {
  return (
    <Card className="w-[344px] max-w-full overflow-hidden pt-0">
      <div className="aspect-[4/3] bg-muted" />
      <CardHeader>
        <CardTitle>Family day pass</CardTitle>
        <CardDescription>Entry for 2 adults and 2 children, valid all day.</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">Rides, shows and parade included.</CardContent>
      <CardFooter className="justify-between">
        <span className="text-lg font-semibold">₽ 4 900</span>
        <Button>Buy</Button>
      </CardFooter>
    </Card>
  )
}
