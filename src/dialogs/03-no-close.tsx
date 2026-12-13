import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

export const group = 'Sizes and placement'
export const title = 'Must answer (not dismissible)'

export default function MustAnswer() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline">Open</Button></DialogTrigger>
      <DialogContent size="sm" dismissible={false}>
        <DialogHeader>
          <DialogTitle>Choose a language</DialogTitle>
          <DialogDescription>Escape, the overlay and the close button are disabled. The user has to pick.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild><Button variant="outline">English</Button></DialogClose>
          <DialogClose asChild><Button>Türkçe</Button></DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
