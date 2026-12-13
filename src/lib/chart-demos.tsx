import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, XAxis } from 'recharts'
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'

// Chart examples for the docs site. Kept in their own file so Recharts loads only on the Chart page.

const visits = [
  { month: 'Jan', adults: 186, kids: 80 },
  { month: 'Feb', adults: 305, kids: 200 },
  { month: 'Mar', adults: 237, kids: 120 },
  { month: 'Apr', adults: 273, kids: 190 },
  { month: 'May', adults: 409, kids: 230 },
  { month: 'Jun', adults: 514, kids: 340 },
]
const visitsConfig = {
  adults: { label: 'Adults', color: 'var(--chart-1)' },
  kids: { label: 'Kids', color: 'var(--chart-2)' },
} satisfies ChartConfig

const mix = [
  { name: 'online', value: 420, fill: 'var(--chart-1)' },
  { name: 'gate', value: 210, fill: 'var(--chart-2)' },
  { name: 'partner', value: 130, fill: 'var(--chart-3)' },
  { name: 'group', value: 90, fill: 'var(--chart-4)' },
]
const mixConfig = {
  value: { label: 'Tickets' },
  online: { label: 'Online', color: 'var(--chart-1)' },
  gate: { label: 'At the gate', color: 'var(--chart-2)' },
  partner: { label: 'Partners', color: 'var(--chart-3)' },
  group: { label: 'Groups', color: 'var(--chart-4)' },
} satisfies ChartConfig


export function BarDemo() {
  return (
    <ChartContainer config={visitsConfig} className="aspect-auto h-[260px] w-full">
            <BarChart data={visits}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="adults" fill="var(--color-adults)" radius={4} />
              <Bar dataKey="kids" fill="var(--color-kids)" radius={4} />
            </BarChart>
          </ChartContainer>
  )
}

export function LineDemo() {
  return (
    <ChartContainer config={visitsConfig} className="aspect-auto h-[260px] w-full">
            <LineChart data={visits}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line dataKey="adults" type="monotone" stroke="var(--color-adults)" strokeWidth={2} dot={false} />
              <Line dataKey="kids" type="monotone" stroke="var(--color-kids)" strokeWidth={2} dot={false} />
            </LineChart>
          </ChartContainer>
  )
}

export function PieDemo() {
  return (
    <ChartContainer config={mixConfig} className="mx-auto aspect-square h-[240px]">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent hideLabel nameKey="name" />} />
              <Pie data={mix} dataKey="value" nameKey="name" innerRadius={60} strokeWidth={4}>
                {mix.map((m) => <Cell key={m.name} fill={m.fill} />)}
              </Pie>
              <ChartLegend content={<ChartLegendContent nameKey="name" />} />
            </PieChart>
          </ChartContainer>
  )
}
