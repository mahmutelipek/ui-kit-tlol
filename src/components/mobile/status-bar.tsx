import * as React from "react"
import { BatteryFullIcon, SignalIcon, WifiIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type StatusBarProps = Omit<React.ComponentProps<"div">, "children"> & { time?: string }

/** The strip at the top of a phone: time, signal, wifi and battery. For mockups and screens shown in a frame. It is decoration, so screen readers skip it. */
function StatusBar({ className, time = "9:41", ...props }: StatusBarProps) {
  return (
    <div data-slot="status-bar" aria-hidden className={cn("flex h-11 items-center justify-between bg-background px-6 pt-1 text-sm font-semibold", className)} {...props}>
      <span className="tabular-nums">{time}</span>
      <span className="flex items-center gap-1.5 [&_svg]:size-4"><SignalIcon /><WifiIcon /><BatteryFullIcon /></span>
    </div>
  )
}

export { StatusBar, type StatusBarProps }
