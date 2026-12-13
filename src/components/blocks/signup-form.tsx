import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type SignupFields = "firstName" | "lastName" | "email" | "password" | "terms"

type SignupFormProps = Omit<React.ComponentProps<"form">, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  errors?: Partial<Record<SignupFields, string>>
  submitLabel?: string
  /** Replaces the field labels, for translation. */
  labels?: Partial<Record<"firstName" | "lastName" | "email" | "password", string>>
  loading?: boolean
  /** The hint under the password field. */
  passwordHint?: string
  /** The text of the terms checkbox. Put the links to the terms in it. */
  termsLabel?: React.ReactNode
  providers?: React.ReactNode
  providersDivider?: string
  footer?: React.ReactNode
}

/** Create an account: name, email, password and the terms. */
function SignupForm({ className, title = "Create an account", description, errors = {}, submitLabel = "Create account", labels = {}, loading, passwordHint = "At least 8 characters", termsLabel = "I accept the terms of use", providers, providersDivider = "Or sign up with email", footer, ...props }: SignupFormProps) {
  const uid = React.useId()
  const text = (name: SignupFields, label: string, type: string, auto: string, hint?: string) => (
    <Field data-invalid={!!errors[name] || undefined}>
      <FieldLabel htmlFor={`${uid}-${name}`}>{label}</FieldLabel>
      <Input id={`${uid}-${name}`} name={name} type={type} autoComplete={auto} aria-invalid={!!errors[name] || undefined} />
      {hint && !errors[name] && <FieldDescription>{hint}</FieldDescription>}
      {errors[name] && <FieldError>{errors[name]}</FieldError>}
    </Field>
  )
  return (
    <Card data-slot="signup-form" className={cn("w-full max-w-sm @container", className)}>
      <CardHeader><CardTitle className="text-xl">{title}</CardTitle>{description && <CardDescription>{description}</CardDescription>}</CardHeader>
      <form noValidate {...props}>
        <CardContent>
          <FieldGroup>
            {providers}
            {providers && <FieldSeparator>{providersDivider}</FieldSeparator>}
            <div className="grid gap-4 @xs:grid-cols-2">{text("firstName", labels.firstName ?? "First name", "text", "given-name")}{text("lastName", labels.lastName ?? "Last name", "text", "family-name")}</div>
            {text("email", labels.email ?? "Email", "email", "email")}
            {text("password", labels.password ?? "Password", "password", "new-password", passwordHint)}
            <Field data-invalid={!!errors.terms || undefined}>
              <div className="flex items-start gap-2.5">
                <Checkbox id={`${uid}-terms`} name="terms" aria-invalid={!!errors.terms || undefined} className="mt-0.5" />
                <Label htmlFor={`${uid}-terms`} className="text-sm leading-snug font-normal">{termsLabel}</Label>
              </div>
              {errors.terms && <FieldError>{errors.terms}</FieldError>}
            </Field>
            <Button type="submit" loading={loading}>{submitLabel}</Button>
          </FieldGroup>
        </CardContent>
      </form>
      {footer && <CardFooter className="justify-center text-sm text-muted-foreground">{footer}</CardFooter>}
    </Card>
  )
}

export { SignupForm }
