import * as React from "react"
import { cn } from "@/lib/utils"

type TimeFieldProps = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange"> & {
  /** A time as `HH:mm` on the 24 hour clock. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Name of the field, such as "Start time". */
  label: string
  hourLabel?: string
  minuteLabel?: string
  disabled?: boolean
}

const pad = (n: number) => String(n).padStart(2, "0")
const parse = (v: string) => { const [h, m] = v.split(":").map(Number); return { h: Number.isFinite(h) ? h : 0, m: Number.isFinite(m) ? m : 0 } }

/** A time that is typed segment by segment: type digits or press the arrow keys on the hour and the minute. */
function TimeField({ className, value, defaultValue = "09:00", onValueChange, label, hourLabel = "Hour", minuteLabel = "Minute", disabled, ...props }: TimeFieldProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const { h, m } = parse(value ?? inner)
  const buffer = React.useRef("")
  const set = (nh: number, nm: number) => { const v = `${pad(nh)}:${pad(nm)}`; if (value === undefined) setInner(v); onValueChange?.(v) }
  const seg = (kind: "h" | "m", name: string) => {
    const max = kind === "h" ? 23 : 59
    const cur = kind === "h" ? h : m
    const put = (n: number) => (kind === "h" ? set(n, m) : set(h, n))
    return (
      <span
        role="spinbutton" tabIndex={disabled ? -1 : 0} aria-label={name} aria-valuemin={0} aria-valuemax={max} aria-valuenow={cur} aria-valuetext={pad(cur)} aria-disabled={disabled || undefined}
        onBlur={() => { buffer.current = "" }}
        onKeyDown={(e) => {
          if (disabled) return
          if (e.key === "ArrowUp") { e.preventDefault(); put(cur >= max ? 0 : cur + 1) }
          else if (e.key === "ArrowDown") { e.preventDefault(); put(cur <= 0 ? max : cur - 1) }
          else if (e.key === "Backspace" || e.key === "Delete") { e.preventDefault(); buffer.current = ""; put(0) }
          else if (/^[0-9]$/.test(e.key)) {
            e.preventDefault()
            const next = (buffer.current + e.key).slice(-2)
            const n = Number(next)
            if (n > max) { buffer.current = e.key; put(Number(e.key)) } else { buffer.current = next; put(n) }
            if (buffer.current.length === 2 || Number(buffer.current) * 10 > max) {
              buffer.current = ""
              if (kind === "h") (e.currentTarget.nextElementSibling?.nextElementSibling as HTMLElement | null)?.focus()
            }
          }
        }}
        className="rounded-sm px-1 text-sm tabular-nums outline-none focus:bg-primary focus:text-primary-foreground"
      >{pad(cur)}</span>
    )
  }
  return (
    <div data-slot="time-field" role="group" aria-label={label} data-disabled={disabled || undefined} className={cn("inline-flex h-(--control-height) items-center rounded-(--control-radius) border border-input bg-background px-2 shadow-xs focus-within:border-ring focus-within:ring-[3px] focus-within:ring-(--focus-ring) data-[disabled]:opacity-50", className)} {...props}>
      {seg("h", hourLabel)}<span aria-hidden className="text-muted-foreground">:</span>{seg("m", minuteLabel)}
    </div>
  )
}

export { TimeField, type TimeFieldProps }
