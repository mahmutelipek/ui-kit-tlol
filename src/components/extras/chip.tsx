import * as React from "react"
import { XIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type ChipProps = Omit<React.ComponentProps<"span">, "onClick"> & {
  icon?: React.ReactNode
  /** With it the chip shows a remove button. */
  onRemove?: () => void
  /** The words of the remove button, such as "Remove Design". */
  removeLabel?: string
  disabled?: boolean
}

/** A small token for a filter or a choice. */
function Chip({ className, children, icon, onRemove, removeLabel = "Remove", disabled, ...props }: ChipProps) {
  return (
    <span data-slot="chip" data-disabled={disabled || undefined} className={cn("inline-flex h-7 max-w-full items-center gap-1.5 rounded-full border bg-secondary pr-1 pl-3 text-sm text-secondary-foreground data-[disabled]:opacity-50 [&_svg]:size-3.5", !onRemove && "pr-3", icon && "pl-2", className)} {...props}>
      {icon}
      <span className="truncate">{children}</span>
      {onRemove && (
        <button type="button" disabled={disabled} aria-label={removeLabel} onClick={onRemove} className="inline-flex size-5 items-center justify-center rounded-full text-muted-foreground outline-none hover:bg-foreground/10 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-(--focus-ring) disabled:pointer-events-none">
          <XIcon aria-hidden />
        </button>
      )}
    </span>
  )
}

export { Chip, type ChipProps }
