import * as React from "react"
import { cn } from "@/lib/utils"
import { SignupForm } from "@/components/blocks/signup-form"

type SignupSplitProps = Omit<React.ComponentProps<"div">, "title"> & {
  logo?: React.ReactNode
  image?: { src: string; alt?: string }
  aside?: React.ReactNode
  form?: React.ComponentProps<typeof SignupForm>
}

/** Sign up on the left, a picture on the right. */
function SignupSplit({ className, logo, image, aside, form, ...props }: SignupSplitProps) {
  return (
    <div data-slot="signup-split" className={cn("@container h-full w-full", className)} {...props}>
      <div className="grid h-full min-h-0 @2xl:grid-cols-2">
      <div className="relative hidden bg-muted @2xl:block">
        {aside ?? (image && <img src={image.src} alt={image.alt ?? ""} className="absolute inset-0 size-full object-cover" />)}
      </div>
      <div className="flex flex-col gap-6 p-6 @md:p-10">
        {logo && <div className="flex items-center gap-2 font-semibold @2xl:justify-end">{logo}</div>}
        <div className="flex flex-1 items-center justify-center">
          <SignupForm className="max-w-xs border-0 bg-transparent py-0 shadow-none" {...form} />
        </div>
      </div>
      </div>
    </div>
  )
}

export { SignupSplit }
