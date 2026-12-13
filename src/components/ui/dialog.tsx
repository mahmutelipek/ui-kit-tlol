"use client"

import * as React from "react"
import { usePortalContainer } from "@/components/portal-container"
import { cn } from "@/lib/utils"
import { AlertTriangle, CheckCircle2, Info, XCircle, XIcon, type LucideIcon } from "lucide-react"
import { cva, type VariantProps } from "class-variance-authority"
import { Dialog as DialogPrimitive } from "radix-ui"

import { Button } from "@/components/ui/button"

function Dialog({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogTrigger({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

function DialogPortal({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" container={usePortalContainer()} {...props} />
}

function DialogClose({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-(--dialog-overlay) data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0",
        className
      )}
      {...props}
    />
  )
}

const dialogContentVariants = cva(
  "fixed z-50 flex flex-col gap-4 border-(length:--card-border-width) border-(--dialog-border) bg-(--dialog-bg) p-(--dialog-padding) shadow-[0_12px_32px_var(--dialog-shadow-color)] duration-200 outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0",
  {
    variants: {
      size: {
        xs: "w-full max-w-[calc(100%-2rem)] sm:max-w-xs",
        sm: "w-full max-w-[calc(100%-2rem)] sm:max-w-sm",
        md: "w-full max-w-[calc(100%-2rem)] sm:max-w-(--dialog-max-width)",
        lg: "w-full max-w-[calc(100%-2rem)] sm:max-w-2xl",
        xl: "w-full max-w-[calc(100%-2rem)] sm:max-w-4xl",
        full: "inset-4 h-[calc(100dvh-2rem)] w-auto max-w-none",
      },
      placement: {
        center: "left-[50%] max-h-[calc(100dvh-2rem)] rounded-(--dialog-radius) data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
        top: "left-[50%] max-h-[calc(100dvh-8rem)] rounded-(--dialog-radius) data-[state=closed]:slide-out-to-top-4 data-[state=open]:slide-in-from-top-4",
      },
    },
    compoundVariants: [
      { size: ["xs", "sm", "md", "lg", "xl"], placement: "center", class: "top-[50%] translate-x-[-50%] translate-y-[-50%]" },
      { size: ["xs", "sm", "md", "lg", "xl"], placement: "top", class: "top-[10vh] translate-x-[-50%]" },
      { size: "full", class: "rounded-(--dialog-radius)" },
    ],
    defaultVariants: { size: "md", placement: "center" },
  }
)

function DialogContent({
  className,
  children,
  showCloseButton = true,
  dismissible = true,
  size,
  placement,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> &
  VariantProps<typeof dialogContentVariants> & {
    showCloseButton?: boolean
    /** false: Escape and outside click do not close it (use for must-answer dialogs) */
    dismissible?: boolean
  }) {
  return (
    <DialogPortal data-slot="dialog-portal">
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        data-size={size ?? "md"}
        className={cn(dialogContentVariants({ size, placement }), className)}
        onEscapeKeyDown={dismissible ? props.onEscapeKeyDown : (e) => e.preventDefault()}
        onInteractOutside={dismissible ? props.onInteractOutside : (e) => e.preventDefault()}
        {...props}
      >
        {children}
        {showCloseButton && dismissible && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            className="absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
          >
            <XIcon />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}

/** Scrollable middle part: header and footer stay in view while this scrolls. */
function DialogBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-body"
      className={cn("-mx-(--dialog-padding) min-h-0 flex-1 overflow-y-auto px-(--dialog-padding)", className)}
      {...props}
    />
  )
}

const tones: Record<string, { icon: LucideIcon; className: string }> = {
  info: { icon: Info, className: "bg-(--feedback-info-subtle) text-(--feedback-info-default)" },
  success: { icon: CheckCircle2, className: "bg-(--feedback-success-subtle) text-(--feedback-success-default)" },
  warning: { icon: AlertTriangle, className: "bg-(--feedback-warning-subtle) text-(--feedback-warning-default)" },
  error: { icon: XCircle, className: "bg-(--feedback-error-subtle) text-(--feedback-error-default)" },
}

/** Round status icon for the top of a dialog. */
function DialogIcon({
  tone = "info",
  icon,
  className,
}: {
  tone?: "info" | "success" | "warning" | "error"
  icon?: LucideIcon
  className?: string
}) {
  const t = tones[tone]
  const Icon = icon ?? t.icon
  return (
    <div
      data-slot="dialog-icon"
      className={cn("mx-auto flex size-12 items-center justify-center rounded-full sm:mx-0", t.className, className)}
    >
      <Icon className="size-6" />
    </div>
  )
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex shrink-0 flex-col gap-2 text-center sm:text-left", className)}
      {...props}
    />
  )
}

function DialogFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean
}) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "flex shrink-0 flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close asChild>
          <Button variant="outline">Close</Button>
        </DialogPrimitive.Close>
      )}
    </div>
  )
}

function DialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-lg leading-none font-(family-name:--dialog-title-font-family) [font-weight:var(--card-title-font-style)] text-(--dialog-title-text)", className)}
      {...props}
    />
  )
}

function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("text-sm text-(--dialog-description-text)", className)}
      {...props}
    />
  )
}

export {
  dialogContentVariants,
  Dialog,
  DialogClose,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogIcon,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}
