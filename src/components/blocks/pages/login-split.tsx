import * as React from "react"
import { cn } from "@/lib/utils"
import { LoginForm } from "@/components/blocks/login-form"

type LoginSplitProps = Omit<React.ComponentProps<"div">, "title"> & {
  logo?: React.ReactNode
  /** The picture on the right. It is hidden on narrow screens. */
  image?: { src: string; alt?: string }
  /** Replaces the picture with your own content, such as a quote or a slideshow. */
  aside?: React.ReactNode
  form?: React.ComponentProps<typeof LoginForm>
}

/** Sign in on the left, a picture on the right. The two columns appear when the page is wide enough. */
function LoginSplit({ className, logo, image, aside, form, ...props }: LoginSplitProps) {
  return (
    <div data-slot="login-split" className={cn("@container h-full w-full", className)} {...props}>
      <div className="grid h-full min-h-0 @2xl:grid-cols-2">
      <div className="flex flex-col gap-6 p-6 @md:p-10">
        {logo && <div className="flex items-center gap-2 font-semibold">{logo}</div>}
        <div className="flex flex-1 items-center justify-center">
          <LoginForm className="max-w-xs border-0 bg-transparent py-0 shadow-none" {...form} />
        </div>
      </div>
      <div className="relative hidden bg-muted @2xl:block">
        {aside ?? (image && <img src={image.src} alt={image.alt ?? ""} className="absolute inset-0 size-full object-cover" />)}
      </div>
      </div>
    </div>
  )
}

export { LoginSplit }
