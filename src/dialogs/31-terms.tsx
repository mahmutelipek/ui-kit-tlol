import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogBody, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'

export const group = 'Content'
export const title = 'Terms (accept to continue)'

export default function Terms() {
  const [ok, setOk] = useState(false)
  return (
    <Dialog onOpenChange={() => setOk(false)}>
      <DialogTrigger asChild><Button>Buy ticket</Button></DialogTrigger>
      <DialogContent size="md" className="max-h-[80dvh]">
        <DialogHeader>
          <DialogTitle>Terms of sale</DialogTitle>
          <DialogDescription>Read and accept before you pay.</DialogDescription>
        </DialogHeader>
        <DialogBody className="text-sm text-muted-foreground">
          {Array.from({ length: 6 }, (_, i) => <p key={i} className="mb-3">Tickets are personal, non transferable and valid only on the selected date. Refunds follow the refund policy published on the website.</p>)}
        </DialogBody>
        <div className="flex items-center gap-2">
          <Checkbox id="terms" checked={ok} onCheckedChange={(v) => setOk(v === true)} />
          <Label htmlFor="terms">I accept the terms of sale</Label>
        </div>
        <DialogFooter>
          <DialogClose asChild><Button variant="outline">Back</Button></DialogClose>
          <DialogClose asChild><Button disabled={!ok}>Continue</Button></DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
