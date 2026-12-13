import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogIcon, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

export const group = 'Legends patterns'
export const title = 'Order success'

export default function Success() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline">Show success</Button></DialogTrigger>
      <DialogContent size="sm" showCloseButton={false}>
        <DialogHeader className="items-center gap-3 text-center">
          <DialogIcon tone="success" className="sm:mx-auto" />
          <DialogTitle>Ticket added!</DialogTitle>
          <DialogDescription>Order number <b className="text-foreground">473LGND864367</b>. Your tickets are in your email.</DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex-col sm:flex-col">
          <DialogClose asChild><Button className="w-full">View my tickets</Button></DialogClose>
          <DialogClose asChild><Button variant="ghost" className="w-full">Back to home</Button></DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
