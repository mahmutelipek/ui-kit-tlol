import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Price } from "@/components/blocks/price"

type CheckoutBarProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Small line above the amount, such as "Subtotal". */
  label?: string
  amount: number
  compareAt?: number
  currency?: string
  locale?: string
  actionLabel: string
  onAction?: () => void
  disabled?: boolean
  loading?: boolean
  /** Pass the id of a form to make the button submit it. */
  form?: string
}

/** The bar at the bottom of a checkout step: what you pay, and the button to go on. Sticks to the bottom of its scroll area. */
function CheckoutBar({ className, label = "Subtotal", amount, compareAt, currency, locale, actionLabel, onAction, disabled, loading, form, ...props }: CheckoutBarProps) {
  return (
    <div data-slot="checkout-bar" className={cn("sticky bottom-0 z-10 flex items-center justify-between gap-4 border-t bg-background px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]", className)} {...props}>
      <div className="flex min-w-0 flex-col">
        <span className="text-xs text-muted-foreground">{label}</span>
        <Price amount={amount} compareAt={compareAt} currency={currency} locale={locale} size="lg" showDiscount={false} />
      </div>
      <Button type={form ? "submit" : "button"} form={form} onClick={onAction} disabled={disabled} loading={loading} size="lg" className="min-w-36">{actionLabel}</Button>
    </div>
  )
}

export { CheckoutBar, type CheckoutBarProps }
