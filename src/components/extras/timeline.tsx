import * as React from "react"
import { cn } from "@/lib/utils"

type TimelineItem = {
  id: string
  title: React.ReactNode
  description?: React.ReactNode
  /** The time or date, shown beside the title. */
  time?: React.ReactNode
  icon?: React.ReactNode
  status?: "done" | "current" | "upcoming"
}

type TimelineProps = Omit<React.ComponentProps<"ol">, "children"> & { items: TimelineItem[] }

/** Events in order, joined by a line. The current item is marked for screen readers. */
function Timeline({ className, items, ...props }: TimelineProps) {
  return (
    <ol data-slot="timeline" className={cn("m-0 flex list-none flex-col p-0", className)} {...props}>
      {items.map((it, i) => {
        const status = it.status ?? "done"
        return (
          <li key={it.id} data-status={status} aria-current={status === "current" ? "step" : undefined} className="relative flex gap-3 pb-6 last:pb-0">
            {i < items.length - 1 && <span aria-hidden className={cn("absolute top-8 bottom-0 left-4 w-px -translate-x-1/2", status === "done" ? "bg-primary" : "bg-border")} />}
            <span className={cn("relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 bg-background text-sm [&_svg]:size-4", status === "done" && "border-primary bg-primary text-primary-foreground", status === "current" && "border-primary text-primary", status === "upcoming" && "border-border text-muted-foreground")}>
              {it.icon ?? <span aria-hidden className="size-2 rounded-full bg-current" />}
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5 pt-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <p className={cn("m-0 text-sm font-medium", status === "upcoming" && "text-muted-foreground")}>{it.title}</p>
                {it.time && <p className="m-0 text-xs text-muted-foreground">{it.time}</p>}
              </div>
              {it.description && <p className="m-0 text-sm text-muted-foreground">{it.description}</p>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export { Timeline, type TimelineItem, type TimelineProps }
