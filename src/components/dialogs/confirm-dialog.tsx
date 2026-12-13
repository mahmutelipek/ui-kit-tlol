import { useState, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogIcon, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'

type Props = {
  trigger: ReactNode
  title: string
  description?: ReactNode
  /** colour and icon of the dialog; "destructive" also makes the confirm button red */
  tone?: 'info' | 'success' | 'warning' | 'error' | 'destructive'
  confirmLabel?: string
  cancelLabel?: string
  /** user must type this text before the confirm button turns on */
  requireText?: string
  /** may be async: the dialog stays open and shows a spinner until it finishes */
  onConfirm?: () => void | Promise<void>
  children?: ReactNode
}

export function ConfirmDialog({ trigger, title, description, tone = 'info', confirmLabel = 'Confirm', cancelLabel = 'Cancel', requireText, onConfirm, children }: Props) {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [typed, setTyped] = useState('')
  const ready = !requireText || typed === requireText

  async function confirm() {
    setBusy(true)
    try { await onConfirm?.(); setOpen(false); setTyped('') } finally { setBusy(false) }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !busy && setOpen(o)}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent size="sm" dismissible={!busy}>
        <DialogHeader className="items-center gap-3 text-center sm:items-start sm:text-left">
          <DialogIcon tone={tone === 'destructive' ? 'error' : tone} />
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        {children}
        {requireText && (
          <div className="flex flex-col gap-2 text-sm">
            <label htmlFor="confirm-text">Type <b>{requireText}</b> to continue</label>
            <Input id="confirm-text" value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" />
          </div>
        )}
        <DialogFooter>
          <Button variant="outline" disabled={busy} onClick={() => setOpen(false)}>{cancelLabel}</Button>
          <Button variant={tone === 'destructive' || tone === 'error' ? 'destructive' : 'default'} disabled={!ready || busy} onClick={confirm}>
            {busy && <Spinner />}{confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
