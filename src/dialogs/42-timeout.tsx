import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogIcon, DialogTitle } from '@/components/ui/dialog'

export const group = 'Flows'
export const title = 'Countdown (session timeout)'

export default function Timeout() {
  const [open, setOpen] = useState(false)
  const [left, setLeft] = useState(10)
  useEffect(() => {
    if (!open) return
    setLeft(10)
    const t = setInterval(() => setLeft((n) => (n <= 1 ? (setOpen(false), 10) : n - 1)), 1000)
    return () => clearInterval(t)
  }, [open])
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Simulate timeout</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent size="sm" dismissible={false}>
          <DialogHeader className="items-center gap-3 text-center">
            <DialogIcon tone="warning" className="sm:mx-auto" />
            <DialogTitle>Are you still there?</DialogTitle>
            <DialogDescription>You will be signed out in {left} seconds.</DialogDescription>
          </DialogHeader>
          <DialogFooter><Button onClick={() => setOpen(false)}>Stay signed in</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
