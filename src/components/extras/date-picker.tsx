import * as React from "react"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import type { DateRange } from "react-day-picker"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

type TriggerProps = Omit<React.ComponentProps<typeof Button>, "value" | "defaultValue" | "onChange">
type Shared = { placeholder?: string; /** date-fns pattern of the shown date. */ displayFormat?: string; disabledDates?: React.ComponentProps<typeof Calendar>["disabled"]; fromDate?: Date; toDate?: Date }

type DatePickerProps = TriggerProps & Shared & { value?: Date; defaultValue?: Date; onValueChange?: (date: Date | undefined) => void }

/** A button that opens a calendar and shows the chosen date. */
function DatePicker({ className, value, defaultValue, onValueChange, placeholder = "Pick a date", displayFormat = "PPP", disabledDates, fromDate, toDate, ...props }: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button data-slot="date-picker" type="button" variant="outline" className={cn("w-full justify-start font-normal", !current && "text-muted-foreground", className)} {...props}>
          <CalendarIcon />
          {current ? format(current, displayFormat) : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar mode="single" selected={current} onSelect={(d) => { if (value === undefined) setInner(d); onValueChange?.(d); setOpen(false) }} disabled={disabledDates} startMonth={fromDate} endMonth={toDate} defaultMonth={current} autoFocus />
      </PopoverContent>
    </Popover>
  )
}

type DateRangePickerProps = TriggerProps & Shared & { value?: DateRange; defaultValue?: DateRange; onValueChange?: (range: DateRange | undefined) => void; /** Months shown side by side. */ months?: 1 | 2 }

/** Like the date picker, for a start and an end date. */
function DateRangePicker({ className, value, defaultValue, onValueChange, placeholder = "Pick a range", displayFormat = "LLL d, y", disabledDates, fromDate, toDate, months = 2, ...props }: DateRangePickerProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner
  const text = current?.from ? (current.to ? `${format(current.from, displayFormat)} – ${format(current.to, displayFormat)}` : format(current.from, displayFormat)) : placeholder
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button data-slot="date-range-picker" type="button" variant="outline" className={cn("w-full justify-start font-normal", !current?.from && "text-muted-foreground", className)} {...props}>
          <CalendarIcon />
          {text}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar mode="range" numberOfMonths={months} selected={current} onSelect={(r) => { if (value === undefined) setInner(r); onValueChange?.(r) }} disabled={disabledDates} startMonth={fromDate} endMonth={toDate} defaultMonth={current?.from} autoFocus />
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker, DateRangePicker, type DatePickerProps, type DateRangePickerProps, type DateRange }
