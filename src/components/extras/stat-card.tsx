import * as React from "react"
import { ArrowDownRightIcon, ArrowUpRightIcon, MinusIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

type StatCardProps = Omit<React.ComponentProps<typeof Card>, "title"> & {
  label: string
  value: React.ReactNode
  /** The change, such as "+12%". */
  change?: string
  /** up is green, down is red, flat is grey. Whether up is good is yours to say through `goodWhen`. */
  trend?: "up" | "down" | "flat"
  /** Which direction is good news. Down is good for costs. */
  goodWhen?: "up" | "down"
  note?: string
  icon?: React.ReactNode
  /** Words for screen readers: the arrow says nothing without them. */
  trendLabels?: { up?: string; down?: string; flat?: string }
}

/** A number with its label and how it changed. */
function StatCard({ className, label, value, change, trend = "flat", goodWhen = "up", note, icon, trendLabels = {}, ...props }: StatCardProps) {
  const good = trend === "flat" ? undefined : trend === goodWhen
  const words = { up: "Up", down: "Down", flat: "No change", ...trendLabels }
  return (
    <Card data-slot="stat-card" className={cn("gap-2", className)} {...props}>
      <CardHeader>
        <CardDescription className="flex items-center justify-between gap-2">{label}{icon && <span className="[&_svg]:size-4">{icon}</span>}</CardDescription>
        <CardTitle className="text-2xl tabular-nums">{value}</CardTitle>
      </CardHeader>
      {(change || note) && (
        <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
          {change && (
            <Badge color={good === undefined ? "neutral" : good ? "green" : "red"} size="sm">
              {trend === "up" ? <ArrowUpRightIcon aria-hidden /> : trend === "down" ? <ArrowDownRightIcon aria-hidden /> : <MinusIcon aria-hidden />}
              <span className="sr-only">{words[trend]}</span>{change}
            </Badge>
          )}
          {note}
        </CardContent>
      )}
    </Card>
  )
}

export { StatCard, type StatCardProps }
