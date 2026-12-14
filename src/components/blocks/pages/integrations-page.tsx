import * as React from "react"
import { SearchIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { TagGroup } from "@/components/extras/tag-group"

type Integration = { id: string; name: string; description: string; icon: React.ReactNode; category: string; connected?: boolean }
type IntegrationsPageProps = Omit<React.ComponentProps<"div">, "title" | "onChange"> & {
  title?: React.ReactNode
  integrations: Integration[]
  categories: { value: string; label: string }[]
  onConnect: (id: string) => void
  onDisconnect: (id: string) => void
  labels?: { search?: string; categories?: string; connect?: string; disconnect?: string; connected?: string; none?: string }
}

/** The services that can be connected: a search field, categories to filter by and a card for each service. */
function IntegrationsPage({ className, title = "Integrations", integrations, categories, onConnect, onDisconnect, labels = {}, ...props }: IntegrationsPageProps) {
  const l = { search: "Search integrations", categories: "Categories", connect: "Connect", disconnect: "Disconnect", connected: "Connected", none: "Nothing matches", ...labels }
  const [q, setQ] = React.useState("")
  const [cats, setCats] = React.useState<string[]>([])
  const shown = integrations.filter((i) => (cats.length === 0 || cats.includes(i.category)) && `${i.name} ${i.description}`.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <div data-slot="integrations-page" className={cn("@container mx-auto flex w-full max-w-5xl flex-col gap-4 p-4 @md:p-6", className)} {...props}>
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <div className="flex flex-col gap-3">
        <div className="relative max-w-sm"><SearchIcon aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" /><Input type="search" aria-label={l.search} value={q} onChange={(e) => setQ(e.target.value)} className="pl-9" /></div>
        <TagGroup label={l.categories} tags={categories} selected={cats} onSelectedChange={setCats} />
      </div>
      {shown.length === 0 ? <p role="status" className="m-0 py-10 text-center text-sm text-muted-foreground">{l.none}</p> : (
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 @xl:grid-cols-2 @4xl:grid-cols-3">
          {shown.map((i) => (
            <li key={i.id} className="contents">
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-center gap-3"><span aria-hidden className="flex size-10 items-center justify-center rounded-md border bg-muted [&_svg]:size-5">{i.icon}</span><CardTitle className="flex-1">{i.name}</CardTitle>{i.connected && <Badge color="green" size="sm">{l.connected}</Badge>}</div>
                  <CardDescription>{i.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1" />
                <CardFooter className="justify-end">
                  {i.connected ? <Button variant="outline" onClick={() => onDisconnect(i.id)} aria-label={`${l.disconnect} ${i.name}`}>{l.disconnect}</Button> : <Button onClick={() => onConnect(i.id)} aria-label={`${l.connect} ${i.name}`}>{l.connect}</Button>}
                </CardFooter>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export { IntegrationsPage, type IntegrationsPageProps, type Integration }
