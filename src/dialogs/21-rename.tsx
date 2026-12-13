import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

export const group = 'Forms and input'
export const title = 'Single input (rename)'

export default function Rename() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline">Rename</Button></DialogTrigger>
      <DialogContent size="xs">
        <DialogHeader><DialogTitle>Rename guest</DialogTitle></DialogHeader>
        <Input defaultValue="Ayşe Yılmaz" aria-label="Name" onFocus={(e) => e.currentTarget.select()} />
        <DialogFooter>
          <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
          <DialogClose asChild><Button>Save</Button></DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
