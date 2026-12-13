import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

type ContactFields = "firstName" | "lastName" | "email" | "phone"

type ContactFormProps = Omit<React.ComponentProps<"form">, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  /** Error text per field. A field with an error is marked invalid. */
  errors?: Partial<Record<ContactFields, string>>
  defaultValues?: Partial<Record<ContactFields, string>>
  labels?: Partial<Record<ContactFields, string>>
  /** Extra fields that go below the standard ones, such as country or date of birth. */
  children?: React.ReactNode
  /** Shows a submit button. Leave it out when a CheckoutBar submits the form by its id. */
  submitLabel?: string
}

const defaults: Record<ContactFields, string> = { firstName: "First name", lastName: "Last name", email: "Email", phone: "Phone" }

/** The person who buys: name, surname, email and phone. Every field has a `name`, so FormData reads it as it is. */
function ContactForm({ className, title, description, errors = {}, defaultValues = {}, labels = {}, children, submitLabel, ...props }: ContactFormProps) {
  const uid = React.useId()
  const field = (name: ContactFields, type = "text", autoComplete?: string) => (
    <Field key={name} data-invalid={!!errors[name] || undefined}>
      <FieldLabel htmlFor={`${uid}-${name}`}>{labels[name] ?? defaults[name]}</FieldLabel>
      <Input id={`${uid}-${name}`} name={name} type={type} autoComplete={autoComplete} defaultValue={defaultValues[name]} aria-invalid={!!errors[name] || undefined} aria-describedby={errors[name] ? `${uid}-${name}-error` : undefined} />
      {errors[name] && <FieldError id={`${uid}-${name}-error`}>{errors[name]}</FieldError>}
    </Field>
  )
  return (
    <form data-slot="contact-form" noValidate className={cn("flex flex-col gap-4", className)} {...props}>
      {(title || description) && (
        <div className="flex flex-col gap-1">
          {title && <h3 className="text-base font-semibold">{title}</h3>}
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
      )}
      <FieldGroup>
        <div className="grid gap-4 @md:grid-cols-2">{field("firstName", "text", "given-name")}{field("lastName", "text", "family-name")}</div>
        <div className="grid gap-4 @md:grid-cols-2">{field("email", "email", "email")}{field("phone", "tel", "tel")}</div>
        {children}
      </FieldGroup>
      {submitLabel && <Button type="submit" className="self-start">{submitLabel}</Button>}
    </form>
  )
}

export { ContactForm, type ContactFields, type ContactFormProps }
