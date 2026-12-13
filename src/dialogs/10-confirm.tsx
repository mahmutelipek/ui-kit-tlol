import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { ConfirmDialog } from '@/components/dialogs/confirm-dialog'

export const group = 'Status and confirmation'
export const title = 'Confirm, with loading'

export default function Confirm() {
  return (
    <ConfirmDialog
      trigger={<Button variant="outline">Cancel booking</Button>}
      tone="warning"
      title="Cancel this booking?"
      description="Your tickets will be released. You can book again at any time."
      confirmLabel="Yes, cancel"
      cancelLabel="Keep booking"
      onConfirm={async () => { await new Promise((r) => setTimeout(r, 1200)); toast.success('Booking cancelled') }}
    />
  )
}
