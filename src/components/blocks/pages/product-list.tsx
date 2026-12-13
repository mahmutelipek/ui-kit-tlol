import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon, SearchIcon, SlidersHorizontalIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { ProductCard, type ProductCardProps } from "@/components/blocks/product-card"

type FilterGroup = { id: string; label: string; options: { value: string; label: string; count?: number }[] }
type SortOption = { value: string; label: string }
type ProductItem = ProductCardProps & { id: string }

type ProductListProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  products: ProductItem[]
  filters?: FilterGroup[]
  /** Selected values per filter id. */
  selected?: Record<string, string[]>
  onSelectedChange?: (selected: Record<string, string[]>) => void
  sorts?: SortOption[]
  sort?: string
  onSortChange?: (value: string) => void
  query?: string
  onQueryChange?: (value: string) => void
  /** With `page` and `pageCount` a previous and next control appears below the grid. */
  page?: number
  pageCount?: number
  onPageChange?: (page: number) => void
  /** `{n}` is replaced by the number of products. */
  countLabel?: string
  labels?: { search?: string; sort?: string; filters?: string; previous?: string; next?: string; pagination?: string; emptyTitle?: string; emptyDescription?: string }
}

/** A product grid with a search field, a sort control and filters at the side. The filters sit above the grid on narrow screens. */
function ProductList({
  className, title, description, products, filters = [], selected = {}, onSelectedChange, sorts, sort, onSortChange, query, onQueryChange,
  page, pageCount, onPageChange, countLabel = "{n} products", labels = {}, ...props
}: ProductListProps) {
  const l = { search: "Search", sort: "Sort by", filters: "Filters", previous: "Previous", next: "Next", pagination: "Pages", emptyTitle: "Nothing found", emptyDescription: "Try fewer filters or another word.", ...labels }
  const toggle = (group: string, value: string, on: boolean) => {
    const cur = selected[group] ?? []
    onSelectedChange?.({ ...selected, [group]: on ? [...cur, value] : cur.filter((v) => v !== value) })
  }
  return (
    <div data-slot="product-list" className={cn("@container flex w-full flex-col gap-6 p-4 @md:p-6", className)} {...props}>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      <div className="flex flex-col gap-3 @md:flex-row @md:items-center">
        {onQueryChange && (
          <InputGroup className="@md:max-w-xs">
            <InputGroupAddon><SearchIcon /></InputGroupAddon>
            <InputGroupInput type="search" aria-label={l.search} placeholder={l.search} value={query ?? ""} onChange={(e) => onQueryChange(e.target.value)} />
          </InputGroup>
        )}
        <p className="text-sm text-muted-foreground @md:ml-auto" aria-live="polite">{countLabel.replace("{n}", String(products.length))}</p>
        {sorts && (
          <NativeSelect aria-label={l.sort} value={sort} onChange={(e) => onSortChange?.(e.target.value)} className="@md:w-48">
            {sorts.map((s) => <NativeSelectOption key={s.value} value={s.value}>{s.label}</NativeSelectOption>)}
          </NativeSelect>
        )}
      </div>
      <div className={cn("grid gap-6", filters.length > 0 && "@2xl:grid-cols-[13rem_1fr]")}>
        {filters.length > 0 && (
          <aside aria-label={l.filters} className="flex flex-col gap-5">
            <p className="flex items-center gap-2 text-sm font-semibold"><SlidersHorizontalIcon className="size-4" />{l.filters}</p>
            {filters.map((g) => (
              <fieldset key={g.id} className="m-0 flex min-w-0 flex-col gap-2 border-0 p-0">
                <legend className="mb-2 p-0 text-sm font-medium">{g.label}</legend>
                {g.options.map((o) => {
                  const id = `${g.id}-${o.value}`
                  return (
                    <div key={o.value} className="flex items-center gap-2">
                      <Checkbox id={id} checked={(selected[g.id] ?? []).includes(o.value)} onCheckedChange={(v) => toggle(g.id, o.value, v === true)} />
                      <Label htmlFor={id} className="font-normal">{o.label}</Label>
                      {o.count !== undefined && <span className="ml-auto text-xs text-muted-foreground tabular-nums">{o.count}</span>}
                    </div>
                  )
                })}
              </fieldset>
            ))}
          </aside>
        )}
        <div className="flex min-w-0 flex-col gap-6">
          {products.length === 0 ? (
            <Empty className="border"><EmptyHeader><EmptyTitle>{l.emptyTitle}</EmptyTitle><EmptyDescription>{l.emptyDescription}</EmptyDescription></EmptyHeader></Empty>
          ) : (
            <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-4 p-0">
              {products.map(({ id, ...p }) => <li key={id} className="flex"><ProductCard {...p} className={cn("w-full", p.className)} /></li>)}
            </ul>
          )}
          {page !== undefined && pageCount !== undefined && pageCount > 1 && (
            <nav aria-label={l.pagination} className="flex items-center justify-center gap-3">
              <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => onPageChange?.(page - 1)}><ChevronLeftIcon />{l.previous}</Button>
              <span className="text-sm text-muted-foreground tabular-nums">{page} / {pageCount}</span>
              <Button variant="outline" size="sm" disabled={page >= pageCount} onClick={() => onPageChange?.(page + 1)}>{l.next}<ChevronRightIcon /></Button>
            </nav>
          )}
        </div>
      </div>
    </div>
  )
}

export { ProductList, type ProductItem, type FilterGroup, type SortOption }
