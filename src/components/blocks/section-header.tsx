import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type SectionHeaderProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  /** Label and link of the action on the right, such as "See all". */
  actionLabel?: string
  actionHref?: string
  onAction?: () => void
  as?: "h2" | "h3" | "h4"
}

/** A title with a short accent bar and an optional action. Opens every section of a page. */
function SectionHeader({ className, title, description, actionLabel, actionHref, onAction, as: Heading = "h2", ...props }: SectionHeaderProps) {
  return (
    <div data-slot="section-header" className={cn("flex items-start justify-between gap-4", className)} {...props}>
      <div className="min-w-0">
        <Heading className="flex items-center gap-2 text-base font-semibold">
          <span aria-hidden className="h-4 w-1 shrink-0 rounded-full bg-primary" />
          <span className="truncate">{title}</span>
        </Heading>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {actionLabel && (
        <Button variant="link" size="sm" className="shrink-0" asChild={!!actionHref} onClick={onAction}>
          {actionHref ? <a href={actionHref}>{actionLabel}</a> : actionLabel}
        </Button>
      )}
    </div>
  )
}

export { SectionHeader }
