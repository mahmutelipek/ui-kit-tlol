import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogIcon, DialogTitle } from '@/components/ui/dialog'

export const group = 'Status and confirmation'
export const title = 'Success, info, warning, error'

const tones = {
  success: ['Payment received', 'Your tickets are on their way to your email.'],
  info: ['New opening hours', 'The park opens at 10:00 on weekends.'],
  warning: ['Session about to expire', 'You will be signed out in 2 minutes.'],
  error: ['Payment failed', 'Your card was declined. Try another card.'],
} as const

export default function Tones() {
  const [tone, setTone] = useState<keyof typeof tones | null>(null)
  const t = tone ? tones[tone] : ['', '']
  return (
    <>
      <div className="flex flex-wrap justify-center gap-2">
        {(Object.keys(tones) as (keyof typeof tones)[]).map((k) => <Button key={k} variant="outline" className="capitalize" onClick={() => setTone(k)}>{k}</Button>)}
      </div>
      <Dialog open={tone !== null} onOpenChange={(o) => !o && setTone(null)}>
        <DialogContent size="sm">
          <DialogHeader className="items-center gap-3 text-center">
            {tone && <DialogIcon tone={tone} className="sm:mx-auto" />}
            <DialogTitle>{t[0]}</DialogTitle>
            <DialogDescription>{t[1]}</DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-center"><DialogClose asChild><Button>OK</Button></DialogClose></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
