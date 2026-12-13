import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

type CouponFormProps = Omit<React.ComponentProps<"form">, "onSubmit"> & {
  value: string
  onValueChange: (value: string) => void
  onApply: (code: string) => void
  onRemove?: () => void
  /** The code that is in use. The field becomes read-only and the button removes the code. */
  applied?: boolean
  error?: string
  loading?: boolean
  label?: string
  placeholder?: string
  applyLabel?: string
  removeLabel?: string
}

/** A promo code field with an apply button, an error line and an applied state. */
function CouponForm({ className, value, onValueChange, onApply, onRemove, applied, error, loading, label = "Coupon code", placeholder = "Code", applyLabel = "Apply", removeLabel = "Remove", ...props }: CouponFormProps) {
  const id = React.useId()
  return (
    <form data-slot="coupon-form" className={cn("flex flex-col gap-2", className)} noValidate onSubmit={(e) => { e.preventDefault(); if (!applied && value.trim()) onApply(value.trim()) }} {...props}>
      <Field data-invalid={!!error || undefined}>
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
        <div className="flex gap-2">
          <Input id={id} value={value} readOnly={applied} aria-invalid={!!error || undefined} aria-describedby={error ? `${id}-error` : undefined} placeholder={placeholder} autoComplete="off" onChange={(e) => onValueChange(e.target.value)} />
          {applied
            ? <Button type="button" variant="outline" onClick={onRemove}>{removeLabel}</Button>
            : <Button type="submit" variant="secondary" loading={loading} disabled={!value.trim()}>{applyLabel}</Button>}
        </div>
        {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
      </Field>
    </form>
  )
}

export { CouponForm, type CouponFormProps }
