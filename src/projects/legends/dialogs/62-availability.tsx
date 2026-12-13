import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

export const group = 'Legends patterns'
export const title = 'Check availability (calendar)'

export default function Availability() {
  const [d, setD] = useState<Date | undefined>(new Date())
  return (
    <Dialog>
      <DialogTrigger asChild><Button>Check availability</Button></DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Pick a date</DialogTitle>
          <DialogDescription>Past days are not available.</DialogDescription>
        </DialogHeader>
        <div className="flex justify-center"><Calendar mode="single" selected={d} onSelect={setD} disabled={{ before: new Date() }} /></div>
        <DialogFooter><DialogClose asChild><Button disabled={!d}>Continue</Button></DialogClose></DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
