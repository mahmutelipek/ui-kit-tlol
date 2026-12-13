import * as React from "react"
import { cn } from "@/lib/utils"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { money } from "@/components/blocks/price"

type SummaryLine = { id: string; label: React.ReactNode; detail?: React.ReactNode; amount: number }

type OrderSummaryProps = Omit<React.ComponentProps<typeof Card>, "title"> & {
  title?: React.ReactNode
  lines: SummaryLine[]
  /** Discounts, shown as negative amounts inside one line that opens. */
  discounts?: SummaryLine[]
  discountsLabel?: string
  totalLabel?: string
  currency?: string
  locale?: string
  /** A promo code field goes here. */
  children?: React.ReactNode
  /** The pay button goes here. */
  footer?: React.ReactNode
}

/** Lines, discounts and the total of an order. The total is computed from the lines, so it cannot drift. */
function OrderSummary({ className, title = "Order summary", lines, discounts = [], discountsLabel = "Total savings", totalLabel = "Total", currency = "EUR", locale, children, footer, ...props }: OrderSummaryProps) {
  const saved = discounts.reduce((s, d) => s + d.amount, 0)
  const total = lines.reduce((s, l) => s + l.amount, 0) - saved
  const fmt = (n: number) => money(n, currency, locale)
  return (
    <Card data-slot="order-summary" className={cn(className)} {...props}>
      <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
      <CardContent className="flex flex-col gap-4">
        <ul className="m-0 flex list-none flex-col gap-3 p-0 text-sm">
          {lines.map((l) => (
            <li key={l.id} className="flex items-start justify-between gap-4">
              <span className="min-w-0"><span className="block">{l.label}</span>{l.detail && <span className="block text-xs text-muted-foreground">{l.detail}</span>}</span>
              <span className="tabular-nums">{fmt(l.amount)}</span>
            </li>
          ))}
        </ul>
        {children}
        {discounts.length > 0 && (
          <Accordion type="single" collapsible className="rounded-lg border border-(--feedback-success-border) bg-(--feedback-success-subtle) px-3 text-(--feedback-success-text)">
            <AccordionItem value="discounts" className="border-b-0">
              <AccordionTrigger className="py-2.5 hover:no-underline">
                <span className="flex flex-1 items-center justify-between gap-2 pr-2 text-sm font-semibold"><span>{discountsLabel}</span><span className="tabular-nums">-{fmt(saved)}</span></span>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-sm">
                  {discounts.map((d) => <li key={d.id} className="flex justify-between gap-4"><span>{d.label}</span><span className="tabular-nums">-{fmt(d.amount)}</span></li>)}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )}
        <Separator />
        <div className="flex items-baseline justify-between text-base font-semibold"><span>{totalLabel}</span><span className="tabular-nums" data-slot="order-total">{fmt(total)}</span></div>
      </CardContent>
      {footer && <CardFooter>{footer}</CardFooter>}
    </Card>
  )
}

export { OrderSummary, type SummaryLine, type OrderSummaryProps }
