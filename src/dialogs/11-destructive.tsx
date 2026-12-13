import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { ConfirmDialog } from '@/components/dialogs/confirm-dialog'

export const group = 'Status and confirmation'
export const title = 'Destructive, type to confirm'

export default function Destructive() {
  return (
    <ConfirmDialog
      trigger={<Button variant="destructive">Delete account</Button>}
      tone="destructive"
      title="Delete your account"
      description="This removes your tickets, orders and saved guests. It cannot be undone."
      requireText="DELETE"
      confirmLabel="Delete account"
      onConfirm={() => { toast.error('Account deleted') }}
    />
  )
}
