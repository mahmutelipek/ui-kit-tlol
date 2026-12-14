import * as React from "react"
import { XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

type CloseButtonProps = Omit<React.ComponentProps<typeof Button>, "children" | "aria-label"> & {
  /** The words for screen readers, such as "Close". */
  label: string
}

/** The × button that closes a panel, a banner or a card. */
function CloseButton({ label, variant = "ghost", size = "icon-sm", ...props }: CloseButtonProps) {
  return <Button data-slot="close-button" type="button" variant={variant} size={size} aria-label={label} {...props}><XIcon /></Button>
}

export { CloseButton, type CloseButtonProps }
