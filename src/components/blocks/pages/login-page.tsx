import * as React from "react"
import { cn } from "@/lib/utils"
import { LoginForm } from "@/components/blocks/login-form"

type LoginPageProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Your logo. It sits above the card. */
  logo?: React.ReactNode
  /** A line under the card, such as the terms. */
  legal?: React.ReactNode
  /** Everything else goes to the login form: title, errors, labels, providers, footer, onSubmit ... */
  form?: React.ComponentProps<typeof LoginForm>
}

/** A sign in page: your logo and one card, centered on a muted background. */
function LoginPage({ className, logo, legal, form, ...props }: LoginPageProps) {
  return (
    <div data-slot="login-page" className={cn("@container flex min-h-full w-full flex-col items-center justify-center gap-6 bg-muted p-6 @md:p-10", className)} {...props}>
      {logo && <div className="flex items-center gap-2 text-lg font-semibold">{logo}</div>}
      <LoginForm className="max-w-sm" {...form} />
      {legal && <p className="max-w-sm text-center text-xs text-balance text-muted-foreground [&_a]:underline [&_a]:underline-offset-4">{legal}</p>}
    </div>
  )
}

export { LoginPage }
