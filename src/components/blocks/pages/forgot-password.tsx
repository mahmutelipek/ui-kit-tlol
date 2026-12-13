import * as React from "react"
import { CircleCheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

type ForgotPasswordProps = Omit<React.ComponentProps<"div">, "title" | "onSubmit"> & {
  logo?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  onSubmit: (email: string) => void
  /** Set when the email was sent: the form is replaced by a message. */
  sent?: boolean
  sentTitle?: string
  sentDescription?: string
  error?: string
  loading?: boolean
  emailLabel?: string
  submitLabel?: string
  backLabel?: string
  backHref?: string
}

/** Ask for the email address and send a link to reset the password. */
function ForgotPassword({
  className, logo, title = "Reset your password", description = "Enter your email and we send you a link.", onSubmit, sent, sentTitle = "Check your email",
  sentDescription = "If an account exists for this address, the link is on its way.", error, loading, emailLabel = "Email", submitLabel = "Send the link", backLabel = "Back to sign in", backHref = "#", ...props
}: ForgotPasswordProps) {
  const id = React.useId()
  return (
    <div data-slot="forgot-password" className={cn("@container flex min-h-full w-full flex-col items-center justify-center gap-6 bg-muted p-6", className)} {...props}>
      {logo && <div className="flex items-center gap-2 text-lg font-semibold">{logo}</div>}
      <Card className="w-full max-w-sm">
        <CardHeader><CardTitle className="text-xl">{title}</CardTitle><CardDescription>{description}</CardDescription></CardHeader>
        <CardContent>
          {sent ? (
            <Alert variant="success"><CircleCheckIcon /><AlertTitle>{sentTitle}</AlertTitle><AlertDescription>{sentDescription}</AlertDescription></Alert>
          ) : (
            <form noValidate className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); onSubmit(String(new FormData(e.currentTarget).get("email") ?? "")) }}>
              <Field data-invalid={!!error || undefined}>
                <FieldLabel htmlFor={id}>{emailLabel}</FieldLabel>
                <Input id={id} name="email" type="email" autoComplete="email" aria-invalid={!!error || undefined} />
                {error && <FieldError>{error}</FieldError>}
              </Field>
              <Button type="submit" loading={loading}>{submitLabel}</Button>
            </form>
          )}
        </CardContent>
        <CardFooter className="justify-center"><a href={backHref} className="rounded-sm text-sm underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-(--focus-ring)">{backLabel}</a></CardFooter>
      </Card>
    </div>
  )
}

export { ForgotPassword }
