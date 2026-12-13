import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

type SplitButtonProps = Omit<React.ComponentProps<typeof Button>, "children"> & {
  /** The label of the main action. */
  children: React.ReactNode
  /** The menu items: DropdownMenuItem elements. */
  menu: React.ReactNode
  /** Accessible name of the arrow button. */
  menuLabel: string
  menuAlign?: "start" | "center" | "end"
}

/** A main action and an arrow that opens other actions. */
function SplitButton({ className, children, menu, menuLabel, menuAlign = "end", variant = "default", size = "default", disabled, ...props }: SplitButtonProps) {
  return (
    <div data-slot="split-button" className={cn("inline-flex rounded-md [&>button:first-child]:rounded-r-none [&>button:last-child]:rounded-l-none", className)}>
      <Button variant={variant} size={size} disabled={disabled} {...props}>{children}</Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant={variant} size={size === "default" ? "icon" : size === "sm" ? "icon-sm" : size === "lg" ? "icon-lg" : size} disabled={disabled} aria-label={menuLabel} className="-ml-px border-l border-l-primary-foreground/30"><ChevronDownIcon /></Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align={menuAlign}>{menu}</DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { SplitButton, type SplitButtonProps }
