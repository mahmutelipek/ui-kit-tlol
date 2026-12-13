import * as React from "react"
import { Trash2Icon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Counter } from "@/components/project/counter"
import { Price } from "@/components/blocks/price"

type CartItemProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  /** Date, variant or guest type. */
  description?: React.ReactNode
  image?: { src: string; alt?: string }
  price: { amount: number; compareAt?: number; currency?: string; locale?: string }
  /** With onQuantityChange the item shows a counter. Without it the quantity is a fixed label. */
  quantity?: number
  onQuantityChange?: (value: number) => void
  maxQuantity?: number
  onRemove?: () => void
  removeLabel?: string
}

/** One line of a cart or an order summary. */
function CartItem({ className, title, description, image, price, quantity, onQuantityChange, maxQuantity, onRemove, removeLabel = "Remove", ...props }: CartItemProps) {
  return (
    <div data-slot="cart-item" className={cn("flex gap-3 rounded-lg border bg-card p-3", className)} {...props}>
      {image && <img src={image.src} alt={image.alt ?? ""} className="size-16 shrink-0 rounded-md bg-muted object-cover" loading="lazy" />}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{title}</p>
            {description && <p className="text-xs text-muted-foreground">{description}</p>}
          </div>
          {onRemove && (
            <Button type="button" variant="ghost" size="icon-xs" aria-label={`${removeLabel}: ${typeof title === "string" ? title : ""}`} onClick={onRemove}><Trash2Icon /></Button>
          )}
        </div>
        <div className="flex items-center justify-between gap-2">
          {onQuantityChange
            ? <Counter size="sm" value={quantity} onValueChange={onQuantityChange} min={1} max={maxQuantity} />
            : quantity !== undefined && <span className="text-xs text-muted-foreground">×{quantity}</span>}
          <Price {...price} size="sm" className="ml-auto" />
        </div>
      </div>
    </div>
  )
}

export { CartItem, type CartItemProps }
