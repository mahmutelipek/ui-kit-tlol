import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"
import { badgeStyle, type BadgeColor } from "@/lib/badge-colors"

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden border border-transparent font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-(--focus-ring) aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a&]:hover:bg-primary-hover",
        secondary:
          "bg-secondary text-secondary-foreground [a&]:hover:bg-secondary-hover",
        destructive:
          "bg-destructive text-white focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40 [a&]:hover:bg-destructive/90",
        outline:
          "border-border text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        ghost: "[a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        link: "text-primary underline-offset-4 [a&]:hover:underline",
      },
      size: {
        sm: "h-5 px-1.5 text-[11px] [&>svg]:size-2.5",
        md: "h-(--dim-badge-height) px-(--dim-badge-padding-x) text-(length:--dim-badge-font-size) [&>svg]:size-3",
        lg: "h-7 gap-1.5 px-3 text-sm [&>svg]:size-3.5",
      },
      shape: {
        pill: "rounded-full",
        square: "rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      shape: "pill",
    },
  }
)

const appearances = {
  solid: "border-transparent bg-(--b-solid) text-(--b-solid-on)",
  subtle: "border-transparent bg-(--b-subtle) text-(--b-subtle-text)",
  outline: "border-(--b-line) bg-background text-(--b-subtle-text)",
}

type BadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    asChild?: boolean
    /** color from the badge pool (src/lib/badge-colors.ts); replaces `variant` */
    color?: BadgeColor
    appearance?: keyof typeof appearances
    /** small colored dot before the label */
    dot?: boolean
    /** shows a remove button and calls this when it is pressed */
    onRemove?: () => void
    removeLabel?: string
  }

function Badge({
  className,
  variant = "default",
  size,
  shape,
  color,
  appearance = "subtle",
  dot = false,
  onRemove,
  removeLabel = "Remove",
  asChild = false,
  style,
  children,
  ...props
}: BadgeProps) {
  const Comp = asChild ? Slot.Root : "span"
  const colored = color !== undefined

  return (
    <Comp
      data-slot="badge"
      data-variant={colored ? undefined : variant}
      data-color={color}
      data-appearance={colored ? appearance : undefined}
      style={colored ? ({ ...badgeStyle(color), ...style } as React.CSSProperties) : style}
      className={cn(
        badgeVariants({ variant: colored ? null : variant, size, shape }),
        colored && appearances[appearance],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden
          className={cn("size-1.5 shrink-0 rounded-full", colored && appearance !== "solid" ? "bg-(--b-solid)" : "bg-current")}
        />
      )}
      {children}
      {onRemove && (
        <button
          type="button"
          aria-label={removeLabel}
          onClick={onRemove}
          className="-mr-1 ml-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full opacity-70 transition-opacity outline-none hover:opacity-100 focus-visible:ring-2 focus-visible:ring-current"
        >
          <X className="size-3" />
        </button>
      )}
    </Comp>
  )
}

export { Badge, badgeVariants }
