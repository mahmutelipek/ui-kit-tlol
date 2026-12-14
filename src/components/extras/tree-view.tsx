import * as React from "react"
import { ChevronRightIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type TreeNode = { id: string; label: string; icon?: React.ReactNode; children?: TreeNode[] }
type TreeViewProps = Omit<React.ComponentProps<"ul">, "onSelect" | "defaultValue"> & {
  nodes: TreeNode[]
  /** Name of the tree, such as "Files". */
  label: string
  selected?: string
  onSelectedChange?: (id: string) => void
  /** Ids of the open folders. Without it the tree keeps its own. */
  expanded?: string[]
  defaultExpanded?: string[]
  onExpandedChange?: (ids: string[]) => void
}

type Row = { node: TreeNode; depth: number; parent?: string }

/** Nested folders. The arrow keys move and open: Up and Down move, Right opens or goes in, Left closes or goes out, Home and End jump. */
function TreeView({ className, nodes, label, selected, onSelectedChange, expanded, defaultExpanded = [], onExpandedChange, ...props }: TreeViewProps) {
  const [innerOpen, setInnerOpen] = React.useState(defaultExpanded)
  const open = expanded ?? innerOpen
  const setOpen = (ids: string[]) => { if (expanded === undefined) setInnerOpen(ids); onExpandedChange?.(ids) }
  const [focusId, setFocusId] = React.useState<string>()
  const rows = React.useMemo(() => {
    const out: Row[] = []
    const walk = (list: TreeNode[], depth: number, parent?: string) => list.forEach((n) => { out.push({ node: n, depth, parent }); if (n.children?.length && open.includes(n.id)) walk(n.children, depth + 1, n.id) })
    walk(nodes, 0)
    return out
  }, [nodes, open])
  const ref = React.useRef<HTMLUListElement>(null)
  const tabId = rows.some((r) => r.node.id === focusId) ? focusId : rows.some((r) => r.node.id === selected) ? selected : rows[0]?.node.id
  const go = (id?: string) => { if (!id) return; setFocusId(id); requestAnimationFrame(() => ref.current?.querySelector<HTMLElement>(`[data-node="${CSS.escape(id)}"]`)?.focus()) }
  const toggle = (n: TreeNode) => setOpen(open.includes(n.id) ? open.filter((o) => o !== n.id) : [...open, n.id])
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const { node, parent } = rows[i]
    const isOpen = open.includes(node.id)
    const hasKids = !!node.children?.length
    if (e.key === "ArrowDown") { e.preventDefault(); go(rows[i + 1]?.node.id) }
    else if (e.key === "ArrowUp") { e.preventDefault(); go(rows[i - 1]?.node.id) }
    else if (e.key === "Home") { e.preventDefault(); go(rows[0]?.node.id) }
    else if (e.key === "End") { e.preventDefault(); go(rows[rows.length - 1]?.node.id) }
    else if (e.key === "ArrowRight") { e.preventDefault(); if (hasKids && !isOpen) toggle(node); else if (hasKids) go(rows[i + 1]?.node.id) }
    else if (e.key === "ArrowLeft") { e.preventDefault(); if (hasKids && isOpen) toggle(node); else go(parent) }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelectedChange?.(node.id); if (hasKids) toggle(node) }
  }
  return (
    <ul ref={ref} data-slot="tree-view" role="tree" aria-label={label} className={cn("m-0 flex list-none flex-col gap-0.5 p-0 text-sm", className)} {...props}>
      {rows.map(({ node, depth }, i) => {
        const hasKids = !!node.children?.length
        const isOpen = open.includes(node.id)
        return (
          <li key={node.id} role="none">
            <div
              role="treeitem" data-node={node.id} tabIndex={tabId === node.id ? 0 : -1} aria-level={depth + 1} aria-expanded={hasKids ? isOpen : undefined} aria-selected={selected === node.id}
              onFocus={() => setFocusId(node.id)} onKeyDown={(e) => onKey(e, i)}
              onClick={() => { onSelectedChange?.(node.id); if (hasKids) toggle(node) }}
              style={{ paddingLeft: `${depth * 1.25 + 0.5}rem` }}
              className="flex h-8 cursor-pointer items-center gap-1.5 rounded-md pr-2 outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-(--focus-ring) aria-selected:bg-accent aria-selected:font-medium [&_svg]:size-4 [&_svg]:shrink-0"
            >
              <ChevronRightIcon aria-hidden className={cn("text-muted-foreground transition-transform", isOpen && "rotate-90", !hasKids && "invisible")} />
              {node.icon}
              <span className="truncate">{node.label}</span>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export { TreeView, type TreeViewProps, type TreeNode }
