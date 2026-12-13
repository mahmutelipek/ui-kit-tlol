import * as React from "react"
import { cn } from "@/lib/utils"
import { SignupForm } from "@/components/blocks/signup-form"

type SignupPageProps = Omit<React.ComponentProps<"div">, "title"> & {
  logo?: React.ReactNode
  legal?: React.ReactNode
  /** Everything else goes to the signup form: title, errors, labels, providers, footer, onSubmit ... */
  form?: React.ComponentProps<typeof SignupForm>
}

/** A sign up page: your logo and one card, centered on a muted background. */
function SignupPage({ className, logo, legal, form, ...props }: SignupPageProps) {
  return (
    <div data-slot="signup-page" className={cn("@container flex min-h-full w-full flex-col items-center justify-center gap-6 bg-muted p-6 @md:p-10", className)} {...props}>
      {logo && <div className="flex items-center gap-2 text-lg font-semibold">{logo}</div>}
      <SignupForm className="max-w-sm" {...form} />
      {legal && <p className="max-w-sm text-center text-xs text-balance text-muted-foreground [&_a]:underline [&_a]:underline-offset-4">{legal}</p>}
    </div>
  )
}

export { SignupPage }
