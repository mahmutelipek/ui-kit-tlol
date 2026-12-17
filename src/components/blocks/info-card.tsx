import * as React from "react"
import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"

type InfoCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** An icon, shown in a round tile. */
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  /** A button or a link after the text. */
  action?: React.ReactNode
}

/** A short fact or a privilege: an icon, a title and a line of text. For tips, benefits and highlights. */
function InfoCard({ className, icon, title, description, action, ...props }: InfoCardProps) {
  return (
    <Card data-slot="info-card" className={cn("flex-row items-start gap-3 p-4", className)} {...props}>
      {icon && <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground [&_svg]:size-5">{icon}</span>}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="m-0 text-sm font-semibold">{title}</h3>
        {description && <p className="m-0 text-sm text-muted-foreground">{description}</p>}
        {action && <div className="mt-1">{action}</div>}
      </div>
    </Card>
  )
}

export { InfoCard, type InfoCardProps }
