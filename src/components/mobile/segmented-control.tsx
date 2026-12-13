import * as React from "react"
import { cn } from "@/lib/utils"

type SegmentedOption = { value: string; label: React.ReactNode; disabled?: boolean }

type SegmentedControlProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> & {
  options: SegmentedOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** The accessible name of the group. */
  label: string
  /** Fill the width, with equal segments. */
  fullWidth?: boolean
}

/** A pill with a few exclusive segments, like a tab strip for switching a view. It is a radio group, so the arrow keys work. */
function SegmentedControl({ className, options, value, defaultValue, onValueChange, label, fullWidth, ...props }: SegmentedControlProps) {
  const name = React.useId()
  const [inner, setInner] = React.useState(defaultValue ?? options[0]?.value)
  const current = value ?? inner
  return (
    <div data-slot="segmented-control" role="radiogroup" aria-label={label} className={cn("inline-flex rounded-lg bg-muted p-0.5", fullWidth && "flex w-full", className)} {...props}>
      {options.map((o) => (
        <label key={o.value} aria-disabled={o.disabled || undefined} className={cn("relative flex min-h-8 cursor-pointer items-center justify-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors select-none has-checked:bg-background has-checked:text-foreground has-checked:shadow-sm has-focus-visible:ring-[3px] has-focus-visible:ring-(--focus-ring) aria-disabled:cursor-not-allowed aria-disabled:opacity-50", fullWidth && "flex-1")}>
          <input type="radio" name={name} value={o.value} disabled={o.disabled} checked={current === o.value} onChange={() => { if (value === undefined) setInner(o.value); onValueChange?.(o.value) }} className="sr-only outline-none" />
          {o.label}
        </label>
      ))}
    </div>
  )
}

export { SegmentedControl, type SegmentedOption, type SegmentedControlProps }
