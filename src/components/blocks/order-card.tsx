import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge, } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { BadgeColor } from "@/lib/badge-colors"
import { money } from "@/components/blocks/price"

type OrderCardProps = Omit<React.ComponentProps<typeof Card>, "title"> & {
  reference: string
  date: string
  /** Short summary of what was ordered, such as "2 adults, 1 child". */
  summary?: React.ReactNode
  status: { label: string; color?: BadgeColor }
  total: number
  currency?: string
  locale?: string
  actionLabel?: string
  onAction?: () => void
}

/** One order in a list of orders: number, date, status, total and a button to open it. */
function OrderCard({ className, reference, date, summary, status, total, currency = "EUR", locale, actionLabel = "Details", onAction, ...props }: OrderCardProps) {
  return (
    <Card data-slot="order-card" className={cn("gap-3 p-4", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-mono text-sm font-semibold">{reference}</p>
          <p className="text-xs text-muted-foreground">{date}</p>
        </div>
        <Badge color={status.color ?? "neutral"} dot>{status.label}</Badge>
      </div>
      {summary && <p className="text-sm text-muted-foreground">{summary}</p>}
      <div className="flex items-center justify-between gap-3">
        <span className="text-base font-semibold tabular-nums">{money(total, currency, locale)}</span>
        {onAction && <Button variant="outline" size="sm" onClick={onAction}>{actionLabel}</Button>}
      </div>
    </Card>
  )
}

export { OrderCard, type OrderCardProps }
