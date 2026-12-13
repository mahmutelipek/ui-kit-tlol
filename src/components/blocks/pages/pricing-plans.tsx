import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ProductCard, type Feature } from "@/components/blocks/product-card"

type Plan = {
  id: string
  name: string
  description?: string
  /** Price per period, by period id. */
  prices: Record<string, number>
  features: Feature[]
  /** Marks the plan to look at first. */
  highlighted?: boolean
  badge?: string
  actionLabel?: string
}

type PricingPlansProps = Omit<React.ComponentProps<"div">, "title" | "onSelect"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  plans: Plan[]
  /** The billing periods. With one period the switch is hidden. */
  periods: { id: string; label: string }[]
  period?: string
  onPeriodChange?: (id: string) => void
  onSelect?: (planId: string, periodId: string) => void
  currency?: string
  locale?: string
  /** Accessible name of the switch. */
  periodLabel?: string
}

/** Plans side by side with a switch for the billing period. The plans stack on narrow widths. */
function PricingPlans({ className, title, description, plans, periods, period, onPeriodChange, onSelect, currency = "USD", locale, periodLabel = "Billing period", ...props }: PricingPlansProps) {
  const [inner, setInner] = React.useState(periods[0]?.id)
  const active = period ?? inner
  return (
    <div data-slot="pricing-plans" className={cn("@container flex w-full flex-col items-center gap-8 p-4 @md:p-8", className)} {...props}>
      {(title || description) && (
        <div className="flex max-w-xl flex-col gap-2 text-center">
          {title && <h1 className="text-3xl font-semibold tracking-tight text-balance">{title}</h1>}
          {description && <p className="text-muted-foreground">{description}</p>}
        </div>
      )}
      {periods.length > 1 && (
        <ToggleGroup type="single" variant="outline" aria-label={periodLabel} value={active} onValueChange={(v) => { if (v) { setInner(v); onPeriodChange?.(v) } }}>
          {periods.map((p) => <ToggleGroupItem key={p.id} value={p.id} className="px-4">{p.label}</ToggleGroupItem>)}
        </ToggleGroup>
      )}
      <ul className="m-0 grid w-full max-w-5xl list-none gap-4 p-0 @2xl:grid-cols-3">
        {plans.map((p) => (
          <li key={p.id} className="flex">
            <ProductCard
              className={cn("w-full", p.highlighted && "border-primary ring-1 ring-primary")}
              title={p.name}
              description={p.description}
              price={{ amount: p.prices[active ?? ""] ?? 0, currency, locale }}
              features={p.features}
              actionLabel={p.actionLabel ?? "Choose"}
              onAction={() => onSelect?.(p.id, active ?? "")}
              badge={p.badge ? <Badge color="theme">{p.badge}</Badge> : undefined}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

export { PricingPlans, type Plan }
