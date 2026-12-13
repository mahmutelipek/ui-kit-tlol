import { useState } from 'react'
import { Check } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'

export const group = 'Flows'
export const title = 'Multi step (wizard)'

const steps = ['Guests', 'Date', 'Pay']

export default function Steps() {
  const [open, setOpen] = useState(false)
  const [i, setI] = useState(0)
  const last = i === steps.length - 1
  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) setI(0) }}>
      <DialogTrigger asChild><Button>Book a visit</Button></DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Step {i + 1} of {steps.length}: {steps[i]}</DialogTitle>
          <DialogDescription>You can go back at any time.</DialogDescription>
        </DialogHeader>
        <Progress value={((i + 1) / steps.length) * 100} />
        <ol className="flex justify-between text-xs text-muted-foreground">
          {steps.map((s, k) => <li key={s} className={k <= i ? 'font-medium text-foreground' : ''}>{k < i ? <Check className="mr-1 inline size-3" /> : null}{s}</li>)}
        </ol>
        <div className="min-h-24">
          {i === 0 && <Input placeholder="Number of guests" type="number" min={1} defaultValue={2} aria-label="Guests" />}
          {i === 1 && <Input type="date" aria-label="Date" />}
          {i === 2 && <p className="text-sm text-muted-foreground">Total ₽ 4 800. You will be redirected to the payment page.</p>}
        </div>
        <DialogFooter>
          <Button variant="outline" disabled={i === 0} onClick={() => setI(i - 1)}>Back</Button>
          <Button onClick={() => (last ? (setOpen(false), setI(0), toast.success('Booked')) : setI(i + 1))}>{last ? 'Pay' : 'Next'}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
