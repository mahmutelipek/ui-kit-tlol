import * as React from "react"
import { ArrowUpIcon, SquareIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type PromptInputProps = Omit<React.ComponentProps<"form">, "onSubmit" | "onChange"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onSubmit: (value: string) => void
  placeholder?: string
  /** Name of the field for screen readers. */
  label: string
  sendLabel?: string
  stopLabel?: string
  /** While a reply is coming the send button becomes a stop button. */
  busy?: boolean
  onStop?: () => void
  disabled?: boolean
  maxRows?: number
  /** Buttons on the left of the send button, such as attach. */
  actions?: React.ReactNode
}

/** A growing text field with a send button. Enter sends, Shift+Enter makes a new line. */
function PromptInput({ className, value, defaultValue = "", onValueChange, onSubmit, placeholder = "Write a message", label, sendLabel = "Send", stopLabel = "Stop", busy, onStop, disabled, maxRows = 6, actions, ...props }: PromptInputProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const text = value ?? inner
  const ref = React.useRef<HTMLTextAreaElement>(null)
  const set = (v: string) => { if (value === undefined) setInner(v); onValueChange?.(v) }
  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = "auto"
    const line = parseFloat(getComputedStyle(el).lineHeight) || 20
    el.style.height = `${Math.min(el.scrollHeight, line * maxRows)}px`
  }, [text, maxRows])
  const send = () => { const t = text.trim(); if (t && !busy && !disabled) { onSubmit(t); set("") } }
  return (
    <form data-slot="prompt-input" className={cn("flex items-end gap-2 rounded-2xl border bg-background p-2 shadow-xs focus-within:ring-[3px] focus-within:ring-(--focus-ring)", className)} onSubmit={(e) => { e.preventDefault(); send() }} {...props}>
      <textarea
        ref={ref} rows={1} value={text} disabled={disabled} aria-label={label} placeholder={placeholder}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send() } }}
        className="max-h-60 min-h-9 flex-1 resize-none bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-muted-foreground disabled:opacity-50"
      />
      {actions}
      {busy
        ? <Button type="button" size="icon" className="rounded-full" aria-label={stopLabel} onClick={onStop}><SquareIcon className="fill-current" /></Button>
        : <Button type="submit" size="icon" className="rounded-full" aria-label={sendLabel} disabled={disabled || !text.trim()}><ArrowUpIcon /></Button>}
    </form>
  )
}

export { PromptInput, type PromptInputProps }
