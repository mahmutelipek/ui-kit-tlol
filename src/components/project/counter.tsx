import * as React from "react"
import { MinusIcon, PlusIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type CounterProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> & {
  value?: number
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  onValueChange?: (value: number) => void
  size?: "sm" | "default"
  disabled?: boolean
  /** Accessible names of the two buttons. */
  decreaseLabel?: string
  increaseLabel?: string
}

/** A number with a minus and a plus button, for ticket and guest quantities. */
function Counter({
  className, value, defaultValue = 0, min = 0, max = 99, step = 1, onValueChange, size = "default",
  disabled, decreaseLabel = "Decrease", increaseLabel = "Increase", ...props
}: CounterProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner
  const set = (n: number) => {
    const next = Math.min(max, Math.max(min, n))
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }
  const btn = size === "sm" ? "icon-sm" : "icon"
  return (
    <div role="group" data-slot="counter" data-size={size} className={cn("inline-flex items-center gap-3", className)} {...props}>
      <Button type="button" variant="outline" size={btn} className="rounded-full" aria-label={decreaseLabel} disabled={disabled || current <= min} onClick={() => set(current - step)}>
        <MinusIcon />
      </Button>
      <span aria-live="polite" aria-atomic="true" className={cn("min-w-8 text-center font-semibold tabular-nums", disabled && "opacity-50", size === "sm" ? "text-sm" : "text-base")}>
        {current}
      </span>
      <Button type="button" variant="outline" size={btn} className="rounded-full" aria-label={increaseLabel} disabled={disabled || current >= max} onClick={() => set(current + step)}>
        <PlusIcon />
      </Button>
    </div>
  )
}

export { Counter, type CounterProps }
