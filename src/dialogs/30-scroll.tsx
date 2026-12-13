import { Button } from '@/components/ui/button'
import { Dialog, DialogBody, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

export const group = 'Content'
export const title = 'Long content, sticky header and footer'

export default function Scroll() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline">Park rules</Button></DialogTrigger>
      <DialogContent size="lg" className="max-h-[80dvh]">
        <DialogHeader>
          <DialogTitle>Park rules</DialogTitle>
          <DialogDescription>Only the middle part scrolls.</DialogDescription>
        </DialogHeader>
        <DialogBody className="flex flex-col gap-3 text-sm text-muted-foreground">
          {Array.from({ length: 14 }, (_, i) => (
            <p key={i}><b className="text-foreground">{i + 1}.</b> Guests must follow the instructions of the staff at every ride and keep to the height and age limits shown at the entrance.</p>
          ))}
        </DialogBody>
        <DialogFooter><DialogClose asChild><Button>I understand</Button></DialogClose></DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
