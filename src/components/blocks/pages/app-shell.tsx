import * as React from "react"
import { ChevronsUpDownIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem,
  SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarRail, SidebarTrigger,
} from "@/components/ui/sidebar"

type NavItem = {
  label: string
  icon?: React.ReactNode
  href?: string
  active?: boolean
  badge?: React.ReactNode
  /** Second level links, shown under the item. */
  children?: { label: string; href?: string; active?: boolean }[]
}
type NavGroup = { label?: string; items: NavItem[] }
type Crumb = { label: string; href?: string }

type AppShellProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** The logo first, then the name in its own element: the name hides when the sidebar folds to icons. */
  brand: React.ReactNode
  groups: NavGroup[]
  user?: { name: string; email?: string; image?: string }
  /** The items of the menu that opens from the user at the bottom. Use DropdownMenuItem. */
  userMenu?: React.ReactNode
  breadcrumb?: Crumb[]
  /** Buttons at the right end of the header. */
  actions?: React.ReactNode
  /** "icon" folds the sidebar to icons, "offcanvas" hides it, "none" keeps it open and fixed. */
  collapsible?: "icon" | "offcanvas" | "none"
  /** Whether the sidebar starts open. */
  defaultOpen?: boolean
  /** Words for screen readers. */
  labels?: { breadcrumb?: string }
  children?: React.ReactNode
}

const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase()

/** A sidebar, a header with a breadcrumb and a place for the page. Pages of an app sit inside it. */
function AppShell({ className, brand, groups, user, userMenu, breadcrumb = [], actions, collapsible = "icon", defaultOpen = true, labels = {}, children, ...props }: AppShellProps) {
  return (
    <SidebarProvider data-slot="app-shell" defaultOpen={defaultOpen} className={cn("@container relative h-full min-h-0 [transform:translateZ(0)] [&_[data-slot=sidebar-container]]:h-full", className)} {...props}>
      <Sidebar collapsible={collapsible}>
        <SidebarHeader>
          <div className="flex items-center gap-2 overflow-hidden px-2 py-1.5 font-semibold whitespace-nowrap group-data-[collapsible=icon]:[&>:not(:first-child)]:hidden [&>svg]:size-5 [&>svg]:shrink-0">{brand}</div>
        </SidebarHeader>
        <SidebarContent>
          {groups.map((g, gi) => (
            <SidebarGroup key={g.label ?? gi}>
              {g.label && <SidebarGroupLabel>{g.label}</SidebarGroupLabel>}
              <SidebarMenu>
                {g.items.map((it) => (
                  <SidebarMenuItem key={it.label}>
                    <SidebarMenuButton asChild={!!it.href} isActive={it.active} tooltip={it.label}>
                      {it.href ? <a href={it.href}>{it.icon}<span>{it.label}</span></a> : <>{it.icon}<span>{it.label}</span></>}
                    </SidebarMenuButton>
                    {it.badge && <SidebarMenuBadge>{it.badge}</SidebarMenuBadge>}
                    {it.children && (
                      <SidebarMenuSub>
                        {it.children.map((c) => (
                          <SidebarMenuSubItem key={c.label}><SidebarMenuSubButton asChild isActive={c.active}><a href={c.href ?? "#"}><span>{c.label}</span></a></SidebarMenuSubButton></SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    )}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </SidebarContent>
        {user && (
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild disabled={!userMenu}>
                    <SidebarMenuButton size="lg" tooltip={user.name}>
                      <Avatar className="size-8 rounded-lg"><AvatarImage src={user.image} alt="" /><AvatarFallback className="rounded-lg">{initials(user.name)}</AvatarFallback></Avatar>
                      <span className="grid flex-1 text-left text-sm leading-tight"><span className="truncate font-medium">{user.name}</span>{user.email && <span className="truncate text-xs text-muted-foreground">{user.email}</span>}</span>
                      {userMenu && <ChevronsUpDownIcon className="ml-auto size-4" />}
                    </SidebarMenuButton>
                  </DropdownMenuTrigger>
                  {userMenu && <DropdownMenuContent side="top" align="start" className="min-w-56">{userMenu}</DropdownMenuContent>}
                </DropdownMenu>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        )}
        <SidebarRail />
      </Sidebar>
      <SidebarInset className="min-w-0">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 data-[orientation=vertical]:h-4" />
          {breadcrumb.length > 0 && (
            <Breadcrumb aria-label={labels.breadcrumb}>
              <BreadcrumbList>
                {breadcrumb.map((c, i) => (
                  <React.Fragment key={c.label}>
                    {i > 0 && <BreadcrumbSeparator className="hidden @md:block" />}
                    <BreadcrumbItem className={i < breadcrumb.length - 1 ? "hidden @md:block" : undefined}>
                      {i === breadcrumb.length - 1 ? <BreadcrumbPage>{c.label}</BreadcrumbPage> : <BreadcrumbLink href={c.href ?? "#"}>{c.label}</BreadcrumbLink>}
                    </BreadcrumbItem>
                  </React.Fragment>
                ))}
              </BreadcrumbList>
            </Breadcrumb>
          )}
          {actions && <div className="ml-auto flex items-center gap-2">{actions}</div>}
        </header>
        <div className="flex min-h-0 flex-1 flex-col overflow-auto">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}

export { AppShell, type NavGroup, type NavItem, type Crumb }
