import * as React from "react"
import { ChevronLeftIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type LargeTitleHeaderProps = Omit<React.ComponentProps<"header">, "title"> & {
  title: string
  /** Shows a back button with this label. */
  backLabel?: string
  onBack?: () => void
  /** Buttons at the right end. */
  actions?: React.ReactNode
}

/** A screen header with a large title. When the large title scrolls out of view, a small one takes its place in the bar. */
function LargeTitleHeader({ className, title, backLabel, onBack, actions, ...props }: LargeTitleHeaderProps) {
  const sentinel = React.useRef<HTMLDivElement>(null)
  const [collapsed, setCollapsed] = React.useState(false)
  React.useEffect(() => {
    const el = sentinel.current
    if (!el || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver(([e]) => setCollapsed(!e.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <>
      <header data-slot="large-title-header" data-collapsed={collapsed || undefined} className={cn("sticky top-0 z-10 flex h-12 items-center gap-2 border-b border-transparent bg-background/90 px-2 backdrop-blur transition-colors data-[collapsed]:border-border", className)} {...props}>
        <div className="flex min-w-16 flex-1 justify-start">
          {onBack && <Button type="button" variant="ghost" size="sm" onClick={onBack} className="-ml-1 gap-0.5 px-1 text-primary"><ChevronLeftIcon className="size-5" />{backLabel}</Button>}
        </div>
        <p aria-hidden={!collapsed} className={cn("m-0 max-w-[50%] truncate text-base font-semibold transition-opacity", collapsed ? "opacity-100" : "opacity-0")}>{title}</p>
        <div className="flex min-w-16 flex-1 justify-end gap-1">{actions}</div>
      </header>
      <h1 className="m-0 px-4 pt-1 pb-3 text-3xl font-bold tracking-tight">{title}</h1>
      <div ref={sentinel} aria-hidden className="h-px w-full -translate-y-[calc(100%+0.75rem)]" />
    </>
  )
}

export { LargeTitleHeader, type LargeTitleHeaderProps }
