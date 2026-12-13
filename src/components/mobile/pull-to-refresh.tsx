import * as React from "react"
import { ArrowDownIcon, Loader2Icon } from "lucide-react"
import { cn } from "@/lib/utils"

type PullToRefreshProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Called when the list is pulled far enough and let go. The spinner stays until the promise settles. */
  onRefresh: () => Promise<unknown>
  /** Pixels to pull before it counts. */
  threshold?: number
  /** Said to screen readers while it refreshes. */
  refreshingLabel?: string
  children: React.ReactNode
}

/** Wraps a scrolling list. Pulling down at the top shows a spinner and calls onRefresh. Touch and mouse drag both work. */
function PullToRefresh({ className, onRefresh, threshold = 64, refreshingLabel = "Refreshing", children, ...props }: PullToRefreshProps) {
  const box = React.useRef<HTMLDivElement>(null)
  const start = React.useRef<number | null>(null)
  const [pull, setPull] = React.useState(0)
  const [busy, setBusy] = React.useState(false)
  const end = async () => {
    if (start.current === null) return
    start.current = null
    if (pull >= threshold && !busy) {
      setBusy(true); setPull(threshold)
      try { await onRefresh() } finally { setBusy(false); setPull(0) }
    } else setPull(0)
  }
  return (
    <div
      ref={box} data-slot="pull-to-refresh" className={cn("relative overflow-y-auto overscroll-y-contain", className)} {...props}
      onPointerDown={(e) => { if ((box.current?.scrollTop ?? 1) <= 0 && !busy && !(e.target as HTMLElement).closest("button,a,input")) start.current = e.clientY }}
      onPointerMove={(e) => { if (start.current !== null) { const d = e.clientY - start.current; if (d > 0) setPull(Math.min(threshold * 1.6, d * 0.5)); else { start.current = null; setPull(0) } } }}
      onPointerUp={end} onPointerCancel={end}
    >
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-center overflow-hidden text-muted-foreground" style={{ height: pull }}>
        {busy ? <Loader2Icon className="size-5 animate-spin" /> : <ArrowDownIcon className={cn("size-5 transition-transform", pull >= threshold && "rotate-180")} />}
      </div>
      <p role="status" className="sr-only">{busy ? refreshingLabel : ""}</p>
      <div className={cn(pull === 0 && "transition-transform duration-200")} style={{ transform: `translateY(${pull}px)` }}>{children}</div>
    </div>
  )
}

export { PullToRefresh, type PullToRefreshProps }
