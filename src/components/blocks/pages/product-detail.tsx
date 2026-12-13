import * as React from "react"
import { cn } from "@/lib/utils"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Counter } from "@/components/project/counter"
import { Price } from "@/components/blocks/price"

type ProductDetailProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  /** A short line under the title, such as the category or the rating. */
  meta?: React.ReactNode
  description?: React.ReactNode
  images: { src: string; alt?: string }[]
  price: { amount: number; compareAt?: number; currency?: string; locale?: string; wasLabel?: string; offLabel?: string }
  breadcrumb?: { label: string; href?: string }[]
  /** Variants go here: a VariantPicker for size or date. */
  children?: React.ReactNode
  /** With a quantity change handler a counter shows next to the button. */
  quantity?: number
  onQuantityChange?: (value: number) => void
  maxQuantity?: number
  actionLabel?: string
  onAction?: () => void
  actionDisabled?: boolean
  actionLoading?: boolean
  /** Folding sections under the button, such as details, delivery or rules. */
  details?: { id: string; title: string; content: React.ReactNode }[]
  labels?: { breadcrumb?: string; gallery?: string; quantity?: string; decrease?: string; increase?: string }
}

/** A product page: pictures on one side, the buying controls on the other. They stack when the page is narrow. */
function ProductDetail({
  className, title, meta, description, images, price, breadcrumb = [], children, quantity, onQuantityChange, maxQuantity, actionLabel = "Add to cart", onAction, actionDisabled, actionLoading, details = [], labels = {}, ...props
}: ProductDetailProps) {
  const [index, setIndex] = React.useState(0)
  const current = images[Math.min(index, images.length - 1)]
  return (
    <div data-slot="product-detail" className={cn("@container flex w-full flex-col gap-6 p-4 @md:p-6", className)} {...props}>
      {breadcrumb.length > 0 && (
        <Breadcrumb aria-label={labels.breadcrumb}>
          <BreadcrumbList>
            {breadcrumb.map((c, i) => (
              <React.Fragment key={c.label}>
                {i > 0 && <BreadcrumbSeparator />}
                <BreadcrumbItem>{i === breadcrumb.length - 1 ? <BreadcrumbPage>{c.label}</BreadcrumbPage> : <BreadcrumbLink href={c.href ?? "#"}>{c.label}</BreadcrumbLink>}</BreadcrumbItem>
              </React.Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      )}
      <div className="grid gap-8 @2xl:grid-cols-2">
        <div className="flex flex-col gap-3">
          {current && <img src={current.src} alt={current.alt ?? ""} className="aspect-[4/3] w-full rounded-xl bg-muted object-cover" />}
          {images.length > 1 && (
            <ul aria-label={labels.gallery} className="m-0 grid list-none grid-cols-4 gap-2 p-0">
              {images.map((im, i) => (
                <li key={im.src}>
                  <button
                    type="button"
                    aria-label={im.alt ?? String(i + 1)}
                    aria-pressed={i === index}
                    onClick={() => setIndex(i)}
                    className={cn("block w-full overflow-hidden rounded-lg border-2 bg-muted outline-none focus-visible:ring-[3px] focus-visible:ring-(--focus-ring)", i === index ? "border-primary" : "border-transparent")}
                  >
                    <img src={im.src} alt="" className="aspect-[4/3] w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="flex min-w-0 flex-col gap-5">
          <div className="flex flex-col gap-1">
            {meta && <p className="text-sm text-muted-foreground">{meta}</p>}
            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
          </div>
          <Price {...price} size="lg" />
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
          {children}
          <div className="flex items-center gap-3">
            {onQuantityChange && <Counter value={quantity} onValueChange={onQuantityChange} min={1} max={maxQuantity} aria-label={labels.quantity} decreaseLabel={labels.decrease} increaseLabel={labels.increase} />}
            <Button className="flex-1" size="lg" onClick={onAction} disabled={actionDisabled} loading={actionLoading}>{actionLabel}</Button>
          </div>
          {details.length > 0 && (
            <Accordion type="multiple" className="border-t">
              {details.map((d) => (
                <AccordionItem key={d.id} value={d.id}>
                  <AccordionTrigger>{d.title}</AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">{d.content}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </div>
      </div>
    </div>
  )
}

export { ProductDetail }
