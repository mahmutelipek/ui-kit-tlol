import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'

export const group = 'Forms and input'
export const title = 'Form with validation and loading'

export default function FormDialog() {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const invalid = email.length > 0 && !/^\S+@\S+\.\S+$/.test(email)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    await new Promise((r) => setTimeout(r, 900))
    setBusy(false); setOpen(false); setEmail('')
    toast.success('Guest added')
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !busy && setOpen(o)}>
      <DialogTrigger asChild><Button>Add guest</Button></DialogTrigger>
      <DialogContent>
        <form onSubmit={submit} className="flex flex-col gap-4">
          <DialogHeader>
            <DialogTitle>Add a guest</DialogTitle>
            <DialogDescription>Their ticket will be sent to this address.</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field><FieldLabel htmlFor="g-name">Full name</FieldLabel><Input id="g-name" required /></Field>
            <Field data-invalid={invalid || undefined}>
              <FieldLabel htmlFor="g-email">Email</FieldLabel>
              <Input id="g-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={invalid} required />
              {invalid && <p className="text-sm text-destructive">Enter a valid email address.</p>}
            </Field>
          </FieldGroup>
          <DialogFooter>
            <Button type="button" variant="outline" disabled={busy} onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={busy || invalid}>{busy && <Spinner />}Add guest</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
