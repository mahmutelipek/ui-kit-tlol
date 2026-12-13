import { Minus, Plus } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

export const group = 'Legends patterns'
export const title = 'Add tickets (counter and total)'

const types = [['Adult', 2400], ['Child 3 to 12', 1600], ['Child under 3', 0]] as const

export default function AddTickets() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState<number[]>([2, 0, 0])
  const total = types.reduce((s, [, p], i) => s + p * q[i], 0)
  const set = (i: number, d: number) => setQ(q.map((v, k) => (k === i ? Math.max(0, v + d) : v)))
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button>Add tickets</Button></DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>One day ticket</DialogTitle>
          <DialogDescription>All rides included.</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col divide-y">
          {types.map(([name, price], i) => (
            <div key={name} className="flex items-center justify-between py-3">
              <div><p className="font-medium">{name}</p><p className="text-sm text-muted-foreground">{price ? `₽ ${price}` : 'Free'}</p></div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon-sm" aria-label={`Less ${name}`} onClick={() => set(i, -1)}><Minus /></Button>
                <span className="w-6 text-center">{q[i]}</span>
                <Button variant="outline" size="icon-sm" aria-label={`More ${name}`} onClick={() => set(i, 1)}><Plus /></Button>
              </div>
            </div>
          ))}
        </div>
        <DialogFooter className="items-center sm:justify-between">
          <span className="text-lg font-semibold">₽ {total.toLocaleString('en')}</span>
          <Button disabled={total === 0 && q.every((v) => v === 0)} onClick={() => { setOpen(false); toast.success('Added to cart') }}>Add to cart</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
