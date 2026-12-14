import * as React from "react"
import { CheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

type ColorPickerProps = Omit<React.ComponentProps<"button">, "value" | "defaultValue" | "onChange"> & {
  /** A color as `#rrggbb`. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Colors to pick at a click. */
  presets?: string[]
  /** Name of the picker, such as "Brand color". */
  label: string
  hexLabel?: string
  pickerLabel?: string
}

const HEX = /^#[0-9a-f]{6}$/i
const defaultPresets = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899", "#64748b", "#111827"]

/** Pick a color by eye, by its hex code or from presets. */
function ColorPicker({ className, value, defaultValue = "#3b82f6", onValueChange, presets = defaultPresets, label, hexLabel = "Hex code", pickerLabel = "Color", ...props }: ColorPickerProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = (value ?? inner).toLowerCase()
  const [draft, setDraft] = React.useState<string | null>(null)
  const set = (v: string) => { if (value === undefined) setInner(v); onValueChange?.(v) }
  const commit = () => { if (draft !== null) { const d = draft.startsWith("#") ? draft : `#${draft}`; if (HEX.test(d)) set(d.toLowerCase()); setDraft(null) } }
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button data-slot="color-picker" type="button" variant="outline" aria-label={`${label}: ${current}`} className={cn("justify-start gap-2 font-mono", className)} {...(props as object)}>
          <span aria-hidden className="size-5 rounded-sm border" style={{ background: current }} />{current}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="flex w-64 flex-col gap-3" align="start">
        <input type="color" aria-label={pickerLabel} value={current} onChange={(e) => set(e.target.value.toLowerCase())} className="h-24 w-full cursor-pointer rounded-md border bg-transparent p-0 outline-none focus-visible:ring-[3px] focus-visible:ring-(--focus-ring)" />
        <Input aria-label={hexLabel} value={draft ?? current} maxLength={7} spellCheck={false} className="font-mono" onChange={(e) => setDraft(e.target.value)} onBlur={commit} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); commit() } }} aria-invalid={draft !== null && !HEX.test(draft.startsWith("#") ? draft : `#${draft}`) ? true : undefined} />
        {presets.length > 0 && (
          <div role="group" aria-label={label} className="grid grid-cols-5 gap-2">
            {presets.map((p) => (
              <button key={p} type="button" aria-label={p} aria-pressed={current === p.toLowerCase()} onClick={() => set(p.toLowerCase())} style={{ background: p }} className="relative flex size-8 items-center justify-center rounded-md border text-white outline-none focus-visible:ring-[3px] focus-visible:ring-(--focus-ring)">
                {current === p.toLowerCase() && <CheckIcon aria-hidden className="size-4 drop-shadow" />}
              </button>
            ))}
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}

export { ColorPicker, type ColorPickerProps }
