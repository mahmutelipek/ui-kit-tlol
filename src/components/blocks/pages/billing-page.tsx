import * as React from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Meter } from "@/components/extras/meter"

type BillingInvoice = { id: string; date: string; amount: string; status: string; statusColor?: "green" | "red" | "yellow" | "neutral"; onDownload?: () => void }
type BillingUsage = { label: string; value: number; max: number; valueText: string }
type BillingPageProps = Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode
  plan: { name: string; price: string; period: string; renews: string }
  onChangePlan?: () => void
  onCancel?: () => void
  usage?: BillingUsage[]
  /** The card on file, such as "Visa ending 4242". */
  paymentMethod?: { summary: string; expires: string }
  onUpdatePayment?: () => void
  invoices: BillingInvoice[]
  labels?: { plan?: string; changePlan?: string; cancel?: string; usage?: string; payment?: string; expires?: string; update?: string; invoices?: string; date?: string; amount?: string; status?: string; download?: string; none?: string }
}

/** Billing: the plan, the usage, the card on file and the invoices. */
function BillingPage({ className, title = "Billing", plan, onChangePlan, onCancel, usage = [], paymentMethod, onUpdatePayment, invoices, labels = {}, ...props }: BillingPageProps) {
  const l = { plan: "Current plan", changePlan: "Change plan", cancel: "Cancel plan", usage: "Usage", payment: "Payment method", expires: "Expires", update: "Update", invoices: "Invoices", date: "Date", amount: "Amount", status: "Status", download: "Download", none: "No invoices yet", ...labels }
  return (
    <div data-slot="billing-page" className={cn("@container mx-auto flex w-full max-w-3xl flex-col gap-6 p-4 @md:p-6", className)} {...props}>
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <Card>
        <CardHeader>
          <CardTitle>{l.plan}</CardTitle>
          <CardDescription>{plan.renews}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <p className="m-0 text-3xl font-semibold tracking-tight">{plan.name} <span className="text-base font-normal text-muted-foreground">{plan.price} / {plan.period}</span></p>
          {usage.length > 0 && (
            <section aria-label={l.usage} className="flex flex-col gap-4">
              {usage.map((u) => <Meter key={u.label} label={u.label} value={u.value} max={u.max} valueText={u.valueText} />)}
            </section>
          )}
        </CardContent>
        {(onChangePlan || onCancel) && (
          <CardFooter className="justify-end gap-2">
            {onCancel && <Button variant="ghost" onClick={onCancel}>{l.cancel}</Button>}
            {onChangePlan && <Button onClick={onChangePlan}>{l.changePlan}</Button>}
          </CardFooter>
        )}
      </Card>
      {paymentMethod && (
        <Card>
          <CardHeader><CardTitle>{l.payment}</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap items-center justify-between gap-3">
            <div><p className="m-0 text-sm font-medium">{paymentMethod.summary}</p><p className="m-0 text-sm text-muted-foreground">{l.expires} {paymentMethod.expires}</p></div>
            {onUpdatePayment && <Button variant="outline" onClick={onUpdatePayment}>{l.update}</Button>}
          </CardContent>
        </Card>
      )}
      <Card>
        <CardHeader><CardTitle>{l.invoices}</CardTitle></CardHeader>
        <CardContent>
          {invoices.length === 0 ? <p className="m-0 py-6 text-center text-sm text-muted-foreground">{l.none}</p> : (
            <Table aria-label={l.invoices}>
              <TableHeader><TableRow><TableHead>{l.date}</TableHead><TableHead>{l.amount}</TableHead><TableHead>{l.status}</TableHead><TableHead className="w-24"><span className="sr-only">{l.download}</span></TableHead></TableRow></TableHeader>
              <TableBody>
                {invoices.map((inv) => (
                  <TableRow key={inv.id}>
                    <TableCell>{inv.date}</TableCell>
                    <TableCell className="tabular-nums">{inv.amount}</TableCell>
                    <TableCell><Badge color={inv.statusColor ?? "neutral"} size="sm">{inv.status}</Badge></TableCell>
                    <TableCell className="text-right">{inv.onDownload && <Button variant="ghost" size="sm" onClick={inv.onDownload} aria-label={`${l.download} ${inv.date}`}>{l.download}</Button>}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export { BillingPage, type BillingPageProps, type BillingInvoice, type BillingUsage }
