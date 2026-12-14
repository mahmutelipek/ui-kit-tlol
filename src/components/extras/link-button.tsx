import * as React from "react"
import { cn } from "@/lib/utils"

type LinkButtonProps = React.ComponentProps<"button"> & {
  /** Muted shows the link grey until hover. */
  tone?: "default" | "muted"
}

/** An action that looks like a link: it does something on the page and does not go to another page. */
function LinkButton({ className, type = "button", tone = "default", ...props }: LinkButtonProps) {
  return (
    <button data-slot="link-button" type={type} className={cn("inline cursor-pointer rounded-sm font-medium underline underline-offset-4 outline-none focus-visible:ring-[3px] focus-visible:ring-(--focus-ring) disabled:pointer-events-none disabled:opacity-50", tone === "muted" ? "text-muted-foreground hover:text-foreground" : "text-primary hover:text-primary/80", className)} {...props} />
  )
}

export { LinkButton, type LinkButtonProps }
