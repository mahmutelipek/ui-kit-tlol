import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"

type NotificationChannel = { id: string; label: string }
type NotificationTopic = { id: string; label: string; description?: string }
type NotificationSettingsProps = Omit<React.ComponentProps<"div">, "title" | "onChange"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  /** The columns: for example email, push and text. */
  channels: NotificationChannel[]
  /** The rows: what the person is told about. */
  topics: NotificationTopic[]
  /** Which `${topic}:${channel}` pairs are on. */
  enabled: string[]
  onChange: (topic: string, channel: string, on: boolean) => void
  /** The words of a switch. `{topic}` and `{channel}` are replaced. */
  switchLabel?: string
  topicHeader?: string
}

/** A grid of switches: a row for each topic and a column for each channel. */
function NotificationSettings({ className, title = "Notifications", description, channels, topics, enabled, onChange, switchLabel = "{topic} by {channel}", topicHeader = "Topic", ...props }: NotificationSettingsProps) {
  return (
    <div data-slot="notification-settings" className={cn("@container mx-auto flex w-full max-w-3xl flex-col gap-4 p-4 @md:p-6", className)} {...props}>
      <Card>
        <CardHeader><CardTitle><h1 className="m-0 text-2xl font-semibold tracking-tight">{title}</h1></CardTitle>{description && <CardDescription>{description}</CardDescription>}</CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-muted-foreground">
                <th scope="col" className="py-2 pr-4 font-medium">{topicHeader}</th>
                {channels.map((c) => <th key={c.id} scope="col" className="w-20 py-2 text-center font-medium">{c.label}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y">
              {topics.map((t) => (
                <tr key={t.id}>
                  <th scope="row" className="py-3 pr-4 text-left font-normal"><span className="block font-medium">{t.label}</span>{t.description && <span className="block text-muted-foreground">{t.description}</span>}</th>
                  {channels.map((c) => (
                    <td key={c.id} className="py-3 text-center">
                      <Switch aria-label={switchLabel.replace("{topic}", t.label).replace("{channel}", c.label)} checked={enabled.includes(`${t.id}:${c.id}`)} onCheckedChange={(v) => onChange(t.id, c.id, v)} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}

export { NotificationSettings, type NotificationSettingsProps, type NotificationChannel, type NotificationTopic }
