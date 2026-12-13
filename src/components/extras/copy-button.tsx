import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

type CopyButtonProps = Omit<React.ComponentProps<typeof Button>, "onClick" | "children"> & {
  /** The text that goes to the clipboard. */
  text: string
  label?: string
  copiedLabel?: string
  /** Milliseconds the check mark stays. */
  resetAfter?: number
  onCopy?: () => void
  onError?: (error: unknown) => void
  /** With children the button shows them next to the icon. */
  children?: React.ReactNode
}

/** Copies a text and says so. The new state is announced to screen readers. */
function CopyButton({ text, label = "Copy", copiedLabel = "Copied", resetAfter = 1500, onCopy, onError, children, variant = "outline", size = children ? "sm" : "icon-sm", ...props }: CopyButtonProps) {
  const [done, setDone] = React.useState(false)
  React.useEffect(() => {
    if (!done) return
    const t = window.setTimeout(() => setDone(false), resetAfter)
    return () => window.clearTimeout(t)
  }, [done, resetAfter])
  return (
    <Button
      data-slot="copy-button" type="button" variant={variant} size={size} aria-label={children ? undefined : done ? copiedLabel : label} {...props}
      onClick={async () => {
        try { await navigator.clipboard.writeText(text); setDone(true); onCopy?.() } catch (e) { onError?.(e) }
      }}
    >
      {done ? <CheckIcon /> : <CopyIcon />}
      {children}
      <span role="status" className="sr-only">{done ? copiedLabel : ""}</span>
    </Button>
  )
}

export { CopyButton, type CopyButtonProps }
