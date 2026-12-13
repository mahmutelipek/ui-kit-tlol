import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useT } from '@/lib/i18n'

export const alertStates = [
  { id: 'info', label: 'Info', icon: Info, use: 'Neutral news the person can ignore: tips, updates, opening hours.', aria: 'status' },
  { id: 'success', label: 'Success', icon: CircleCheck, use: 'An action finished: booking confirmed, profile saved.', aria: 'status' },
  { id: 'warning', label: 'Warning', icon: TriangleAlert, use: 'Something may go wrong and needs a look: long waits, a ride closing soon.', aria: 'alert' },
  { id: 'error', label: 'Error', icon: CircleAlert, use: 'An action failed and needs a fix: payment declined, form invalid.', aria: 'alert' },
] as const

const copy: Record<string, [string, string]> = {
  info: ['Park opens at 10:00', 'Gates open one hour before the first show.'],
  success: ['Booking confirmed', 'We sent your tickets to your email.'],
  warning: ['Long waits expected', 'Saturday is busy. Book a time slot to skip the queue.'],
  error: ['Payment failed', 'Your card was declined. Try another payment method.'],
}

/** Four states side by side, the quick visual. */
export function AlertStatesDemo() {
  const t = useT()
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      {alertStates.map((s) => (
        <Alert key={s.id} variant={s.id}>
          <s.icon />
          <AlertTitle>{t(copy[s.id][0])}</AlertTitle>
          <AlertDescription>{t(copy[s.id][1])}</AlertDescription>
        </Alert>
      ))}
    </div>
  )
}

/** Definition table: what each state means and which tokens it reads. */
export function AlertStateTable() {
  const t = useT()
  const tokens = [['Background', 'subtle'], ['Border', 'border'], ['Text and icon', 'text']] as const
  return (
    <div className="w-full overflow-x-auto rounded-lg border bg-background">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t('State')}</TableHead>
            <TableHead>{t('Use it for')}</TableHead>
            <TableHead>{t('Background, border, text')}</TableHead>
            <TableHead>{t('Announced')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {alertStates.map((s) => (
            <TableRow key={s.id}>
              <TableCell className="whitespace-nowrap font-medium"><span className="flex items-center gap-2"><s.icon className="size-4" style={{ color: `var(--feedback-${s.id}-text)` }} />{t(s.label)}</span></TableCell>
              <TableCell className="min-w-56 whitespace-normal text-muted-foreground">{t(s.use)}</TableCell>
              <TableCell className="whitespace-nowrap">
                <span className="flex items-center gap-1.5">
                  {tokens.map(([, k]) => <span key={k} className="size-5 shrink-0 rounded border" style={{ background: `var(--feedback-${s.id}-${k})` }} />)}
                  <code className="ml-1 text-xs text-muted-foreground">feedback-{s.id}-*</code>
                </span>
              </TableCell>
              <TableCell className="whitespace-nowrap"><code className="text-xs text-muted-foreground">role="{s.aria}"</code></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
