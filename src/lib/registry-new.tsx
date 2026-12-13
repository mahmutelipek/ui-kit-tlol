import { useMemo, useState } from 'react'
import {
  flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable,
  type ColumnDef, type SortingState,
} from '@tanstack/react-table'
import { ArrowUpDown } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from '@/components/ui/native-select'
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import type { BadgeColor } from '@/lib/badge-colors'
import type { Item } from '@/lib/registry'

/* ------------------------------------------------------------------ table */
const invoices = [
  { id: 'INV001', status: 'Paid', method: 'Credit card', amount: 250 },
  { id: 'INV002', status: 'Pending', method: 'PayPal', amount: 150 },
  { id: 'INV003', status: 'Unpaid', method: 'Bank transfer', amount: 350 },
  { id: 'INV004', status: 'Paid', method: 'Credit card', amount: 450 },
]
const statusColor: Record<string, BadgeColor> = { Paid: 'green', Pending: 'amber', Unpaid: 'red' }
const money = (n: number) => `$${n.toFixed(2)}`

/* ------------------------------------------------------------- data table */
type Guest = { id: string; name: string; ticket: string; status: 'Confirmed' | 'Pending' | 'Cancelled'; amount: number }
const guests: Guest[] = [
  { id: 'g1', name: 'Ada Yilmaz', ticket: 'Family day pass', status: 'Confirmed', amount: 120 },
  { id: 'g2', name: 'Mert Kaya', ticket: 'Adult entry', status: 'Pending', amount: 45 },
  { id: 'g3', name: 'Elif Demir', ticket: 'Kingdom Hotel night', status: 'Confirmed', amount: 310 },
  { id: 'g4', name: 'Can Aydin', ticket: 'Aqua Park', status: 'Cancelled', amount: 60 },
  { id: 'g5', name: 'Selin Acar', ticket: 'Family day pass', status: 'Confirmed', amount: 120 },
  { id: 'g6', name: 'Deniz Arslan', ticket: 'Adult entry', status: 'Pending', amount: 45 },
  { id: 'g7', name: 'Zeynep Polat', ticket: 'Aqua Park', status: 'Confirmed', amount: 60 },
]
const guestStatus: Record<Guest['status'], BadgeColor> = { Confirmed: 'green', Pending: 'amber', Cancelled: 'red' }

function DataTableDemo() {
  const [sorting, setSorting] = useState<SortingState>([])
  const [filter, setFilter] = useState('')
  const [selection, setSelection] = useState({})
  const columns = useMemo<ColumnDef<Guest>[]>(() => [
    {
      id: 'select',
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && 'indeterminate')}
          onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => <Checkbox checked={row.getIsSelected()} onCheckedChange={(v) => row.toggleSelected(!!v)} aria-label={`Select ${row.original.name}`} />,
      enableSorting: false,
    },
    {
      accessorKey: 'name',
      header: ({ column }) => (
        <Button variant="ghost" className="-ml-3 h-8" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
          Guest <ArrowUpDown />
        </Button>
      ),
    },
    { accessorKey: 'ticket', header: 'Ticket' },
    { accessorKey: 'status', header: 'Status', cell: ({ row }) => <Badge color={guestStatus[row.original.status]} appearance="subtle" dot>{row.original.status}</Badge> },
    {
      accessorKey: 'amount',
      header: () => <div className="text-right">Amount</div>,
      cell: ({ row }) => <div className="text-right font-medium">{money(row.original.amount)}</div>,
    },
  ], [])
  const table = useReactTable({
    data: guests,
    columns,
    state: { sorting, globalFilter: filter, rowSelection: selection },
    onSortingChange: setSorting,
    onGlobalFilterChange: setFilter,
    onRowSelectionChange: setSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 4 } },
  })
  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <Input placeholder="Filter guests..." aria-label="Filter guests" value={filter} onChange={(e) => setFilter(e.target.value)} className="max-w-xs" />
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id}>
                {hg.headers.map((h) => <TableHead key={h.id}>{h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}</TableHead>)}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                {row.getVisibleCells().map((c) => <TableCell key={c.id}>{flexRender(c.column.columnDef.cell, c.getContext())}</TableCell>)}
              </TableRow>
            )) : (
              <TableRow><TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">No results.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">{table.getFilteredSelectedRowModel().rows.length} of {table.getFilteredRowModel().rows.length} selected.</p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>Previous</Button>
          <Button variant="outline" size="sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>Next</Button>
        </div>
      </div>
    </div>
  )
}

const dataTableCode = `const columns: ColumnDef<Guest>[] = [
  { id: "select", header: ({ table }) => <Checkbox ... />, cell: ({ row }) => <Checkbox ... /> },
  { accessorKey: "name", header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
        Guest <ArrowUpDown />
      </Button>
  ) },
  { accessorKey: "ticket", header: "Ticket" },
  { accessorKey: "status", header: "Status", cell: ({ row }) => <Badge color="green" appearance="subtle" dot>{row.original.status}</Badge> },
  { accessorKey: "amount", header: () => <div className="text-right">Amount</div> },
]

const table = useReactTable({
  data,
  columns,
  state: { sorting, globalFilter, rowSelection },
  onSortingChange: setSorting,
  onGlobalFilterChange: setGlobalFilter,
  onRowSelectionChange: setRowSelection,
  getCoreRowModel: getCoreRowModel(),
  getSortedRowModel: getSortedRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
})

<Table>
  <TableHeader>{/* table.getHeaderGroups() */}</TableHeader>
  <TableBody>{/* table.getRowModel().rows */}</TableBody>
</Table>`

/* ------------------------------------------------------------- typography */
const H = ({ children }: { children: string }) => <span className="text-xs font-medium tracking-wider text-muted-foreground uppercase">{children}</span>

export const newItems: Item[] = [
  {
    id: 'table',
    title: 'Table',
    description: 'A responsive table component.',
    deps: '',
    file: 'table',
    usage: `import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table"

<Table>
  <TableCaption>A list of recent invoices.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell className="font-medium">INV001</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
    examples: [
      {
        title: 'Default',
        preview: (
          <Table className="max-w-xl">
            <TableCaption>A list of recent invoices.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Method</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((v) => (
                <TableRow key={v.id}>
                  <TableCell className="font-medium">{v.id}</TableCell>
                  <TableCell>{v.status}</TableCell>
                  <TableCell>{v.method}</TableCell>
                  <TableCell className="text-right">{money(v.amount)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ),
        code: `<Table>
  <TableCaption>A list of recent invoices.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell className="font-medium">INV001</TableCell>
      <TableCell>Paid</TableCell>
      <TableCell>Credit card</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
      },
      {
        title: 'With footer',
        preview: (
          <Table className="max-w-xl">
            <TableHeader>
              <TableRow><TableHead>Invoice</TableHead><TableHead className="text-right">Amount</TableHead></TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((v) => <TableRow key={v.id}><TableCell className="font-medium">{v.id}</TableCell><TableCell className="text-right">{money(v.amount)}</TableCell></TableRow>)}
            </TableBody>
            <TableFooter>
              <TableRow><TableCell>Total</TableCell><TableCell className="text-right">{money(invoices.reduce((a, v) => a + v.amount, 0))}</TableCell></TableRow>
            </TableFooter>
          </Table>
        ),
        code: `<Table>
  <TableHeader>...</TableHeader>
  <TableBody>...</TableBody>
  <TableFooter>
    <TableRow>
      <TableCell>Total</TableCell>
      <TableCell className="text-right">$1,200.00</TableCell>
    </TableRow>
  </TableFooter>
</Table>`,
      },
      {
        title: 'Status badges',
        preview: (
          <Table className="max-w-xl">
            <TableHeader>
              <TableRow><TableHead>Invoice</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Amount</TableHead></TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((v) => (
                <TableRow key={v.id}>
                  <TableCell className="font-medium">{v.id}</TableCell>
                  <TableCell><Badge color={statusColor[v.status]} appearance="subtle" dot>{v.status}</Badge></TableCell>
                  <TableCell className="text-right">{money(v.amount)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ),
        code: `<TableCell>
  <Badge color="green" appearance="subtle" dot>Paid</Badge>
</TableCell>`,
      },
      {
        title: 'Selected row and empty state',
        preview: (
          <Table className="max-w-xl">
            <TableHeader>
              <TableRow><TableHead>Invoice</TableHead><TableHead className="text-right">Amount</TableHead></TableRow>
            </TableHeader>
            <TableBody>
              <TableRow data-state="selected"><TableCell className="font-medium">INV001</TableCell><TableCell className="text-right">$250.00</TableCell></TableRow>
              <TableRow><TableCell className="font-medium">INV002</TableCell><TableCell className="text-right">$150.00</TableCell></TableRow>
            </TableBody>
          </Table>
        ),
        code: `<TableRow data-state="selected">...</TableRow>

{/* Empty state */}
<TableRow>
  <TableCell colSpan={2} className="h-24 text-center text-muted-foreground">
    No results.
  </TableCell>
</TableRow>`,
      },
    ],
  },
  {
    id: 'data-table',
    title: 'Data Table',
    description: 'Powerful table with sorting, filtering, pagination and row selection, built on TanStack Table.',
    deps: '@tanstack/react-table',
    file: 'table',
    usage: `import { flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() })`,
    examples: [{ title: 'Default', align: 'start', preview: <DataTableDemo />, code: dataTableCode }],
  },
  {
    id: 'native-select',
    title: 'Native Select',
    description: 'A styled native HTML select element, with the platform picker on mobile.',
    deps: '',
    file: 'native-select',
    usage: `import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

<NativeSelect>
  <NativeSelectOption value="">Select a park</NativeSelectOption>
  <NativeSelectOption value="land">The Land of Legends</NativeSelectOption>
</NativeSelect>`,
    examples: [
      {
        title: 'Default',
        preview: (
          <NativeSelect aria-label="Park" defaultValue="">
            <NativeSelectOption value="">Select a park</NativeSelectOption>
            <NativeSelectOption value="land">The Land of Legends</NativeSelectOption>
            <NativeSelectOption value="kingdom">Kingdom Hotel</NativeSelectOption>
            <NativeSelectOption value="aqua">Aqua Park</NativeSelectOption>
          </NativeSelect>
        ),
        code: `<NativeSelect>
  <NativeSelectOption value="">Select a park</NativeSelectOption>
  <NativeSelectOption value="land">The Land of Legends</NativeSelectOption>
  <NativeSelectOption value="kingdom">Kingdom Hotel</NativeSelectOption>
  <NativeSelectOption value="aqua">Aqua Park</NativeSelectOption>
</NativeSelect>`,
      },
      {
        title: 'Groups',
        preview: (
          <NativeSelect aria-label="Venue" defaultValue="land">
            <NativeSelectOptGroup label="Parks">
              <NativeSelectOption value="land">The Land of Legends</NativeSelectOption>
              <NativeSelectOption value="aqua">Aqua Park</NativeSelectOption>
            </NativeSelectOptGroup>
            <NativeSelectOptGroup label="Hotels">
              <NativeSelectOption value="kingdom">Kingdom Hotel</NativeSelectOption>
            </NativeSelectOptGroup>
          </NativeSelect>
        ),
        code: `<NativeSelect>
  <NativeSelectOptGroup label="Parks">
    <NativeSelectOption value="land">The Land of Legends</NativeSelectOption>
  </NativeSelectOptGroup>
  <NativeSelectOptGroup label="Hotels">
    <NativeSelectOption value="kingdom">Kingdom Hotel</NativeSelectOption>
  </NativeSelectOptGroup>
</NativeSelect>`,
      },
      {
        title: 'Small',
        preview: <NativeSelect size="sm" aria-label="Language"><NativeSelectOption>English</NativeSelectOption><NativeSelectOption>Turkish</NativeSelectOption></NativeSelect>,
        code: `<NativeSelect size="sm">...</NativeSelect>`,
      },
      {
        title: 'Disabled',
        preview: <NativeSelect disabled aria-label="Park"><NativeSelectOption>The Land of Legends</NativeSelectOption></NativeSelect>,
        code: `<NativeSelect disabled>...</NativeSelect>`,
      },
      {
        title: 'Invalid',
        preview: (
          <div className="flex flex-col gap-2">
            <Label htmlFor="ns-invalid">Park</Label>
            <NativeSelect id="ns-invalid" aria-invalid defaultValue="">
              <NativeSelectOption value="">Select a park</NativeSelectOption>
              <NativeSelectOption value="land">The Land of Legends</NativeSelectOption>
            </NativeSelect>
            <p className="text-sm text-destructive">Please choose a park.</p>
          </div>
        ),
        code: `<NativeSelect aria-invalid="true">...</NativeSelect>`,
      },
    ],
  },
  {
    id: 'typography',
    title: 'Typography',
    description: 'Styles for headings, paragraphs, lists and inline text. Fonts follow the active theme.',
    deps: '',
    file: '',
    usage: `<h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance">Title</h1>
<p className="leading-7 [&:not(:first-child)]:mt-6">Body text.</p>`,
    examples: [
      {
        title: 'Headings',
        align: 'start',
        preview: (
          <div className="flex w-full flex-col gap-4">
            <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance">Welcome to the Land of Legends</h1>
            <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight">Plan your visit</h2>
            <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">Tickets and passes</h3>
            <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">Family day pass</h4>
          </div>
        ),
        code: `<h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance">...</h1>
<h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight">...</h2>
<h3 className="scroll-m-20 text-2xl font-semibold tracking-tight">...</h3>
<h4 className="scroll-m-20 text-xl font-semibold tracking-tight">...</h4>`,
      },
      {
        title: 'Paragraph, lead, large, small, muted',
        align: 'start',
        preview: (
          <div className="flex w-full flex-col gap-4">
            <p className="text-xl text-muted-foreground">A lead paragraph introduces the page.</p>
            <p className="leading-7">Body text sits at a comfortable reading size with generous line height, so longer descriptions stay easy to scan.</p>
            <div className="text-lg font-semibold">Large text</div>
            <small className="text-sm leading-none font-medium">Small text</small>
            <p className="text-sm text-muted-foreground">Muted helper text.</p>
          </div>
        ),
        code: `<p className="text-xl text-muted-foreground">Lead</p>
<p className="leading-7">Paragraph</p>
<div className="text-lg font-semibold">Large</div>
<small className="text-sm leading-none font-medium">Small</small>
<p className="text-sm text-muted-foreground">Muted</p>`,
      },
      {
        title: 'Blockquote, list and inline code',
        align: 'start',
        preview: (
          <div className="flex w-full flex-col gap-4">
            <blockquote className="border-l-2 pl-6 italic">"Every legend starts with a first step through the gate."</blockquote>
            <ul className="ml-6 list-disc [&>li]:mt-2">
              <li>Entry for 2 adults and 2 children</li>
              <li>Priority entry on rides</li>
              <li>Valid for one day</li>
            </ul>
            <p>Use <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold">variant="outline"</code> for secondary actions.</p>
          </div>
        ),
        code: `<blockquote className="border-l-2 pl-6 italic">...</blockquote>
<ul className="ml-6 list-disc [&>li]:mt-2"><li>...</li></ul>
<code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold">code</code>`,
      },
      {
        title: 'Theme fonts',
        align: 'start',
        preview: (
          <div className="flex w-full flex-col gap-2">
            <H>Legends: Gotham · Nickelodeon: Neue Plak</H>
            <p className="text-3xl font-semibold">Aa Bb Cc 0123456789</p>
            <p className="text-sm text-muted-foreground">Switch the theme in the header to see the font change.</p>
          </div>
        ),
        code: `/* Fonts come from the theme tokens, so no class is needed. */
font-family: var(--font-sans);`,
      },
    ],
  },
]
