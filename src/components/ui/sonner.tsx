"use client"

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react"

import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  

  return (
    <Sonner
      theme="light"
      richColors
      className="toaster group"
      toastOptions={{
        classNames: {
          // actions on a toast stay quiet, like on an Alert: ghost style in the color of the toast
          actionButton: "!bg-transparent !text-current !font-semibold hover:!underline",
          cancelButton: "!bg-transparent !text-current !opacity-70 hover:!opacity-100",
        },
      }}
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
          "--success-bg": "var(--feedback-success-subtle)",
          "--success-border": "var(--feedback-success-border)",
          "--success-text": "var(--feedback-success-text)",
          "--info-bg": "var(--feedback-info-subtle)",
          "--info-border": "var(--feedback-info-border)",
          "--info-text": "var(--feedback-info-text)",
          "--warning-bg": "var(--feedback-warning-subtle)",
          "--warning-border": "var(--feedback-warning-border)",
          "--warning-text": "var(--feedback-warning-text)",
          "--error-bg": "var(--feedback-error-subtle)",
          "--error-border": "var(--feedback-error-border)",
          "--error-text": "var(--feedback-error-text)",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
