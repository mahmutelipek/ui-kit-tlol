import * as React from "react"
import { XIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type AnnouncementProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** The news itself. */
  children: React.ReactNode
  /** A link or button after the text. */
  action?: React.ReactNode
  /** Words of the close button for screen readers. */
  dismissLabel?: string
  /** Called after the banner closes itself. Without it the banner has no close button. */
  onDismiss?: () => void
  /** Name of the region, such as "Product news". */
  label?: string
}

/** A thin banner with product news. A person can close it. */
function Announcement({ className, children, action, dismissLabel = "Dismiss", onDismiss, label, ...props }: AnnouncementProps) {
  const [open, setOpen] = React.useState(true)
  if (!open) return null
  return (
    <div data-slot="announcement" role="region" aria-label={label} className={cn("flex items-center gap-3 border-b bg-secondary px-4 py-2 text-sm text-secondary-foreground", className)} {...props}>
      <div className="flex min-w-0 flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">{children}{action}</div>
      {onDismiss && (
        <Button type="button" variant="ghost" size="icon-sm" aria-label={dismissLabel} onClick={() => { setOpen(false); onDismiss() }}><XIcon /></Button>
      )}
    </div>
  )
}

export { Announcement, type AnnouncementProps }
