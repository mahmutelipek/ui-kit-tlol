import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

type PriceProps = Omit<React.ComponentProps<"div">, "children"> & {
  amount: number
  /** The price before the discount. Shown struck through, with the discount badge. */
  compareAt?: number
  currency?: string
  locale?: string
  /** Set to false to hide the badge that shows the percentage. */
  showDiscount?: boolean
  size?: "sm" | "default" | "lg"
  /** Words only a screen reader reads, before the old price and after the percentage. */
  wasLabel?: string
  offLabel?: string
}

const money = (n: number, currency: string, locale?: string) =>
  new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: n % 1 === 0 ? 0 : 2 }).format(n)

/** A price with an optional old price and discount badge. */
function Price({ className, amount, compareAt, currency = "EUR", locale, showDiscount = true, size = "default", wasLabel = "Was", offLabel = "off", ...props }: PriceProps) {
  const off = compareAt && compareAt > amount ? Math.round((1 - amount / compareAt) * 100) : 0
  return (
    <div data-slot="price" className={cn("inline-flex flex-wrap items-baseline gap-x-2 gap-y-1", className)} {...props}>
      {off > 0 && (
        <s className="text-sm text-muted-foreground">
          <span className="sr-only">{wasLabel} </span>{money(compareAt!, currency, locale)}
        </s>
      )}
      <span className={cn("font-semibold tabular-nums", size === "sm" ? "text-sm" : size === "lg" ? "text-2xl" : "text-base")}>{money(amount, currency, locale)}</span>
      {off > 0 && showDiscount && <Badge color="green" size="sm"><span aria-hidden>-</span>{off}%<span className="sr-only"> {offLabel}</span></Badge>}
    </div>
  )
}

export { Price, money }
