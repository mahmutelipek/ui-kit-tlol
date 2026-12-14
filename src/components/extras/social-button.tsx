import * as React from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type SocialButtonProps = Omit<React.ComponentProps<typeof Button>, "children"> & {
  /** The logo of the service. Pass your own icon: the kit does not ship brand marks. */
  icon: React.ReactNode
  /** The words, such as "Continue with GitHub". */
  children: React.ReactNode
  fullWidth?: boolean
}

/** A sign in button for one service. Put several in a row or a column. */
function SocialButton({ className, icon, children, fullWidth = true, variant = "outline", ...props }: SocialButtonProps) {
  return <Button data-slot="social-button" type="button" variant={variant} className={cn(fullWidth && "w-full", className)} {...props}><span aria-hidden className="inline-flex">{icon}</span>{children}</Button>
}

export { SocialButton, type SocialButtonProps }
