import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Stepper, type Step } from "@/components/project/stepper"
import { CheckoutBar } from "@/components/blocks/checkout-bar"
import { OrderSummary } from "@/components/blocks/order-summary"

type CheckoutPageProps = Omit<React.ComponentProps<"div">, "title"> & {
  steps: Step[]
  /** Zero-based index of the step that is open. */
  current: number
  /** The form of the open step. Give it `id={formId}` so the bar can submit it. */
  children: React.ReactNode
  formId?: string
  summary: Omit<React.ComponentProps<typeof OrderSummary>, "footer">
  /** The bar's button, such as "Continue" or "Pay". */
  actionLabel: string
  loading?: boolean
  disabled?: boolean
  /** Called when the bar is pressed and there is no form to submit. */
  onAction?: () => void
  /** Shows a back button in the bar, wired to this handler. */
  onBack?: () => void
  backLabel?: string
  totalLabel?: string
  /** Replaces the stepper's accessible name. */
  stepsLabel?: string
}

/** Checkout: the steps and the form of the open step, with the summary beside it. Under a narrow width the summary moves below and a bar with the total stays at the bottom. */
function CheckoutPage({ className, steps, current, children, formId, summary, actionLabel, loading, disabled, onAction, onBack, backLabel = "Back", totalLabel = "Total", stepsLabel, ...props }: CheckoutPageProps) {
  const lines = summary.lines
  const total = lines.reduce((s, l) => s + l.amount, 0) - (summary.discounts ?? []).reduce((s, d) => s + d.amount, 0)
  return (
    <div data-slot="checkout-page" className={cn("@container flex w-full flex-col gap-6 p-4 @md:p-6", className)} {...props}>
      <Stepper steps={steps} current={current} aria-label={stepsLabel} />
      <div className="grid items-start gap-6 @2xl:grid-cols-[1fr_20rem]">
        <div className="flex min-w-0 flex-col gap-6">
          {children}
          <CheckoutBar className="@2xl:hidden" label={totalLabel} amount={total} currency={summary.currency} locale={summary.locale} actionLabel={actionLabel} form={formId} onAction={onAction} loading={loading} disabled={disabled} />
          {onBack && <button type="button" onClick={onBack} className="w-fit rounded-sm text-sm underline underline-offset-4 outline-none focus-visible:ring-[3px] focus-visible:ring-(--focus-ring)">{backLabel}</button>}
        </div>
        <div className="flex flex-col gap-4 @2xl:sticky @2xl:top-4">
          <OrderSummary
            {...summary}
            footer={
              <Button type={formId ? "submit" : "button"} form={formId} onClick={onAction} disabled={disabled} loading={loading} size="lg" className="hidden w-full @2xl:inline-flex">{actionLabel}</Button>
            }
          />
        </div>
      </div>
    </div>
  )
}

export { CheckoutPage }
