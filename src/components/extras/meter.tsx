import * as React from "react"
import { cn } from "@/lib/utils"

type MeterProps = Omit<React.ComponentProps<"div">, "children"> & {
  value: number
  min?: number
  max?: number
  /** Name of the meter, such as "Storage". */
  label: string
  /** The value in words for screen readers, such as "7 GB of 10 GB". */
  valueText?: string
  /** Where the bar turns from good to warning and to danger, as a part of the whole between 0 and 1. */
  thresholds?: { warning: number; danger: number }
  /** Shows the label and the value above the bar. */
  showLabel?: boolean
}

/** How much of a limit is used. It is a meter, not a progress bar: the value is a level and does not move toward an end. */
function Meter({ className, value, min = 0, max = 100, label, valueText, thresholds = { warning: 0.75, danger: 0.9 }, showLabel = true, ...props }: MeterProps) {
  const part = max === min ? 0 : Math.min(1, Math.max(0, (value - min) / (max - min)))
  const tone = part >= thresholds.danger ? "danger" : part >= thresholds.warning ? "warning" : "good"
  const text = valueText ?? `${Math.round(part * 100)}%`
  return (
    <div data-slot="meter" data-tone={tone} className={cn("flex w-full flex-col gap-1.5", className)} {...props}>
      {showLabel && <div className="flex items-baseline justify-between gap-2 text-sm"><span className="font-medium">{label}</span><span className="text-muted-foreground tabular-nums">{text}</span></div>}
      <div role="meter" aria-label={label} aria-valuemin={min} aria-valuemax={max} aria-valuenow={value} aria-valuetext={text} className="h-2 w-full overflow-hidden rounded-full bg-muted">
        <div className={cn("h-full rounded-full transition-[width]", tone === "danger" ? "bg-(--feedback-error-text)" : tone === "warning" ? "bg-(--feedback-warning-text)" : "bg-(--feedback-success-text)")} style={{ width: `${part * 100}%` }} />
      </div>
    </div>
  )
}

export { Meter, type MeterProps }
