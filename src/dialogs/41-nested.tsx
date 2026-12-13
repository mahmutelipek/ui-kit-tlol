import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

export const group = 'Flows'
export const title = 'Nested dialogs'

export default function Nested() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline">Open</Button></DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Change date</DialogTitle>
          <DialogDescription>Changing the date costs a small fee.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
          <Dialog>
            <DialogTrigger asChild><Button>Continue</Button></DialogTrigger>
            <DialogContent size="sm">
              <DialogHeader>
                <DialogTitle>Fee ₽ 300</DialogTitle>
                <DialogDescription>Do you want to pay the fee and change the date?</DialogDescription>
              </DialogHeader>
              <DialogFooter><DialogClose asChild><Button>Pay and change</Button></DialogClose></DialogFooter>
            </DialogContent>
          </Dialog>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
