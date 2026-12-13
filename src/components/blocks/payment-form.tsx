import * as React from "react"
import { LockIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type PaymentMethod = {
  id: string
  label: string
  /** "card" shows the card fields. Any other kind shows `notice` and sends the person away to pay. */
  kind?: "card" | "redirect"
  notice?: React.ReactNode
}

type Consent = { id: string; label: React.ReactNode; required?: boolean }

type PaymentFormProps = Omit<React.ComponentProps<"form">, "title" | "onChange"> & {
  methods: PaymentMethod[]
  method?: string
  onMethodChange?: (id: string) => void
  consents?: Consent[]
  errors?: Record<string, string>
  secureNote?: string
  labels?: { name?: string; number?: string; expiry?: string; cvc?: string; expiryPlaceholder?: string }
}

/**
 * Pay by card, or choose another method. It only collects the values and holds no card data of its own:
 * hand the fields to your payment provider's hosted fields in a real shop.
 */
function PaymentForm({ className, methods, method, onMethodChange, consents = [], errors = {}, secureNote = "Your payment is encrypted", labels = {}, ...props }: PaymentFormProps) {
  const uid = React.useId()
  const L = { name: "Name on card", number: "Card number", expiry: "Expiry date", cvc: "Security code", expiryPlaceholder: "MM / YY", ...labels }
  const [inner, setInner] = React.useState(methods[0]?.id)
  const current = method ?? inner
  const f = (name: string, label: string, p: React.ComponentProps<typeof Input>) => (
    <Field data-invalid={!!errors[name] || undefined}>
      <FieldLabel htmlFor={`${uid}-${name}`}>{label}</FieldLabel>
      <Input id={`${uid}-${name}`} name={name} aria-invalid={!!errors[name] || undefined} aria-describedby={errors[name] ? `${uid}-${name}-e` : undefined} {...p} />
      {errors[name] && <FieldError id={`${uid}-${name}-e`}>{errors[name]}</FieldError>}
    </Field>
  )
  return (
    <form data-slot="payment-form" noValidate className={cn("flex flex-col gap-4", className)} {...props}>
      <Tabs value={current} onValueChange={(v) => { setInner(v); onMethodChange?.(v) }}>
        <TabsList className="w-full">{methods.map((m) => <TabsTrigger key={m.id} value={m.id}>{m.label}</TabsTrigger>)}</TabsList>
        {methods.map((m) => (
          <TabsContent key={m.id} value={m.id} className="mt-4">
            {m.kind === "redirect"
              ? <div className="rounded-lg border bg-muted/50 p-4 text-sm">{m.notice}</div>
              : (
                <FieldGroup>
                  <p className="flex items-center gap-1.5 rounded-lg bg-(--feedback-success-subtle) px-3 py-2 text-xs font-medium text-(--feedback-success-text)"><LockIcon className="size-3.5" />{secureNote}</p>
                  {f("cardName", L.name, { autoComplete: "cc-name" })}
                  {f("cardNumber", L.number, { autoComplete: "cc-number", inputMode: "numeric", placeholder: "0000 0000 0000 0000" })}
                  <div className="grid grid-cols-2 gap-4">
                    {f("cardExpiry", L.expiry, { autoComplete: "cc-exp", inputMode: "numeric", placeholder: L.expiryPlaceholder })}
                    {f("cardCvc", L.cvc, { autoComplete: "cc-csc", inputMode: "numeric", placeholder: "123" })}
                  </div>
                </FieldGroup>
              )}
          </TabsContent>
        ))}
      </Tabs>
      {consents.length > 0 && (
        <div className="flex flex-col gap-3">
          {consents.map((c) => (
            <div key={c.id} className="flex items-start gap-2.5">
              <Checkbox id={`${uid}-${c.id}`} name={c.id} required={c.required} aria-invalid={!!errors[c.id] || undefined} className="mt-0.5" />
              <div className="flex flex-col gap-1">
                <Label htmlFor={`${uid}-${c.id}`} className="text-sm leading-snug font-normal">{c.label}</Label>
                {errors[c.id] && <FieldError>{errors[c.id]}</FieldError>}
              </div>
            </div>
          ))}
        </div>
      )}
      {props.children}
    </form>
  )
}

export { PaymentForm, type PaymentMethod, type Consent, type PaymentFormProps }
