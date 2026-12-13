import * as React from "react"
import { StarIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type RatingProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  max?: number
  /** Shows the stars only. No hover, no keys. */
  readOnly?: boolean
  size?: "sm" | "default" | "lg"
  /** Name of the group, such as "Rating". */
  label: string
  /** The words of one star for screen readers. `{n}` is the number of stars and `{max}` the most. */
  starLabel?: string
}

const dim = { sm: "size-4", default: "size-5", lg: "size-6" }

/** Stars to give or show a rating. In the input form it is a radio group, so the arrow keys work. */
function Rating({ className, value, defaultValue = 0, onValueChange, max = 5, readOnly, size = "default", label, starLabel = "{n} of {max}", ...props }: RatingProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const [hover, setHover] = React.useState(0)
  const current = value ?? inner
  const shown = hover || current
  const set = (n: number) => { if (value === undefined) setInner(n); onValueChange?.(n) }
  const stars = Array.from({ length: max }, (_, i) => i + 1)
  const text = (n: number) => starLabel.replace("{n}", String(n)).replace("{max}", String(max))
  if (readOnly) {
    return (
      <div data-slot="rating" role="img" aria-label={`${label}: ${text(current)}`} className={cn("inline-flex gap-0.5", className)} {...props}>
        {stars.map((n) => <StarIcon key={n} aria-hidden className={cn(dim[size], n <= current ? "fill-(--feedback-warning-text) text-(--feedback-warning-text)" : "text-muted-foreground/40")} />)}
      </div>
    )
  }
  return (
    <div data-slot="rating" role="radiogroup" aria-label={label} className={cn("inline-flex gap-0.5", className)} onMouseLeave={() => setHover(0)} {...props}>
      {stars.map((n) => (
        <label key={n} className="relative cursor-pointer rounded-sm has-focus-visible:ring-[3px] has-focus-visible:ring-(--focus-ring)" onMouseEnter={() => setHover(n)}>
          <input type="radio" className="sr-only outline-none" name={label} value={n} checked={current === n} aria-label={text(n)} onChange={() => set(n)} />
          <StarIcon aria-hidden className={cn(dim[size], "transition-colors", n <= shown ? "fill-(--feedback-warning-text) text-(--feedback-warning-text)" : "text-muted-foreground/40")} />
        </label>
      ))}
    </div>
  )
}

export { Rating, type RatingProps }
