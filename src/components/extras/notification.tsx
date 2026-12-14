import * as React from "react"
import { CircleCheckIcon, InfoIcon, OctagonXIcon, TriangleAlertIcon, XIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type NotificationStatus = "info" | "success" | "warning" | "error"
type NotificationProps = Omit<React.ComponentProps<"div">, "title"> & {
  status?: NotificationStatus
  title: React.ReactNode
  description?: React.ReactNode
  /** Buttons or links under the text. */
  actions?: React.ReactNode
  /** With it the card shows a close button. */
  onDismiss?: () => void
  dismissLabel?: string
}

const icons = { info: InfoIcon, success: CircleCheckIcon, warning: TriangleAlertIcon, error: OctagonXIcon }
const tones: Record<NotificationStatus, string> = {
  info: "text-(--feedback-info-text)", success: "text-(--feedback-success-text)", warning: "text-(--feedback-warning-text)", error: "text-(--feedback-error-text)",
}

/** A status message with an icon, a title, a text and actions. Errors are announced at once, the rest politely. */
function Notification({ className, status = "info", title, description, actions, onDismiss, dismissLabel = "Dismiss", ...props }: NotificationProps) {
  const Icon = icons[status]
  return (
    <div data-slot="notification" data-status={status} role={status === "error" ? "alert" : "status"} className={cn("flex w-full gap-3 rounded-(--card-radius) border bg-card p-4 text-card-foreground shadow-xs", className)} {...props}>
      <Icon aria-hidden className={cn("mt-0.5 size-5 shrink-0", tones[status])} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="m-0 text-sm font-medium">{title}</p>
        {description && <p className="m-0 text-sm text-muted-foreground">{description}</p>}
        {actions && <div className="mt-2 flex flex-wrap gap-2">{actions}</div>}
      </div>
      {onDismiss && <Button type="button" variant="ghost" size="icon-sm" aria-label={dismissLabel} onClick={onDismiss} className="-mt-1 -mr-1 shrink-0"><XIcon /></Button>}
    </div>
  )
}

export { Notification, type NotificationProps, type NotificationStatus }
