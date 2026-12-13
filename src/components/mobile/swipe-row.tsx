import * as React from "react"
import { cn } from "@/lib/utils"

type SwipeAction = { id: string; label: string; icon?: React.ReactNode; destructive?: boolean }

type SwipeRowProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** The row content. */
  children: React.ReactNode
  /** Actions behind the row. They show when the row is swiped to the left, or with the left arrow key. */
  actions: SwipeAction[]
  onAction: (id: string) => void
  /** Accessible name of the row, which also tells keyboard users the arrow keys work. */
  label: string
}

const ACTION_W = 80

/** A list row that slides left to show actions. A touch swipe, a mouse drag or the arrow keys open it. */
function SwipeRow({ className, children, actions, onAction, label, ...props }: SwipeRowProps) {
  const max = actions.length * ACTION_W
  const [x, setX] = React.useState(0)
  const [drag, setDrag] = React.useState(false)
  const start = React.useRef<{ px: number; from: number } | null>(null)
  const open = x < -max / 2
  const settle = (to: number) => { setX(to); setDrag(false); start.current = null }
  return (
    <div data-slot="swipe-row" data-open={open || undefined} className={cn("relative overflow-hidden", className)} {...props}>
      <div className="absolute inset-y-0 right-0 flex" style={{ width: max }}>
        {actions.map((a) => (
          <button key={a.id} type="button" tabIndex={open ? 0 : -1} aria-hidden={!open} onClick={() => { onAction(a.id); settle(0) }} className={cn("flex flex-1 flex-col items-center justify-center gap-1 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--focus-ring) [&_svg]:size-5", a.destructive ? "bg-destructive text-white" : "bg-primary text-primary-foreground")}>{a.icon}{a.label}</button>
        ))}
      </div>
      <div
        role="group" tabIndex={0} aria-label={label}
        className={cn("relative touch-pan-y bg-background outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--focus-ring)", !drag && "transition-transform duration-200")}
        style={{ transform: `translateX(${x}px)` }}
        onPointerDown={(e) => { if ((e.target as HTMLElement).closest("button,a,input")) return; start.current = { px: e.clientX, from: x }; setDrag(true); e.currentTarget.setPointerCapture(e.pointerId) }}
        onPointerMove={(e) => { if (start.current) setX(Math.max(-max, Math.min(0, start.current.from + e.clientX - start.current.px))) }}
        onPointerUp={() => { if (start.current) settle(x < -max / 2 ? -max : 0) }}
        onPointerCancel={() => settle(0)}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") { e.preventDefault(); settle(-max) } else if (e.key === "ArrowRight" || e.key === "Escape") { settle(0) } }}
      >
        {children}
      </div>
    </div>
  )
}

export { SwipeRow, type SwipeAction, type SwipeRowProps }
