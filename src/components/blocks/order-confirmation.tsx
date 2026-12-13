import * as React from "react"
import { CircleCheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type OrderConfirmationProps = Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  /** The order number, shown in its own box so it can be read out or copied. */
  reference?: string
  referenceLabel?: string
  /** Buttons go here, such as "View tickets" and "Back to home". */
  children?: React.ReactNode
}

/** What a person sees after paying. The icon and text are announced to screen readers when it appears. */
function OrderConfirmation({ className, title = "Thank you", description, reference, referenceLabel = "Order number", children, ...props }: OrderConfirmationProps) {
  return (
    <div data-slot="order-confirmation" role="status" className={cn("flex flex-col items-center gap-4 px-4 py-8 text-center", className)} {...props}>
      <span className="flex size-14 items-center justify-center rounded-full bg-(--feedback-success-subtle) text-(--feedback-success-text)"><CircleCheckIcon className="size-8" aria-hidden /></span>
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold">{title}</h2>
        {description && <p className="max-w-sm text-sm text-muted-foreground">{description}</p>}
      </div>
      {reference && (
        <div className="rounded-lg border bg-muted/50 px-4 py-2">
          <p className="text-xs text-muted-foreground">{referenceLabel}</p>
          <p className="font-mono text-base font-semibold tracking-wide select-all">{reference}</p>
        </div>
      )}
      {children && <div className="mt-2 flex w-full max-w-xs flex-col gap-2">{children}</div>}
    </div>
  )
}

export { OrderConfirmation, type OrderConfirmationProps }
