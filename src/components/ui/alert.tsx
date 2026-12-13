import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

/*
 * Alert states. Every state reads the same five Theme tokens, so a theme change re-skins all of them:
 *   background  --feedback-<state>-subtle
 *   border      --feedback-<state>-border
 *   text, icon  --feedback-<state>-text
 * `destructive` is kept as an alias of `error` so existing shadcn code keeps working.
 */
const alertVariants = cva(
  "relative grid w-full grid-cols-[0_1fr] items-start gap-y-0.5 rounded-(--card-radius) border px-4 py-3 text-sm has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] has-[>svg]:gap-x-3 [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current",
  {
    variants: {
      variant: {
        default: "bg-card text-card-foreground",
        info: "border-(--feedback-info-border) bg-(--feedback-info-subtle) text-(--feedback-info-text) *:data-[slot=alert-description]:text-(--feedback-info-text)",
        success:
          "border-(--feedback-success-border) bg-(--feedback-success-subtle) text-(--feedback-success-text) *:data-[slot=alert-description]:text-(--feedback-success-text)",
        warning:
          "border-(--feedback-warning-border) bg-(--feedback-warning-subtle) text-(--feedback-warning-text) *:data-[slot=alert-description]:text-(--feedback-warning-text)",
        error:
          "border-(--feedback-error-border) bg-(--feedback-error-subtle) text-(--feedback-error-text) *:data-[slot=alert-description]:text-(--feedback-error-text)",
        destructive:
          "border-(--feedback-error-border) bg-(--feedback-error-subtle) text-(--feedback-error-text) *:data-[slot=alert-description]:text-(--feedback-error-text)",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

type AlertProps = React.ComponentProps<"div"> &
  VariantProps<typeof alertVariants> & {
    /** shows a close button and calls this when it is pressed */
    onDismiss?: () => void
    dismissLabel?: string
  }

function Alert({ className, variant, onDismiss, dismissLabel = "Dismiss", children, ...props }: AlertProps) {
  // errors and warnings interrupt a screen reader, the rest are announced politely
  const urgent = variant === "error" || variant === "destructive" || variant === "warning"
  return (
    <div
      data-slot="alert"
      data-variant={variant ?? "default"}
      role={urgent ? "alert" : "status"}
      className={cn(alertVariants({ variant }), onDismiss && "pr-10", className)}
      {...props}
    >
      {children}
      {onDismiss && (
        <button
          type="button"
          aria-label={dismissLabel}
          onClick={onDismiss}
          className="absolute top-2.5 right-2.5 inline-flex size-6 items-center justify-center rounded-md opacity-70 transition-opacity outline-none hover:opacity-100 focus-visible:ring-[3px] focus-visible:ring-(--focus-ring)"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 grid justify-items-start gap-1 text-sm text-muted-foreground [&_p]:leading-relaxed",
        className
      )}
      {...props}
    />
  )
}

/*
 * Row of actions under the description. Actions on a tinted surface stay quiet:
 * use `Button variant="ghost"` or `variant="link"`. Both take the color of the state, so no solid button is needed.
 */
function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-action"
      className={cn(
        "col-start-2 mt-1 -ml-2 flex flex-wrap items-center gap-1",
        "[&_[data-slot=button]]:h-7! [&_[data-slot=button]]:px-2! [&_[data-slot=button]]:text-(length:--control-font-size-sm)! [&_[data-slot=button]]:font-semibold [&_[data-slot=button]]:text-current!",
        "[&_[data-slot=button]:hover]:bg-[color-mix(in_oklab,currentColor_14%,transparent)]! [&_[data-slot=button][class*=underline]:hover]:bg-transparent!",
        className
      )}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction, alertVariants }
