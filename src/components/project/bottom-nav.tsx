import * as React from "react"
import { cn } from "@/lib/utils"

type BottomNavItem = { id: string; label: string; icon: React.ReactNode }

/** Tab bar for the mobile app. Exactly one item is current. */
function BottomNav({
  items, value, onValueChange, label = "Main", className, ...props
}: Omit<React.ComponentProps<"nav">, "onChange"> & { items: BottomNavItem[]; value: string; onValueChange?: (id: string) => void; label?: string }) {
  return (
    <nav data-slot="bottom-nav" aria-label={label} className={cn("w-full border-t bg-background", className)} {...props}>
      <ul className="flex">
        {items.map((it) => {
          const current = it.id === value
          return (
            <li key={it.id} className="flex-1">
              <button
                type="button"
                aria-current={current ? "page" : undefined}
                onClick={() => onValueChange?.(it.id)}
                className={cn(
                  "flex min-h-14 w-full flex-col items-center justify-center gap-1 px-2 py-2 text-xs font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-(--focus-ring) [&_svg]:size-5",
                  current ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {it.icon}
                {it.label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export { BottomNav }
export type { BottomNavItem }
