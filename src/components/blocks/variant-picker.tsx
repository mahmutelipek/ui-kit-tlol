import * as React from "react"
import { cn } from "@/lib/utils"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Price } from "@/components/blocks/price"

type VariantOption = {
  value: string
  label: string
  description?: string
  price?: { amount: number; compareAt?: number; currency?: string }
  disabled?: boolean
}

type VariantPickerProps = Omit<React.ComponentProps<typeof RadioGroup>, "onChange"> & {
  options: VariantOption[]
  /** Visible name of the choice, such as "Ticket type". It is also the accessible name. */
  label: string
  /** cards: radio with description and price. chips: short labels such as sizes or dates. */
  appearance?: "cards" | "chips"
  onValueChange?: (value: string) => void
}

/** Pick one variant of a product: ticket type, date slot, size. Built on the radio group, so the arrow keys work. */
function VariantPicker({ className, options, label, appearance = "cards", ...props }: VariantPickerProps) {
  const id = React.useId()
  return (
    <div className="flex flex-col gap-2">
      <span id={id} className="text-sm font-medium">{label}</span>
      <RadioGroup data-slot="variant-picker" aria-labelledby={id} className={cn(appearance === "chips" ? "flex flex-wrap gap-2" : "grid gap-2", className)} {...props}>
        {options.map((o) => (
          <label
            key={o.value}
            aria-disabled={o.disabled || undefined}
            className={cn(
              "flex cursor-pointer items-center gap-3 rounded-lg border bg-card text-sm transition-colors has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50",
              "hover:bg-accent has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:ring-1 has-[[data-state=checked]]:ring-primary has-focus-visible:ring-[3px] has-focus-visible:ring-(--focus-ring)",
              appearance === "chips" ? "min-h-9 px-3 py-1.5 font-medium" : "px-4 py-3"
            )}
          >
            <RadioGroupItem value={o.value} disabled={o.disabled} className={appearance === "chips" ? "sr-only" : undefined} />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-medium">{o.label}</span>
              {o.description && appearance === "cards" && <span className="text-xs text-muted-foreground">{o.description}</span>}
            </span>
            {o.price && appearance === "cards" && <Price {...o.price} size="sm" showDiscount={false} />}
          </label>
        ))}
      </RadioGroup>
    </div>
  )
}

export { VariantPicker, type VariantOption, type VariantPickerProps }
