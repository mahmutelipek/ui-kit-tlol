import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Field, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

type Guest = {
  /** Stable id. The input names are `<id>.firstName`, `<id>.lastName`, `<id>.birthDate` and `<id>.gender`. */
  id: string
  /** For example "Adult 1 (12+)" or "Child 1 (4-11)". */
  label: string
  description?: string
}

type GuestFormProps = Omit<React.ComponentProps<"form">, "title"> & {
  guests: Guest[]
  /** Error text keyed by `<guest id>.<field>`. */
  errors?: Record<string, string>
  genders?: { value: string; label: string }[]
  labels?: { firstName?: string; lastName?: string; birthDate?: string; gender?: string }
}

const defaultGenders = [{ value: "female", label: "Female" }, { value: "male", label: "Male" }, { value: "other", label: "Prefer not to say" }]

/** One card per visitor: name, date of birth and gender. The list of guests comes from the tickets in the cart. */
function GuestForm({ className, guests, errors = {}, genders = defaultGenders, labels = {}, ...props }: GuestFormProps) {
  const uid = React.useId()
  const L = { firstName: "First name", lastName: "Last name", birthDate: "Date of birth", gender: "Gender", ...labels }
  return (
    <form data-slot="guest-form" noValidate className={cn("flex flex-col gap-4", className)} {...props}>
      {guests.map((g) => {
        const err = (f: string) => errors[`${g.id}.${f}`]
        const text = (f: "firstName" | "lastName", label: string) => (
          <Field data-invalid={!!err(f) || undefined}>
            <FieldLabel htmlFor={`${uid}-${g.id}-${f}`}>{label}</FieldLabel>
            <Input id={`${uid}-${g.id}-${f}`} name={`${g.id}.${f}`} aria-invalid={!!err(f) || undefined} aria-describedby={err(f) ? `${uid}-${g.id}-${f}-e` : undefined} />
            {err(f) && <FieldError id={`${uid}-${g.id}-${f}-e`}>{err(f)}</FieldError>}
          </Field>
        )
        return (
          <Card key={g.id} className="@container">
            <CardHeader><CardTitle>{g.label}</CardTitle>{g.description && <CardDescription>{g.description}</CardDescription>}</CardHeader>
            <CardContent>
              <FieldGroup>
                <div className="grid gap-4 @md:grid-cols-2">{text("firstName", L.firstName)}{text("lastName", L.lastName)}</div>
                <Field data-invalid={!!err("birthDate") || undefined}>
                  <FieldLabel htmlFor={`${uid}-${g.id}-birthDate`}>{L.birthDate}</FieldLabel>
                  <Input id={`${uid}-${g.id}-birthDate`} name={`${g.id}.birthDate`} type="date" aria-invalid={!!err("birthDate") || undefined} />
                  {err("birthDate") && <FieldError>{err("birthDate")}</FieldError>}
                </Field>
                <FieldSet>
                  <FieldLegend variant="label">{L.gender}</FieldLegend>
                  <RadioGroup name={`${g.id}.gender`} className="flex flex-wrap gap-x-6 gap-y-2">
                    {genders.map((o) => (
                      <div key={o.value} className="flex items-center gap-2">
                        <RadioGroupItem id={`${uid}-${g.id}-g-${o.value}`} value={o.value} />
                        <Label htmlFor={`${uid}-${g.id}-g-${o.value}`}>{o.label}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </FieldSet>
              </FieldGroup>
            </CardContent>
          </Card>
        )
      })}
      {props.children}
    </form>
  )
}

export { GuestForm, type Guest, type GuestFormProps }
