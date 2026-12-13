import * as React from "react"
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

type ComboboxOption = { value: string; label: string; disabled?: boolean }

type ComboboxProps = Omit<React.ComponentProps<typeof Button>, "onChange" | "value" | "defaultValue"> & {
  options: ComboboxOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string | undefined) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyLabel?: string
  /** Pressing the chosen option again clears it. */
  clearable?: boolean
}

/** A select with a search field. Type to narrow the list, use the arrow keys, press Enter. */
function Combobox({ className, options, value, defaultValue, onValueChange, placeholder = "Select", searchPlaceholder = "Search", emptyLabel = "Nothing found", clearable, ...props }: ComboboxProps) {
  const [open, setOpen] = React.useState(false)
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner
  const set = (v: string | undefined) => { if (value === undefined) setInner(v); onValueChange?.(v); setOpen(false) }
  const chosen = options.find((o) => o.value === current)
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button data-slot="combobox" type="button" variant="outline" role="combobox" aria-expanded={open} className={cn("w-full justify-between font-normal", !chosen && "text-muted-foreground", className)} {...props}>
          <span className="truncate">{chosen?.label ?? placeholder}</span>
          <ChevronsUpDownIcon className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-(--radix-popover-trigger-width) p-0" align="start">
        <Command>
          <CommandInput placeholder={searchPlaceholder} aria-label={searchPlaceholder} />
          <CommandList>
            <CommandEmpty>{emptyLabel}</CommandEmpty>
            <CommandGroup>
              {options.map((o) => (
                <CommandItem key={o.value} value={o.label} disabled={o.disabled} onSelect={() => set(clearable && o.value === current ? undefined : o.value)}>
                  {o.label}
                  <CheckIcon className={cn("ml-auto", o.value === current ? "opacity-100" : "opacity-0")} />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}

export { Combobox, type ComboboxOption, type ComboboxProps }
