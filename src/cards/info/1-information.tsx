import { Info } from 'lucide-react'
import { Card } from '@/components/ui/card'

export const title = 'Information'

export default function InformationCard() {
  return (
    <Card className="w-[370px] max-w-full gap-2 bg-muted p-(--card-padding) shadow-none">
      <div className="flex items-center gap-2 font-medium"><Info className="size-4" /> Before you go</div>
      <p className="text-sm text-muted-foreground">Tickets are valid for one day. Children under 3 enter free.</p>
    </Card>
  )
}
