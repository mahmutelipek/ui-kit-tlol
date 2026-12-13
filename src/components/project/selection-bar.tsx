import * as React from "react"
import { cn } from "@/lib/utils"

/** Sticky summary of what is selected (for example tickets) with the total and the main action. */
function SelectionBar({
  summary, total, totalLabel, action, label = "Selection", className, ...props
}: Omit<React.ComponentProps<"section">, "children"> & { summary: string; total: string; totalLabel?: string; action: React.ReactNode; label?: string }) {
  return (
    <section data-slot="selection-bar" aria-label={label} className={cn("flex w-full items-center gap-4 border-t bg-background px-4 py-3 shadow-[0_-4px_12px_rgb(0_0_0/0.06)]", className)} {...props}>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-sm text-muted-foreground" aria-live="polite">{summary}</span>
        <span className="text-lg font-semibold tabular-nums">
          {totalLabel && <span className="mr-1 text-sm font-normal text-muted-foreground">{totalLabel}</span>}
          {total}
        </span>
      </div>
      {action}
    </section>
  )
}

export { SelectionBar }
