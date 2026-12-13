import { Minus, Plus } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer'

export const group = 'Responsive and panels'
export const title = 'Bottom sheet with counter (mobile)'

export default function BottomSheet() {
  const [n, setN] = useState(2)
  return (
    <Drawer>
      <DrawerTrigger asChild><Button variant="outline">Guests</Button></DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Number of guests</DrawerTitle>
            <DrawerDescription>Children under 3 enter free.</DrawerDescription>
          </DrawerHeader>
          <div className="flex items-center justify-center gap-6 py-4">
            <Button variant="outline" size="icon" aria-label="Less" onClick={() => setN(Math.max(1, n - 1))}><Minus /></Button>
            <span className="w-12 text-center text-4xl font-semibold">{n}</span>
            <Button variant="outline" size="icon" aria-label="More" onClick={() => setN(n + 1)}><Plus /></Button>
          </div>
          <DrawerFooter><DrawerClose asChild><Button>Done</Button></DrawerClose></DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
