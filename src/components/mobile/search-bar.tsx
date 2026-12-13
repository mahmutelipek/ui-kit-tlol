import * as React from "react"
import { SearchIcon, XCircleIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type SearchBarProps = Omit<React.ComponentProps<"input">, "onChange" | "value" | "defaultValue" | "type"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** The accessible name of the field. */
  label: string
  cancelLabel?: string
  clearLabel?: string
  onSubmit?: (value: string) => void
}

/** A rounded search field. A clear button shows when there is text, and a cancel button slides in while the field has focus. */
function SearchBar({ className, value, defaultValue = "", onValueChange, label, cancelLabel = "Cancel", clearLabel = "Clear", onSubmit, placeholder = "Search", ...props }: SearchBarProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const [focused, setFocused] = React.useState(false)
  const input = React.useRef<HTMLInputElement>(null)
  const current = value ?? inner
  const set = (v: string) => { if (value === undefined) setInner(v); onValueChange?.(v) }
  return (
    <form role="search" data-slot="search-bar" className={cn("flex items-center gap-2", className)} onSubmit={(e) => { e.preventDefault(); onSubmit?.(current) }}>
      <label className="relative flex min-w-0 flex-1 items-center rounded-xl bg-muted has-focus-visible:ring-[3px] has-focus-visible:ring-(--focus-ring)">
        <SearchIcon aria-hidden className="pointer-events-none absolute left-3 size-4 text-muted-foreground" />
        <input
          ref={input} type="search" aria-label={label} placeholder={placeholder} value={current}
          onChange={(e) => set(e.target.value)} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          className="h-10 w-full min-w-0 appearance-none bg-transparent pr-9 pl-9 text-base outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
          {...props}
        />
        {current && <button type="button" aria-label={clearLabel} onMouseDown={(e) => e.preventDefault()} onClick={() => { set(""); input.current?.focus() }} className="absolute right-2 rounded-full text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-(--focus-ring)"><XCircleIcon className="size-5" /></button>}
      </label>
      {(focused || current) && (
        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => { set(""); input.current?.blur() }} className="shrink-0 rounded-md px-1 text-base text-primary outline-none focus-visible:ring-[3px] focus-visible:ring-(--focus-ring)">{cancelLabel}</button>
      )}
    </form>
  )
}

export { SearchBar, type SearchBarProps }
