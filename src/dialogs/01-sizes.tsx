import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'

export const group = 'Sizes and placement'
export const title = 'Sizes'

const sizes = ['xs', 'sm', 'md', 'lg', 'xl', 'full'] as const

export default function Sizes() {
  const [size, setSize] = useState<(typeof sizes)[number] | null>(null)
  return (
    <>
      <div className="flex flex-wrap justify-center gap-2">
        {sizes.map((s) => <Button key={s} variant="outline" onClick={() => setSize(s)}>{s}</Button>)}
      </div>
      <Dialog open={size !== null} onOpenChange={(o) => !o && setSize(null)}>
        <DialogContent size={size ?? 'md'}>
          <DialogHeader>
            <DialogTitle>Size: {size}</DialogTitle>
            <DialogDescription>xs 320, sm 384, md token width, lg 672, xl 896, full fills the screen.</DialogDescription>
          </DialogHeader>
          <DialogFooter><Button onClick={() => setSize(null)}>Close</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
