import * as React from "react"
import { ArrowDownRightIcon, ArrowUpRightIcon } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { AppShell } from "@/components/blocks/pages/app-shell"
import type { BadgeColor } from "@/lib/badge-colors"

type Stat = { label: string; value: string; /** For example "+12%". */ change?: string; trend?: "up" | "down"; note?: string }
type ChartSeries = { key: string; label: string }
type OrderRow = { id: string; customer: string; date: string; total: string; status: { label: string; color?: BadgeColor } }

type DashboardProps = Omit<React.ComponentProps<typeof AppShell>, "children"> & {
  stats: Stat[]
  chart: { title: string; description?: string; series: ChartSeries[]; data: ({ label: string } & Record<string, number | string>)[] }
  orders: { title: string; description?: string; rows: OrderRow[]; columns?: { id?: string; customer?: string; date?: string; status?: string; total?: string } }
}

/** An app shell with four numbers, a chart and a table of the latest orders. */
function Dashboard({ stats, chart, orders, ...shell }: DashboardProps) {
  const config = Object.fromEntries(chart.series.map((s, i) => [s.key, { label: s.label, color: `var(--chart-${i + 1})` }])) satisfies ChartConfig
  const col = { id: "Order", customer: "Customer", date: "Date", status: "Status", total: "Total", ...orders.columns }
  return (
    <AppShell {...shell}>
      <div className="@container flex flex-col gap-4 p-4 @md:gap-6 @md:p-6">
        <div className="grid gap-4 @md:grid-cols-2 @4xl:grid-cols-4">
          {stats.map((s) => (
            <Card key={s.label} className="gap-2">
              <CardHeader>
                <CardDescription>{s.label}</CardDescription>
                <CardTitle className="text-2xl tabular-nums">{s.value}</CardTitle>
              </CardHeader>
              {(s.change || s.note) && (
                <CardContent className="flex items-center gap-2 text-sm text-muted-foreground">
                  {s.change && (
                    <Badge color={s.trend === "down" ? "red" : "green"} size="sm">
                      {s.trend === "down" ? <ArrowDownRightIcon /> : <ArrowUpRightIcon />}{s.change}
                    </Badge>
                  )}
                  {s.note}
                </CardContent>
              )}
            </Card>
          ))}
        </div>
        <Card>
          <CardHeader><CardTitle>{chart.title}</CardTitle>{chart.description && <CardDescription>{chart.description}</CardDescription>}</CardHeader>
          <CardContent>
            <ChartContainer config={config} className="aspect-auto h-[240px] w-full">
              <BarChart data={chart.data}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                {chart.series.map((s) => <Bar key={s.key} dataKey={s.key} fill={`var(--color-${s.key})`} radius={4} />)}
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>{orders.title}</CardTitle>{orders.description && <CardDescription>{orders.description}</CardDescription>}</CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{col.id}</TableHead><TableHead>{col.customer}</TableHead>
                  <TableHead className="hidden @xl:table-cell">{col.date}</TableHead><TableHead>{col.status}</TableHead><TableHead className="text-right">{col.total}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.rows.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="font-mono text-xs">{r.id}</TableCell>
                    <TableCell>{r.customer}</TableCell>
                    <TableCell className={cn("hidden @xl:table-cell")}>{r.date}</TableCell>
                    <TableCell><Badge color={r.status.color ?? "neutral"} dot>{r.status.label}</Badge></TableCell>
                    <TableCell className="text-right tabular-nums">{r.total}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}

export { Dashboard, type Stat, type OrderRow }
