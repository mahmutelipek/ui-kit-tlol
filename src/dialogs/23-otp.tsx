import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'

export const group = 'Forms and input'
export const title = 'Verification code'

export default function Otp() {
  const [open, setOpen] = useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button variant="outline">Verify phone</Button></DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader className="items-center text-center">
          <DialogTitle>Enter the code</DialogTitle>
          <DialogDescription>We sent a 6 digit code to +90 5•• ••• 12 34.</DialogDescription>
        </DialogHeader>
        <div className="flex justify-center">
          <InputOTP maxLength={6} onComplete={() => { setOpen(false); toast.success('Phone verified') }}>
            <InputOTPGroup>{[0, 1, 2, 3, 4, 5].map((i) => <InputOTPSlot key={i} index={i} />)}</InputOTPGroup>
          </InputOTP>
        </div>
        <Button variant="link" className="self-center">Send a new code</Button>
      </DialogContent>
    </Dialog>
  )
}
