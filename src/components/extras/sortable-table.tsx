import * as React from "react"
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type DataColumn<T> = {
  id: string
  header: React.ReactNode
  /** What the cell shows. Without it the cell shows `row[id]`. */
  cell?: (row: T) => React.ReactNode
  /** The value to sort by. Without it the column does not sort. */
  sortValue?: (row: T) => string | number
  align?: "left" | "right"
}
type SortState = { id: string; direction: "asc" | "desc" } | null
type SortableTableProps<T> = Omit<React.ComponentProps<"div">, "children"> & {
  columns: DataColumn<T>[]
  rows: T[]
  getRowId: (row: T) => string
  /** Name of the table, for screen readers. */
  label: string
  sort?: SortState
  defaultSort?: SortState
  onSortChange?: (sort: SortState) => void
  /** With `onSelectedChange` every row has a checkbox. */
  selected?: string[]
  onSelectedChange?: (ids: string[]) => void
  /** The words of a row checkbox. A function can name the row, such as `(row) => `Select ${row.name}``. */
  selectRowLabel?: string | ((row: T) => string)
  selectAllLabel?: string
  /** Shown when there are no rows. */
  empty?: React.ReactNode
}

/** A table with sortable columns and rows that can be picked. Sorting happens here; to sort on a server, pass `sort` and `onSortChange` and give it the rows already sorted. */
function SortableTable<T extends Record<string, unknown>>({ className, columns, rows, getRowId, label, sort, defaultSort = null, onSortChange, selected = [], onSelectedChange, selectRowLabel = "Select row", selectAllLabel = "Select all rows", empty = "No results", ...props }: SortableTableProps<T>) {
  const [inner, setInner] = React.useState<SortState>(defaultSort)
  const current = sort === undefined ? inner : sort
  const setSort = (s: SortState) => { if (sort === undefined) setInner(s); onSortChange?.(s) }
  const shown = React.useMemo(() => {
    const col = columns.find((c) => c.id === current?.id)
    if (!col?.sortValue || !current || sort !== undefined) return rows
    const f = col.sortValue
    return [...rows].sort((a, b) => { const x = f(a), y = f(b); const r = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y)); return current.direction === "asc" ? r : -r })
  }, [rows, columns, current, sort])
  const ids = shown.map(getRowId)
  const all = ids.length > 0 && ids.every((i) => selected.includes(i))
  const some = ids.some((i) => selected.includes(i))
  const pickable = !!onSelectedChange
  const next = (id: string) => setSort(current?.id !== id ? { id, direction: "asc" } : current.direction === "asc" ? { id, direction: "desc" } : null)
  return (
    <div data-slot="sortable-table" className={cn("w-full", className)} {...props}>
      <Table aria-label={label}>
        <TableHeader>
          <TableRow>
            {pickable && <TableHead className="w-10"><Checkbox aria-label={selectAllLabel} checked={all ? true : some ? "indeterminate" : false} onCheckedChange={(v) => onSelectedChange(v ? Array.from(new Set([...selected, ...ids])) : selected.filter((s) => !ids.includes(s)))} /></TableHead>}
            {columns.map((c) => {
              const dir = current?.id === c.id ? current.direction : null
              return (
                <TableHead key={c.id} aria-sort={c.sortValue ? (dir === "asc" ? "ascending" : dir === "desc" ? "descending" : "none") : undefined} className={cn(c.align === "right" && "text-right")}>
                  {c.sortValue ? (
                    <button type="button" onClick={() => next(c.id)} className={cn("-mx-2 inline-flex h-8 cursor-pointer items-center gap-1 rounded-md px-2 font-medium outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-(--focus-ring)", c.align === "right" && "flex-row-reverse")}>
                      {c.header}
                      {dir === "asc" ? <ArrowUpIcon aria-hidden className="size-3.5" /> : dir === "desc" ? <ArrowDownIcon aria-hidden className="size-3.5" /> : <ArrowUpDownIcon aria-hidden className="size-3.5 text-muted-foreground" />}
                    </button>
                  ) : c.header}
                </TableHead>
              )
            })}
          </TableRow>
        </TableHeader>
        <TableBody>
          {shown.length === 0 && <TableRow><TableCell colSpan={columns.length + (pickable ? 1 : 0)} className="h-24 text-center text-muted-foreground">{empty}</TableCell></TableRow>}
          {shown.map((row) => {
            const id = getRowId(row)
            return (
              <TableRow key={id} data-state={selected.includes(id) ? "selected" : undefined}>
                {pickable && <TableCell><Checkbox aria-label={typeof selectRowLabel === "function" ? selectRowLabel(row) : selectRowLabel} checked={selected.includes(id)} onCheckedChange={(v) => onSelectedChange(v ? [...selected, id] : selected.filter((s) => s !== id))} /></TableCell>}
                {columns.map((c) => <TableCell key={c.id} className={cn(c.align === "right" && "text-right tabular-nums")}>{c.cell ? c.cell(row) : (row[c.id] as React.ReactNode)}</TableCell>)}
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}

export { SortableTable, type SortableTableProps, type DataColumn, type SortState }
