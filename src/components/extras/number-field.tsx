import * as React from "react"
import { MinusIcon, PlusIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type NumberFieldProps = Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "onChange" | "type" | "size" | "min" | "max" | "step"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  /** Text after the number, such as "kg". */
  unit?: string
  /** Name of the field, for screen readers. */
  label: string
  decrementLabel?: string
  incrementLabel?: string
}

const clamp = (n: number, min?: number, max?: number) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, n))
const round = (n: number, step: number) => Number(n.toFixed((String(step).split(".")[1] ?? "").length))

/** A number with a minus and a plus button. The arrow keys step it, Page Up and Page Down step it by ten. */
function NumberField({ className, value, defaultValue = 0, onValueChange, min, max, step = 1, unit, label, decrementLabel = "Decrease", incrementLabel = "Increase", disabled, ...props }: NumberFieldProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner
  const [draft, setDraft] = React.useState<string | null>(null)
  const set = (n: number) => { const v = round(clamp(n, min, max), step); if (value === undefined) setInner(v); onValueChange?.(v) }
  const commit = () => { if (draft === null) return; const n = Number(draft.replace(",", ".")); if (draft.trim() !== "" && Number.isFinite(n)) set(n); setDraft(null) }
  return (
    <div data-slot="number-field" data-disabled={disabled || undefined} className={cn("inline-flex h-(--control-height) items-center rounded-(--control-radius) border border-input bg-background shadow-xs focus-within:border-ring focus-within:ring-[3px] focus-within:ring-(--focus-ring) data-[disabled]:opacity-50", className)}>
      <Button type="button" variant="ghost" size="icon-sm" aria-label={decrementLabel} disabled={disabled || (min !== undefined && current <= min)} onClick={() => set(current - step)} className="ml-0.5"><MinusIcon /></Button>
      <input
        {...props} role="spinbutton" inputMode="decimal" autoComplete="off" aria-label={label} aria-valuenow={current} aria-valuemin={min} aria-valuemax={max} disabled={disabled}
        value={draft ?? String(current)} onChange={(e) => setDraft(e.target.value)} onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") { commit() }
          else if (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === "PageUp" || e.key === "PageDown") {
            e.preventDefault(); setDraft(null)
            const dir = e.key === "ArrowUp" || e.key === "PageUp" ? 1 : -1
            set(current + dir * step * (e.key.startsWith("Page") ? 10 : 1))
          } else if (e.key === "Home" && min !== undefined) { e.preventDefault(); setDraft(null); set(min) }
          else if (e.key === "End" && max !== undefined) { e.preventDefault(); setDraft(null); set(max) }
        }}
        className="h-full w-14 min-w-0 bg-transparent text-center text-sm tabular-nums outline-none"
      />
      {unit && <span aria-hidden className="-ml-1 pr-1 text-sm text-muted-foreground">{unit}</span>}
      <Button type="button" variant="ghost" size="icon-sm" aria-label={incrementLabel} disabled={disabled || (max !== undefined && current >= max)} onClick={() => set(current + step)} className="mr-0.5"><PlusIcon /></Button>
    </div>
  )
}

export { NumberField, type NumberFieldProps }
