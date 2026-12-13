import * as React from "react"
import { cn } from "@/lib/utils"
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"

type BottomSheetProps = {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** The element that opens the sheet, usually a Button. */
  trigger?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  /** Heights the sheet can rest at, as fractions of the screen (0.4) or pixels ("320px"). With more than one the sheet can be dragged between them. */
  snapPoints?: (number | string)[]
  /** A footer pinned under the scrolling content, such as the main button. */
  footer?: React.ReactNode
  className?: string
  children?: React.ReactNode
}

/** A panel that slides up from the bottom, can be dragged down to close and keeps its footer in view while the content scrolls. */
function BottomSheet({ open, defaultOpen, onOpenChange, trigger, title, description, snapPoints, footer, className, children }: BottomSheetProps) {
  const [snap, setSnap] = React.useState<number | string | null>(snapPoints?.[0] ?? null)
  return (
    <Drawer open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange} {...(snapPoints ? { snapPoints, activeSnapPoint: snap, setActiveSnapPoint: setSnap } : {})}>
      {trigger && <DrawerTrigger asChild>{trigger}</DrawerTrigger>}
      <DrawerContent data-slot="bottom-sheet" className={cn("max-h-[92%]", className)}>
        <DrawerHeader><DrawerTitle>{title}</DrawerTitle>{description ? <DrawerDescription>{description}</DrawerDescription> : <DrawerDescription className="sr-only">{title}</DrawerDescription>}</DrawerHeader>
        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">{children}</div>
        {footer && <div className="border-t bg-background p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">{footer}</div>}
      </DrawerContent>
    </Drawer>
  )
}

export { BottomSheet, type BottomSheetProps }
