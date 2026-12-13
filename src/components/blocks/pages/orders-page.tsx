import * as React from "react"
import { PackageIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { OrderCard, type OrderCardProps } from "@/components/blocks/order-card"

type OrderItem = Omit<OrderCardProps, "onAction"> & { id: string; /** Used by the tabs: the order shows under the tab with this value. */ group?: string }

type OrdersPageProps = Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode
  orders: OrderItem[]
  /** Tabs that filter by `group`. The first one should be "all" and shows every order. */
  groups?: { value: string; label: string }[]
  onOpen?: (id: string) => void
  emptyTitle?: string
  emptyDescription?: string
  actionLabel?: string
}

/** The list of a person's orders, with tabs to filter them. */
function OrdersPage({ className, title = "Your orders", orders, groups, onOpen, emptyTitle = "No orders yet", emptyDescription = "When you buy something, it shows up here.", actionLabel, ...props }: OrdersPageProps) {
  const [group, setGroup] = React.useState(groups?.[0]?.value ?? "all")
  const filtered = (g?: string) => (!groups || g === groups[0].value ? orders : orders.filter((o) => o.group === g))
  const list = (items: OrderItem[]) =>
    items.length === 0 ? (
      <Empty className="border"><EmptyHeader><EmptyMedia variant="icon"><PackageIcon /></EmptyMedia><EmptyTitle>{emptyTitle}</EmptyTitle><EmptyDescription>{emptyDescription}</EmptyDescription></EmptyHeader></Empty>
    ) : (
      <ul className="m-0 grid list-none gap-3 p-0 @2xl:grid-cols-2">
        {items.map(({ id, group: _g, ...o }) => <li key={id} className="flex"><OrderCard {...o} actionLabel={actionLabel} onAction={onOpen ? () => onOpen(id) : undefined} className={cn("w-full", o.className)} /></li>)}
      </ul>
    )
  return (
    <div data-slot="orders-page" className={cn("@container flex w-full flex-col gap-6 p-4 @md:p-6", className)} {...props}>
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      {groups ? (
        <Tabs value={group} onValueChange={setGroup} className="gap-6">
          <TabsList>{groups.map((g) => <TabsTrigger key={g.value} value={g.value}>{g.label}</TabsTrigger>)}</TabsList>
          {groups.map((g) => <TabsContent key={g.value} value={g.value}>{list(filtered(g.value))}</TabsContent>)}
        </Tabs>
      ) : list(orders)}
    </div>
  )
}

export { OrdersPage, type OrderItem }
