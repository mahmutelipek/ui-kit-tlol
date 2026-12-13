import * as React from "react"
import { EyeIcon, EyeOffIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type PasswordInputProps = Omit<React.ComponentProps<typeof Input>, "type"> & {
  showLabel?: string
  hideLabel?: string
}

/** A password field with a button that shows or hides what was typed. */
function PasswordInput({ className, showLabel = "Show password", hideLabel = "Hide password", disabled, ...props }: PasswordInputProps) {
  const [shown, setShown] = React.useState(false)
  return (
    <div data-slot="password-input" className="relative w-full">
      <Input type={shown ? "text" : "password"} autoComplete="current-password" disabled={disabled} className={cn("pr-10", className)} {...props} />
      <Button type="button" variant="ghost" size="icon-xs" disabled={disabled} aria-label={shown ? hideLabel : showLabel} aria-pressed={shown} onClick={() => setShown(!shown)} className="absolute top-1/2 right-2 -translate-y-1/2 text-muted-foreground">
        {shown ? <EyeOffIcon /> : <EyeIcon />}
      </Button>
    </div>
  )
}

export { PasswordInput, type PasswordInputProps }
