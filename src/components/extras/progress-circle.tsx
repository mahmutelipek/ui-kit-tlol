import * as React from "react"
import { cn } from "@/lib/utils"

type ProgressCircleProps = Omit<React.ComponentProps<"div">, "children"> & {
  value: number
  max?: number
  /** Diameter in pixels. */
  size?: number
  strokeWidth?: number
  /** Accessible name. */
  label: string
  /** Content in the middle. By default the percentage. */
  children?: React.ReactNode
}

/** A ring that fills as the value grows. */
function ProgressCircle({ className, value, max = 100, size = 64, strokeWidth = 6, label, children, ...props }: ProgressCircleProps) {
  const pct = Math.max(0, Math.min(1, value / max))
  const r = (size - strokeWidth) / 2
  const c = 2 * Math.PI * r
  return (
    <div data-slot="progress-circle" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.round(value)} className={cn("relative inline-flex items-center justify-center", className)} style={{ width: size, height: size }} {...props}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={strokeWidth} className="stroke-muted" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} className="stroke-primary transition-[stroke-dashoffset] duration-300" />
      </svg>
      <span className="absolute text-xs font-semibold tabular-nums">{children ?? `${Math.round(pct * 100)}%`}</span>
    </div>
  )
}

export { ProgressCircle, type ProgressCircleProps }
