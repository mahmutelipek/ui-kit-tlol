import * as React from "react"
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command"

type PaletteItem = { id: string; label: string; icon?: React.ReactNode; shortcut?: string; keywords?: string[]; onSelect: () => void }
type PaletteGroup = { heading: string; items: PaletteItem[] }
type CommandPaletteProps = {
  groups: PaletteGroup[]
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** The key that opens it together with Ctrl or ⌘. Pass an empty string to turn the shortcut off. */
  hotkey?: string
  title?: string
  description?: string
  placeholder?: string
  emptyText?: string
}

/** Every page and action behind one search field. It opens with Ctrl+K or ⌘K and closes after a choice. */
function CommandPalette({ groups, open, onOpenChange, hotkey = "k", title = "Command palette", description = "Search for a page or an action", placeholder = "Type a command or search", emptyText = "No results" }: CommandPaletteProps) {
  const [inner, setInner] = React.useState(false)
  const isOpen = open ?? inner
  const set = React.useCallback((v: boolean) => { if (open === undefined) setInner(v); onOpenChange?.(v) }, [open, onOpenChange])
  React.useEffect(() => {
    if (!hotkey) return
    const on = (e: KeyboardEvent) => { if (e.key.toLowerCase() === hotkey.toLowerCase() && (e.metaKey || e.ctrlKey)) { e.preventDefault(); set(!isOpen) } }
    document.addEventListener("keydown", on)
    return () => document.removeEventListener("keydown", on)
  }, [hotkey, isOpen, set])
  return (
    <CommandDialog open={isOpen} onOpenChange={set} title={title} description={description}>
      <CommandInput placeholder={placeholder} />
      <CommandList>
        <CommandEmpty>{emptyText}</CommandEmpty>
        {groups.map((g) => (
          <CommandGroup key={g.heading} heading={g.heading}>
            {g.items.map((it) => (
              <CommandItem key={it.id} value={`${it.label} ${(it.keywords ?? []).join(" ")}`} onSelect={() => { set(false); it.onSelect() }}>
                {it.icon}{it.label}{it.shortcut && <CommandShortcut>{it.shortcut}</CommandShortcut>}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </CommandDialog>
  )
}

export { CommandPalette, type CommandPaletteProps, type PaletteGroup, type PaletteItem }
