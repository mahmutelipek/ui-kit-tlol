import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

export const group = 'Content'
export const title = 'Media header (attraction detail)'

export default function Media() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline">Open attraction</Button></DialogTrigger>
      <DialogContent size="md" className="gap-0 overflow-hidden p-0">
        <div className="aspect-video bg-gradient-to-br from-primary to-secondary" />
        <div className="flex flex-col gap-4 p-(--dialog-padding)">
          <DialogHeader>
            <Badge className="w-fit">Thrill</Badge>
            <DialogTitle>Cosmic coaster</DialogTitle>
            <DialogDescription>Minimum height 120 cm. Not suitable for guests with back or heart conditions.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Close</Button></DialogClose>
            <Button>Add to my day</Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  )
}
