import * as React from "react"
import { SearchIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

type Member = { id: string; name: string; email: string; role: string; status?: string; avatar?: string }
type TeamMembersProps = Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode
  description?: React.ReactNode
  members: Member[]
  /** The roles a person can have. */
  roles: { value: string; label: string }[]
  onRoleChange?: (id: string, role: string) => void
  onRemove?: (id: string) => void
  onInvite?: () => void
  labels?: { invite?: string; search?: string; role?: string; remove?: string; none?: string }
}

const initials = (n: string) => n.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase()

/** The people of a team: a search field, a row for each person with a role and a remove button. */
function TeamMembers({ className, title = "Team", description, members, roles, onRoleChange, onRemove, onInvite, labels = {}, ...props }: TeamMembersProps) {
  const l = { invite: "Invite", search: "Search people", role: "Role of", remove: "Remove", none: "Nobody matches", ...labels }
  const [q, setQ] = React.useState("")
  const shown = members.filter((m) => `${m.name} ${m.email}`.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <div data-slot="team-members" className={cn("@container mx-auto flex w-full max-w-3xl flex-col gap-4 p-4 @md:p-6", className)} {...props}>
      <Card>
        <CardHeader className="gap-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><CardTitle><h1 className="m-0 text-2xl font-semibold tracking-tight">{title}</h1></CardTitle>{description && <CardDescription>{description}</CardDescription>}</div>
            {onInvite && <Button onClick={onInvite}>{l.invite}</Button>}
          </div>
          <div className="relative"><SearchIcon aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" /><Input type="search" aria-label={l.search} value={q} onChange={(e) => setQ(e.target.value)} className="pl-9" /></div>
        </CardHeader>
        <CardContent>
          <ul className="m-0 flex list-none flex-col divide-y p-0">
            {shown.map((m) => (
              <li key={m.id} className="flex flex-wrap items-center gap-3 py-3">
                <Avatar><AvatarImage src={m.avatar} alt="" /><AvatarFallback>{initials(m.name)}</AvatarFallback></Avatar>
                <div className="min-w-40 flex-1"><p className="m-0 flex items-center gap-2 text-sm font-medium">{m.name}{m.status && <Badge color="yellow" size="sm">{m.status}</Badge>}</p><p className="m-0 truncate text-sm text-muted-foreground">{m.email}</p></div>
                <NativeSelect aria-label={`${l.role} ${m.name}`} value={m.role} onChange={(e) => onRoleChange?.(m.id, e.target.value)} className="w-32">
                  {roles.map((r) => <NativeSelectOption key={r.value} value={r.value}>{r.label}</NativeSelectOption>)}
                </NativeSelect>
                {onRemove && <Button variant="ghost" size="sm" onClick={() => onRemove(m.id)} aria-label={`${l.remove} ${m.name}`}>{l.remove}</Button>}
              </li>
            ))}
            {shown.length === 0 && <li className="py-6 text-center text-sm text-muted-foreground">{l.none}</li>}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}

export { TeamMembers, type TeamMembersProps, type Member }
