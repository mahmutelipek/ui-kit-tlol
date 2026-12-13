import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'

export const group = 'Responsive and panels'
export const title = 'Side panels (sheet)'

export default function Sheets() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {(['left', 'right', 'top', 'bottom'] as const).map((side) => (
        <Sheet key={side}>
          <SheetTrigger asChild><Button variant="outline" className="capitalize">{side}</Button></SheetTrigger>
          <SheetContent side={side}>
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription>A panel that slides in from the {side}.</SheetDescription>
            </SheetHeader>
            <SheetFooter><SheetClose asChild><Button>Apply</Button></SheetClose></SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  )
}
