import * as React from "react"
import { MenuIcon, XIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type NavLink = { label: string; href: string; current?: boolean }

/** Site header. Links collapse into a menu when its own container is narrower than 36rem (container query, not viewport). */
function NavigationBar({
  brand, links, actions, menuLabel = "Menu", closeLabel = "Close menu", label = "Main", className, ...props
}: Omit<React.ComponentProps<"header">, "children"> & { brand: React.ReactNode; links: NavLink[]; actions?: React.ReactNode; menuLabel?: string; closeLabel?: string; label?: string }) {
  const [open, setOpen] = React.useState(false)
  const id = React.useId()
  return (
    <header data-slot="navigation-bar" className={cn("@container w-full border-b bg-background", className)} {...props}>
      <div className="flex h-16 items-center gap-4 px-4 @xl:gap-6 @xl:px-8">
        <div className="shrink-0">{brand}</div>
        <nav aria-label={label} className="hidden flex-1 items-center gap-1 @xl:flex">
          {links.map((l) => <NavItem key={l.label} link={l} />)}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          {actions}
          <Button type="button" variant="ghost" size="icon" className="@xl:hidden" aria-label={open ? closeLabel : menuLabel} aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
            {open ? <XIcon /> : <MenuIcon />}
          </Button>
        </div>
      </div>
      {open && (
        <nav id={id} aria-label={label} className="flex flex-col gap-1 border-t p-3 @xl:hidden">
          {links.map((l) => <NavItem key={l.label} link={l} block />)}
        </nav>
      )}
    </header>
  )
}

function NavItem({ link, block }: { link: NavLink; block?: boolean }) {
  return (
    <a
      href={link.href}
      aria-current={link.current ? "page" : undefined}
      className={cn(
        "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-(--focus-ring) aria-[current=page]:text-foreground",
        block && "block"
      )}
    >
      {link.label}
    </a>
  )
}

export { NavigationBar }
export type { NavLink }
