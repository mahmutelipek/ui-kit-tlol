import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

export const group = 'Forms and input'
export const title = 'Feedback with rating'

export default function Feedback() {
  const [open, setOpen] = useState(false)
  const [rating, setRating] = useState('')
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button variant="outline">Rate your visit</Button></DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>How was your visit?</DialogTitle>
          <DialogDescription>Your answer helps us improve the park.</DialogDescription>
        </DialogHeader>
        <ToggleGroup type="single" variant="outline" value={rating} onValueChange={setRating} className="w-full">
          {['1', '2', '3', '4', '5'].map((n) => <ToggleGroupItem key={n} value={n} className="flex-1" aria-label={`${n} stars`}>{n}</ToggleGroupItem>)}
        </ToggleGroup>
        <Textarea placeholder="Tell us more (optional)" />
        <DialogFooter>
          <Button disabled={!rating} onClick={() => { setOpen(false); toast.success('Thank you!') }}>Send</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
