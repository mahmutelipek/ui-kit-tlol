import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"

type AccountValues = { name: string; email: string; phone?: string }
type Preference = { id: string; label: string; description?: string; checked: boolean }

type AccountSettingsProps = Omit<React.ComponentProps<"div">, "title" | "onSubmit"> & {
  title?: React.ReactNode
  values: AccountValues
  errors?: Partial<Record<keyof AccountValues, string>>
  onSave: (values: AccountValues) => void
  saving?: boolean
  /** Switches such as newsletters or order mails. */
  preferences?: Preference[]
  onPreferenceChange?: (id: string, checked: boolean) => void
  /** A danger area at the end, such as deleting the account. Leave it out to hide the card. */
  danger?: { title: string; description: string; actionLabel: string; onAction: () => void }
  labels?: { profileTitle?: string; profileDescription?: string; name?: string; email?: string; phone?: string; save?: string; preferencesTitle?: string }
}

/** Account settings: profile fields with a save button, switches for preferences and a danger area. */
function AccountSettings({ className, title = "Account", values, errors = {}, onSave, saving, preferences, onPreferenceChange, danger, labels = {}, ...props }: AccountSettingsProps) {
  const l = { profileTitle: "Profile", profileDescription: "This is how we reach you.", name: "Name", email: "Email", phone: "Phone", save: "Save", preferencesTitle: "Notifications", ...labels }
  const id = React.useId()
  const field = (key: keyof AccountValues, label: string, type = "text", autoComplete?: string) => (
    <Field data-invalid={!!errors[key] || undefined}>
      <FieldLabel htmlFor={`${id}-${key}`}>{label}</FieldLabel>
      <Input id={`${id}-${key}`} name={key} type={type} autoComplete={autoComplete} defaultValue={values[key] ?? ""} aria-invalid={!!errors[key] || undefined} />
      {errors[key] && <FieldError>{errors[key]}</FieldError>}
    </Field>
  )
  return (
    <div data-slot="account-settings" className={cn("@container mx-auto flex w-full max-w-2xl flex-col gap-6 p-4 @md:p-6", className)} {...props}>
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <Card>
        <form noValidate onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); onSave({ name: String(f.get("name") ?? ""), email: String(f.get("email") ?? ""), phone: String(f.get("phone") ?? "") }) }}>
          <CardHeader><CardTitle>{l.profileTitle}</CardTitle><CardDescription>{l.profileDescription}</CardDescription></CardHeader>
          <CardContent className="py-6">
            <FieldGroup>
              {field("name", l.name, "text", "name")}
              {field("email", l.email, "email", "email")}
              {field("phone", l.phone, "tel", "tel")}
            </FieldGroup>
          </CardContent>
          <CardFooter className="justify-end"><Button type="submit" loading={saving}>{l.save}</Button></CardFooter>
        </form>
      </Card>
      {preferences && preferences.length > 0 && (
        <Card>
          <CardHeader><CardTitle>{l.preferencesTitle}</CardTitle></CardHeader>
          <CardContent>
            <FieldGroup>
              {preferences.map((p) => (
                <Field key={p.id} orientation="horizontal">
                  <FieldContent>
                    <FieldLabel htmlFor={`${id}-${p.id}`}>{p.label}</FieldLabel>
                    {p.description && <FieldDescription>{p.description}</FieldDescription>}
                  </FieldContent>
                  <Switch id={`${id}-${p.id}`} checked={p.checked} onCheckedChange={(v) => onPreferenceChange?.(p.id, v)} />
                </Field>
              ))}
            </FieldGroup>
          </CardContent>
        </Card>
      )}
      {danger && (
        <Card className="border-destructive/40">
          <CardHeader><CardTitle>{danger.title}</CardTitle><CardDescription>{danger.description}</CardDescription></CardHeader>
          <CardFooter className="justify-end"><Button variant="destructive" onClick={danger.onAction}>{danger.actionLabel}</Button></CardFooter>
        </Card>
      )}
    </div>
  )
}

export { AccountSettings, type AccountValues, type Preference }
