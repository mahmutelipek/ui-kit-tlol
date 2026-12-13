import * as React from "react"
import { cn } from "@/lib/utils"

type ThinkingIndicatorProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** What a screen reader says, and what shows beside the dots when `showLabel` is set. */
  label?: string
  showLabel?: boolean
}

/** Three dots that tell the person a reply is being written. They stand still for people who prefer less motion. */
function ThinkingIndicator({ className, label = "Thinking", showLabel, ...props }: ThinkingIndicatorProps) {
  return (
    <div data-slot="thinking-indicator" role="status" className={cn("inline-flex items-center gap-2 text-sm text-muted-foreground", className)} {...props}>
      <span aria-hidden className="inline-flex gap-1">
        {[0, 1, 2].map((i) => <span key={i} className="size-1.5 rounded-full bg-current motion-safe:animate-bounce" style={{ animationDelay: `${i * 150}ms` }} />)}
      </span>
      <span className={showLabel ? undefined : "sr-only"}>{label}</span>
    </div>
  )
}

export { ThinkingIndicator, type ThinkingIndicatorProps }
