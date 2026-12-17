import * as React from "react"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"

type ContentCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** `stacked`: picture on top. `side`: picture beside the text, for lists. `overlay`: the text sits on the picture. */
  layout?: "stacked" | "side" | "overlay"
  image?: { src: string; alt?: string }
  /** A label over the picture, such as "New". */
  badge?: React.ReactNode
  /** A small line above the title, such as a category or opening hours. */
  eyebrow?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  /** The row under the text: a price, a rating, some facts. */
  details?: React.ReactNode
  /** A button or a link at the bottom. */
  action?: React.ReactNode
  /** With it the whole card opens this address, through the title link. */
  href?: string
}

/** One card for lists and carousels of places, events, offers and hotels. Pick a layout; do not make a new card for each section. */
function ContentCard({ className, layout = "stacked", image, badge, eyebrow, title, description, details, action, href, ...props }: ContentCardProps) {
  const heading = href
    ? <a href={href} className="rounded-sm outline-none after:absolute after:inset-0 after:content-[''] focus-visible:ring-[3px] focus-visible:ring-(--focus-ring)">{title}</a>
    : title
  if (layout === "overlay") {
    return (
      <Card data-slot="content-card" data-layout="overlay" className={cn("relative isolate min-h-64 justify-end gap-0 overflow-hidden border-0 bg-muted p-0 text-white", className)} {...props}>
        {image && <img src={image.src} alt={image.alt ?? ""} className="absolute inset-0 -z-10 size-full object-cover" loading="lazy" />}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
        {badge && <div className="absolute top-3 left-3">{badge}</div>}
        <div className="flex flex-col gap-1.5 p-4">
          {eyebrow && <div className="text-xs text-white/80">{eyebrow}</div>}
          <h3 className="m-0 text-lg leading-snug font-semibold">{heading}</h3>
          {description && <p className="m-0 text-sm text-white/85">{description}</p>}
          {details && <div className="text-sm">{details}</div>}
          {action && <div className="relative mt-2">{action}</div>}
        </div>
      </Card>
    )
  }
  const side = layout === "side"
  return (
    <Card data-slot="content-card" data-layout={layout} className={cn("relative gap-0 overflow-hidden p-0", side && "flex-row", className)} {...props}>
      {image && (
        <div className={cn("relative shrink-0 bg-muted", side ? "w-2/5 min-w-24" : "aspect-[16/10] w-full")}>
          <img src={image.src} alt={image.alt ?? ""} className="size-full object-cover" loading="lazy" />
          {badge && <div className="absolute top-3 left-3">{badge}</div>}
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-4">
        {eyebrow && <div className="text-xs text-muted-foreground">{eyebrow}</div>}
        <h3 className="m-0 text-base leading-snug font-semibold">{heading}</h3>
        {description && <p className="m-0 text-sm text-muted-foreground">{description}</p>}
        {details && <div className="text-sm">{details}</div>}
        {action && <div className="relative mt-auto pt-1">{action}</div>}
      </div>
    </Card>
  )
}

export { ContentCard, type ContentCardProps }
