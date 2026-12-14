import * as React from "react"
import { CheckIcon, XIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type Tag = { value: string; label: string; disabled?: boolean }
type TagGroupProps = Omit<React.ComponentProps<"div">, "onChange"> & {
  tags: Tag[]
  /** Name of the group, such as "Interests". */
  label: string
  /** The chosen tags. With `onSelectedChange` the tags are toggles. */
  selected?: string[]
  onSelectedChange?: (selected: string[]) => void
  /** With it every tag has a remove button, and the tag itself is only a label. */
  onRemove?: (value: string) => void
  /** The words of a remove button. `{tag}` is the label of the tag. */
  removeLabel?: string
}

/** Tags to filter by, to pick from or to remove. The tags are toggle buttons when they are picked and labels when they are removed. */
function TagGroup({ className, tags, label, selected = [], onSelectedChange, onRemove, removeLabel = "Remove {tag}", ...props }: TagGroupProps) {
  const toggle = (v: string) => onSelectedChange?.(selected.includes(v) ? selected.filter((s) => s !== v) : [...selected, v])
  return (
    <div data-slot="tag-group" role="group" aria-label={label} className={cn("flex flex-wrap gap-2", className)} {...props}>
      {tags.map((t) => {
        const on = selected.includes(t.value)
        const base = "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-(--focus-ring) disabled:pointer-events-none disabled:opacity-50"
        if (onRemove) {
          return (
            <span key={t.value} className={cn(base, "bg-secondary pr-1 text-secondary-foreground focus-visible:ring-0")}>
              {t.label}
              <button type="button" disabled={t.disabled} aria-label={removeLabel.replace("{tag}", t.label)} onClick={() => onRemove(t.value)} className="inline-flex size-5 items-center justify-center rounded-full text-muted-foreground outline-none hover:bg-foreground/10 focus-visible:ring-[3px] focus-visible:ring-(--focus-ring)"><XIcon aria-hidden className="size-3.5" /></button>
            </span>
          )
        }
        return (
          <button key={t.value} type="button" disabled={t.disabled} aria-pressed={on} onClick={() => toggle(t.value)} className={cn(base, "cursor-pointer hover:bg-accent", on && "border-primary bg-primary text-primary-foreground hover:bg-primary/90")}>
            {on && <CheckIcon aria-hidden className="size-3.5" />}{t.label}
          </button>
        )
      })}
    </div>
  )
}

export { TagGroup, type TagGroupProps, type Tag }
