import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { OrderConfirmation } from "@/components/blocks/order-confirmation"
import { money } from "@/components/blocks/price"
import { Separator } from "@/components/ui/separator"

type OrderSuccessPageProps = Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  reference?: string
  referenceLabel?: string
  /** What was bought. */
  lines: { id: string; label: React.ReactNode; detail?: React.ReactNode; amount: number }[]
  /** Facts such as email, date or payment method. */
  details?: { label: string; value: React.ReactNode }[]
  currency?: string
  locale?: string
  totalLabel?: string
  /** Buttons: "View tickets", "Back to home". */
  children?: React.ReactNode
}

/** The page after payment: a confirmation, the order number and a receipt. */
function OrderSuccessPage({ className, title, description, reference, referenceLabel, lines, details = [], currency = "EUR", locale, totalLabel = "Total paid", children, ...props }: OrderSuccessPageProps) {
  const total = lines.reduce((s, l) => s + l.amount, 0)
  return (
    <div data-slot="order-success-page" className={cn("@container flex min-h-full w-full flex-col items-center gap-6 p-4 @md:p-8", className)} {...props}>
      <OrderConfirmation title={title} description={description} reference={reference} referenceLabel={referenceLabel}>{children}</OrderConfirmation>
      <Card className="w-full max-w-md">
        <CardContent className="flex flex-col gap-4 text-sm">
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {lines.map((l) => (
              <li key={l.id} className="flex justify-between gap-4">
                <span className="min-w-0"><span className="block">{l.label}</span>{l.detail && <span className="block text-xs text-muted-foreground">{l.detail}</span>}</span>
                <span className="tabular-nums">{money(l.amount, currency, locale)}</span>
              </li>
            ))}
          </ul>
          <Separator />
          <div className="flex justify-between text-base font-semibold"><span>{totalLabel}</span><span className="tabular-nums">{money(total, currency, locale)}</span></div>
          {details.length > 0 && (
            <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 border-t pt-4">
              {details.map((d) => (<React.Fragment key={d.label}><dt className="text-muted-foreground">{d.label}</dt><dd className="m-0 text-right">{d.value}</dd></React.Fragment>))}
            </dl>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export { OrderSuccessPage }
