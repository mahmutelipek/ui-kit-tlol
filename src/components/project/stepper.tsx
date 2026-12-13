import * as React from "react"
import { CheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type Step = { label: string; description?: string }

/** Progress through a flow such as checkout. `current` is the zero-based index of the active step. */
function Stepper({ steps, current, className, ...props }: React.ComponentProps<"ol"> & { steps: Step[]; current: number }) {
  return (
    <ol data-slot="stepper" className={cn("flex w-full items-start", className)} {...props}>
      {steps.map((s, i) => {
        const status = i < current ? "complete" : i === current ? "current" : "upcoming"
        return (
          <li key={s.label} data-status={status} aria-current={status === "current" ? "step" : undefined} className="group relative flex flex-1 flex-col items-center gap-2 text-center">
            {i > 0 && (
              <span aria-hidden className={cn("absolute top-4 right-1/2 h-0.5 w-full -translate-y-1/2", i <= current ? "bg-primary" : "bg-border")} />
            )}
            <span
              className={cn(
                "relative z-10 flex size-8 items-center justify-center rounded-full border-2 text-sm font-semibold",
                status === "complete" && "border-primary bg-primary text-primary-foreground",
                status === "current" && "border-primary bg-background text-primary",
                status === "upcoming" && "border-border bg-background text-muted-foreground"
              )}
            >
              {status === "complete" ? <CheckIcon className="size-4" /> : i + 1}
            </span>
            <span className="flex flex-col px-1">
              <span className={cn("text-sm font-medium", status === "upcoming" && "text-muted-foreground")}>{s.label}</span>
              {s.description && <span className="text-xs text-muted-foreground">{s.description}</span>}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

export { Stepper }
export type { Step }
