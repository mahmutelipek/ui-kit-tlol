import { ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'

export const title = 'Highlight card'

export default function HighlightCard() {
  return (
    <Card className="w-[440px] max-w-full border-0 bg-primary text-primary-foreground">
      <CardHeader>
        <Badge variant="secondary" className="w-fit">Limited</Badge>
        <CardTitle className="text-2xl">Night at the park</CardTitle>
        <CardDescription className="text-primary-foreground/80">Extended hours, fireworks and a live show.</CardDescription>
      </CardHeader>
      <CardContent />
      <CardFooter>
        <Button variant="secondary">Learn more <ArrowRight /></Button>
      </CardFooter>
    </Card>
  )
}
