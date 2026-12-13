import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'

export const group = 'Content'
export const title = 'Settings with switches'

const rows = [['Order updates', 'Ticket and payment status', true], ['Offers', 'Seasonal campaigns and discounts', false], ['Reminders', 'One day before your visit', true]] as const

export default function Settings() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline">Notifications</Button></DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Notifications</DialogTitle>
          <DialogDescription>Choose what we send you.</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col divide-y">
          {rows.map(([name, text, on]) => (
            <div key={name} className="flex items-center justify-between gap-4 py-3">
              <Label htmlFor={`n-${name}`} className="flex flex-col items-start gap-0.5"><span>{name}</span><span className="text-xs font-normal text-muted-foreground">{text}</span></Label>
              <Switch id={`n-${name}`} defaultChecked={on} />
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
