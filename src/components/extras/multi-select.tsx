import * as React from "react"
import { CheckIcon, ChevronsUpDownIcon, XIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import type { ComboboxOption } from "@/components/extras/combobox"

type MultiSelectProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> & {
  options: ComboboxOption[]
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyLabel?: string
  /** Accessible name of the remove button of a chip. `{label}` is replaced by the chip text. */
  removeLabel?: string
  /** The most chips to choose. */
  max?: number
  disabled?: boolean
  "aria-invalid"?: boolean
}

/** Choose several options. Each choice is a chip that can be removed. */
function MultiSelect({ className, options, value, defaultValue = [], onValueChange, placeholder = "Select", searchPlaceholder = "Search", emptyLabel = "Nothing found", removeLabel = "Remove {label}", max, disabled, ...props }: MultiSelectProps) {
  const [open, setOpen] = React.useState(false)
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner
  const set = (v: string[]) => { if (value === undefined) setInner(v); onValueChange?.(v) }
  const toggle = (v: string) => set(current.includes(v) ? current.filter((x) => x !== v) : max && current.length >= max ? current : [...current, v])
  const label = (v: string) => options.find((o) => o.value === v)?.label ?? v
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <div data-slot="multi-select" aria-disabled={disabled || undefined} className={cn("flex min-h-(--control-height-md) w-full items-center gap-1.5 rounded-md border bg-background px-2 py-1 shadow-xs focus-within:ring-[3px] focus-within:ring-(--focus-ring) aria-disabled:pointer-events-none aria-disabled:opacity-50 has-aria-invalid:border-destructive", className)} {...props}>
        <ul className="m-0 flex min-w-0 flex-1 list-none flex-wrap gap-1 p-0">
          {current.map((v) => (
            <li key={v}>
              <Badge color="neutral" className="gap-1 pr-1">
                {label(v)}
                <button type="button" aria-label={removeLabel.replace("{label}", label(v))} onClick={() => toggle(v)} className="rounded-sm outline-none hover:bg-black/10 focus-visible:ring-2 focus-visible:ring-(--focus-ring)"><XIcon className="size-3" /></button>
              </Badge>
            </li>
          ))}
        </ul>
        <PopoverTrigger asChild>
          <button type="button" role="combobox" aria-expanded={open} aria-label={placeholder} aria-invalid={props["aria-invalid"]} disabled={disabled} className={cn("flex min-h-7 flex-1 items-center justify-between gap-2 rounded-sm px-1 text-left text-sm text-muted-foreground outline-none", current.length > 0 && "flex-none")}>
            {current.length === 0 && <span className="truncate">{placeholder}</span>}
            <ChevronsUpDownIcon className="size-4 shrink-0 opacity-50" />
          </button>
        </PopoverTrigger>
      </div>
      <PopoverContent className="w-(--radix-popover-trigger-width) p-0" align="start">
        <Command>
          <CommandInput placeholder={searchPlaceholder} aria-label={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyLabel}</CommandEmpty>
            <CommandGroup>
              {options.map((o) => (
                <CommandItem key={o.value} value={o.label} disabled={o.disabled} onSelect={() => toggle(o.value)}>
                  {o.label}
                  <CheckIcon className={cn("ml-auto", current.includes(o.value) ? "opacity-100" : "opacity-0")} />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

export { MultiSelect, type MultiSelectProps }
