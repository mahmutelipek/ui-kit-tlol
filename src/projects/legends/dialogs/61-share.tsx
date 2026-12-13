import { Copy } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

export const group = 'Legends patterns'
export const title = 'Share link'

export default function Share() {
  const link = 'https://thelandoflegends.com/tickets/abc123'
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline">Share</Button></DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Share this ticket</DialogTitle>
          <DialogDescription>Anyone with the link can see it.</DialogDescription>
        </DialogHeader>
        <div className="flex gap-2">
          <Input readOnly value={link} aria-label="Link" />
          <Button size="icon" aria-label="Copy link" onClick={() => { navigator.clipboard?.writeText(link); toast.success('Link copied') }}><Copy /></Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
