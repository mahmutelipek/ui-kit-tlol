import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldError, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

type LoginFormProps = Omit<React.ComponentProps<"form">, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  /** One line for the form as a whole, such as "Wrong email or password". */
  error?: string
  errors?: { email?: string; password?: string }
  submitLabel?: string
  /** Replaces the field labels, for translation. */
  labels?: { email?: string; password?: string }
  loading?: boolean
  forgotHref?: string
  forgotLabel?: string
  /** Sign in with Google or Apple. Shown above the form, under a divider. */
  providers?: React.ReactNode
  providersDivider?: string
  /** A line under the card, such as a link to sign up. */
  footer?: React.ReactNode
}

/** Email and password sign in. */
function LoginForm({ className, title = "Sign in", description, error, errors = {}, submitLabel = "Sign in", labels = {}, loading, forgotHref, forgotLabel = "Forgot password?", providers, providersDivider = "Or continue with email", footer, ...props }: LoginFormProps) {
  const uid = React.useId()
  return (
    <Card data-slot="login-form" className={cn("w-full max-w-sm", className)}>
      <CardHeader><CardTitle className="text-xl">{title}</CardTitle>{description && <CardDescription>{description}</CardDescription>}</CardHeader>
      <form noValidate {...props}>
        <CardContent>
          <FieldGroup>
            {providers}
            {providers && <FieldSeparator>{providersDivider}</FieldSeparator>}
            {error && <p role="alert" className="rounded-md border border-(--feedback-error-border) bg-(--feedback-error-subtle) px-3 py-2 text-sm text-(--feedback-error-text)">{error}</p>}
            <Field data-invalid={!!errors.email || undefined}>
              <FieldLabel htmlFor={`${uid}-email`}>{labels.email ?? "Email"}</FieldLabel>
              <Input id={`${uid}-email`} name="email" type="email" autoComplete="email" aria-invalid={!!errors.email || undefined} />
              {errors.email && <FieldError>{errors.email}</FieldError>}
            </Field>
            <Field data-invalid={!!errors.password || undefined}>
              <div className="flex items-center">
                <FieldLabel htmlFor={`${uid}-password`}>{labels.password ?? "Password"}</FieldLabel>
                {forgotHref && <a href={forgotHref} className="ml-auto rounded-sm text-sm underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-(--focus-ring)">{forgotLabel}</a>}
              </div>
              <Input id={`${uid}-password`} name="password" type="password" autoComplete="current-password" aria-invalid={!!errors.password || undefined} />
              {errors.password && <FieldError>{errors.password}</FieldError>}
            </Field>
            <Button type="submit" loading={loading}>{submitLabel}</Button>
          </FieldGroup>
        </CardContent>
      </form>
      {footer && <CardFooter className="justify-center text-sm text-muted-foreground">{footer}</CardFooter>}
    </Card>
  )
}

export { LoginForm }
