import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ResponsiveDialog } from '@/components/dialogs/responsive-dialog'

export const group = 'Responsive and panels'
export const title = 'Dialog on desktop, bottom drawer on phone'

export default function Responsive() {
  return (
    <ResponsiveDialog trigger={<Button>Add promo code</Button>} title="Promo code" description="Resize the window below 768px to see the drawer.">
      <Input placeholder="Code" aria-label="Promo code" />
      <Button>Apply</Button>
    </ResponsiveDialog>
  )
}
