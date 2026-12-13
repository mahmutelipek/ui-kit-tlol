import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'

export const group = 'Legends patterns'
export const title = 'Cookie preferences'

const rows = [['Necessary', 'Always on', true], ['Analytics', 'Helps us improve the site', false], ['Marketing', 'Personalised offers', false]] as const

export default function Cookies() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline">Cookie settings</Button></DialogTrigger>
      <DialogContent dismissible={false}>
        <DialogHeader>
          <DialogTitle>Cookie preferences</DialogTitle>
          <DialogDescription>Choose which cookies you accept.</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3">
          {rows.map(([name, text, fixed]) => (
            <div key={name} className="flex items-start gap-3">
              <Checkbox id={`c-${name}`} defaultChecked={fixed} disabled={fixed} className="mt-0.5" />
              <Label htmlFor={`c-${name}`} className="flex flex-col items-start gap-0.5"><span>{name}</span><span className="text-xs font-normal text-muted-foreground">{text}</span></Label>
            </div>
          ))}
        </div>
        <DialogFooter>
          <DialogClose asChild><Button variant="outline">Reject all</Button></DialogClose>
          <DialogClose asChild><Button>Save choices</Button></DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
