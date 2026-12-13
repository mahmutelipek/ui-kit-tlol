import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

export const group = 'Content'
export const title = 'Choose one (options list)'

const options = [['standard', 'Standard', 'Entry only', '₽ 2 400'], ['plus', 'Plus', 'Entry and 3 fast passes', '₽ 3 600'], ['vip', 'VIP', 'Entry, unlimited fast pass, lunch', '₽ 7 900']]

export default function Choose() {
  const [v, setV] = useState('plus')
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline">Choose ticket type</Button></DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Ticket type</DialogTitle>
          <DialogDescription>You can change it later in My orders.</DialogDescription>
        </DialogHeader>
        <RadioGroup value={v} onValueChange={setV} className="gap-2">
          {options.map(([id, name, text, price]) => (
            <Label key={id} htmlFor={`o-${id}`} className="flex cursor-pointer items-center gap-3 rounded-lg border p-3 has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-muted">
              <RadioGroupItem id={`o-${id}`} value={id} />
              <span className="flex flex-1 flex-col gap-0.5"><span className="font-medium">{name}</span><span className="text-xs font-normal text-muted-foreground">{text}</span></span>
              <span className="font-semibold">{price}</span>
            </Label>
          ))}
        </RadioGroup>
        <DialogFooter><DialogClose asChild><Button>Select</Button></DialogClose></DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
