import * as React from "react"
import { ShoppingCartIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { CartItem, type CartItemProps } from "@/components/blocks/cart-item"
import { OrderSummary } from "@/components/blocks/order-summary"

type CartLine = Omit<CartItemProps, "price" | "quantity"> & {
  id: string
  /** Price of one unit. The line shows unit price times quantity. */
  unitPrice: number
  quantity: number
}

type CartPageProps = Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode
  lines: CartLine[]
  onQuantityChange?: (id: string, quantity: number) => void
  onRemove?: (id: string) => void
  currency?: string
  locale?: string
  /** A CouponForm goes here. It shows inside the summary. */
  coupon?: React.ReactNode
  checkoutLabel?: string
  onCheckout?: () => void
  /** Shown instead of the cart when there are no lines. */
  empty?: { title?: string; description?: string; actionLabel?: string; onAction?: () => void }
  summaryTitle?: string
  totalLabel?: string
  /** `{n}` is replaced by the quantity. */
  quantityLabel?: string
}

/** The cart: lines on one side, the summary with the checkout button on the other. With no lines it shows an empty state. */
function CartPage({
  className, title = "Your cart", lines, onQuantityChange, onRemove, currency = "EUR", locale, coupon, checkoutLabel = "Go to checkout", onCheckout, empty = {},
  summaryTitle = "Order summary", totalLabel = "Total", quantityLabel = "× {n}", ...props
}: CartPageProps) {
  if (lines.length === 0) {
    return (
      <div data-slot="cart-page" className={cn("@container flex min-h-full w-full items-center justify-center p-6", className)} {...props}>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon"><ShoppingCartIcon /></EmptyMedia>
            <EmptyTitle>{empty.title ?? "Your cart is empty"}</EmptyTitle>
            <EmptyDescription>{empty.description ?? "Add something and it shows up here."}</EmptyDescription>
          </EmptyHeader>
          {empty.onAction && <EmptyContent><Button onClick={empty.onAction}>{empty.actionLabel ?? "Keep shopping"}</Button></EmptyContent>}
        </Empty>
      </div>
    )
  }
  return (
    <div data-slot="cart-page" className={cn("@container flex w-full flex-col gap-6 p-4 @md:p-6", className)} {...props}>
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <div className="grid items-start gap-6 @2xl:grid-cols-[1fr_20rem]">
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {lines.map(({ id, unitPrice, quantity, ...item }) => (
            <li key={id}>
              <CartItem
                {...item}
                price={{ amount: unitPrice * quantity, currency, locale }}
                quantity={quantity}
                onQuantityChange={onQuantityChange ? (n) => onQuantityChange(id, n) : undefined}
                onRemove={onRemove ? () => onRemove(id) : undefined}
              />
            </li>
          ))}
        </ul>
        <OrderSummary
          className="@2xl:sticky @2xl:top-4"
          title={summaryTitle}
          totalLabel={totalLabel}
          currency={currency}
          locale={locale}
          lines={lines.map((l) => ({ id: l.id, label: l.title, detail: quantityLabel.replace("{n}", String(l.quantity)), amount: l.unitPrice * l.quantity }))}
          footer={<Button className="w-full" size="lg" onClick={onCheckout}>{checkoutLabel}</Button>}
        >
          {coupon}
        </OrderSummary>
      </div>
    </div>
  )
}

export { CartPage, type CartLine }
