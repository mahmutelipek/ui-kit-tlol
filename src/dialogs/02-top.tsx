import { Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

export const group = 'Sizes and placement'
export const title = 'Top aligned (search)'

export default function TopDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline"><Search /> Search</Button></DialogTrigger>
      <DialogContent placement="top" size="lg" showCloseButton={false}>
        <DialogTitle className="sr-only">Search</DialogTitle>
        <DialogDescription className="sr-only">Search the park</DialogDescription>
        <Input autoFocus placeholder="Search attractions, tickets, hotels…" />
        <p className="text-sm text-muted-foreground">Type to see results.</p>
      </DialogContent>
    </Dialog>
  )
}
