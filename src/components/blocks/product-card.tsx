import * as React from "react"
import { CircleCheckIcon, CircleXIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Price } from "@/components/blocks/price"

type Feature = { label: string; included?: boolean }

type ProductCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  image?: { src: string; alt?: string }
  /** Small label over the image, such as "New" or "Annually". */
  badge?: React.ReactNode
  /** A line above the title, such as opening hours. */
  meta?: React.ReactNode
  price: { amount: number; compareAt?: number; currency?: string; locale?: string; wasLabel?: string; offLabel?: string }
  /** What the product includes. Shown as a check list under the button. */
  features?: Feature[]
  actionLabel?: string
  onAction?: () => void
  actionDisabled?: boolean
  actionLoading?: boolean
  /** Shown between the price and the button. Put a VariantPicker or a Counter here. */
  children?: React.ReactNode
  orientation?: "vertical" | "horizontal"
  /** Words only a screen reader reads for the check and cross icons of `features`. */
  includedLabel?: string
  notIncludedLabel?: string
}

/** A product with image, price and one main action. Variants and quantity go in `children`. */
function ProductCard({
  className, title, description, image, badge, meta, price, features, actionLabel = "Select", onAction, actionDisabled, actionLoading,
  children, orientation = "vertical", includedLabel = "Included", notIncludedLabel = "Not included", ...props
}: ProductCardProps) {
  const horizontal = orientation === "horizontal"
  return (
    <Card data-slot="product-card" data-orientation={orientation} className={cn("relative gap-0 overflow-hidden p-0", horizontal && "@container flex-row", className)} {...props}>
      {image && (
        <div className={cn("relative shrink-0 bg-muted", horizontal ? "w-2/5" : "aspect-[16/10] w-full")}>
          <img src={image.src} alt={image.alt ?? ""} className="size-full object-cover" loading="lazy" />
          {badge && <div className="absolute top-3 left-3">{badge}</div>}
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4">
        {meta && <div className="text-xs text-muted-foreground">{meta}</div>}
        <div className="flex flex-col gap-1">
          <h3 className="text-base leading-snug font-semibold">{title}</h3>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
        <Price {...price} />
        {children}
        {actionLabel && (
          <Button className="mt-auto w-full" onClick={onAction} disabled={actionDisabled} loading={actionLoading}>{actionLabel}</Button>
        )}
        {features && features.length > 0 && (
          <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-sm">
            {features.map((f) => (
              <li key={f.label} className={cn("flex items-start gap-2", f.included === false && "text-muted-foreground line-through")}>
                {f.included === false
                  ? <CircleXIcon className="mt-0.5 size-4 shrink-0" aria-label={notIncludedLabel} />
                  : <CircleCheckIcon className="mt-0.5 size-4 shrink-0 text-primary" aria-label={includedLabel} />}
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      {!image && badge && <div className="absolute top-3 right-3">{badge}</div>}
    </Card>
  )
}

export { ProductCard, type Feature, type ProductCardProps }
