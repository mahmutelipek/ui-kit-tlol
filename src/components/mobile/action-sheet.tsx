import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"

type ActionSheetAction = { id: string; label: string; icon?: React.ReactNode; destructive?: boolean; disabled?: boolean }

type ActionSheetProps = {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: React.ReactNode
  /** What the sheet is about. Shown above the actions, and read out for screen readers. */
  title: string
  description?: string
  actions: ActionSheetAction[]
  onAction: (id: string) => void
  cancelLabel?: string
  className?: string
}

/** A short list of choices from the bottom, with a separate cancel button. */
function ActionSheet({ open, onOpenChange, trigger, title, description, actions, onAction, cancelLabel = "Cancel", className }: ActionSheetProps) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      {trigger && <DrawerTrigger asChild>{trigger}</DrawerTrigger>}
      <DrawerContent data-slot="action-sheet" className={cn("gap-2 border-0 bg-transparent p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] [&>div:first-child]:hidden", className)}>
        <div className="overflow-hidden rounded-xl border bg-background">
          <div className="border-b px-4 py-3 text-center"><DrawerTitle className="text-sm font-medium text-muted-foreground">{title}</DrawerTitle>{description ? <DrawerDescription className="mt-1 text-xs">{description}</DrawerDescription> : <DrawerDescription className="sr-only">{title}</DrawerDescription>}</div>
          <ul className="m-0 flex list-none flex-col p-0">
            {actions.map((a) => (
              <li key={a.id} className="border-b last:border-b-0">
                <DrawerClose asChild>
                  <Button type="button" variant="ghost" disabled={a.disabled} onClick={() => onAction(a.id)} className={cn("h-12 w-full justify-center rounded-none text-base font-normal", a.destructive && "text-destructive hover:text-destructive")}>{a.icon}{a.label}</Button>
                </DrawerClose>
              </li>
            ))}
          </ul>
        </div>
        <DrawerClose asChild><Button type="button" variant="secondary" className="h-12 w-full rounded-xl bg-background text-base font-semibold hover:bg-background/90">{cancelLabel}</Button></DrawerClose>
      </DrawerContent>
    </Drawer>
  )
}

export { ActionSheet, type ActionSheetAction, type ActionSheetProps }
