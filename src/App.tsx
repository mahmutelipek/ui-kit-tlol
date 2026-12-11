import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Menu, Moon, Search, Sun } from 'lucide-react'
import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Toaster } from '@/components/ui/sonner'
import { LightScope } from '@/components/light-scope'
import { Settings, type Mode, type Theme } from '@/lib/settings'
import { allItems, nav } from '@/lib/nav'
import { byId } from '@/lib/registry'
import { ComponentPage, tocFor } from '@/pages/ComponentPage'
import { Colors, Home, Radius, Theming } from '@/pages/Pages'
import { CardsFamily, CardsOverview, cardsToc } from '@/pages/Cards'
import { byFamily } from '@/lib/cards'
import { cn } from '@/lib/utils'

const readHash = () => window.location.hash.replace(/^#\/?/, '')

function useRoute() {
  const [route, setRoute] = useState(readHash())
  useEffect(() => {
    const on = () => { setRoute(readHash()); window.scrollTo({ top: 0 }) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const go = useCallback((id: string) => { window.location.hash = id ? `/${id}` : '/' }, [])
  return { route, go }
}

function useStored<T extends string>(key: string, attr: 'theme' | 'mode', fallback: T) {
  const [value, setValue] = useState<T>(() => {
    let v = fallback
    try { v = (localStorage.getItem(key) as T) || fallback } catch { /* ignore */ }
    document.documentElement.dataset[attr] = v
    return v
  })
  // Set the attribute before React re-renders, so effects reading CSS variables see the new value.
  const set = useCallback((v: T) => {
    document.documentElement.dataset[attr] = v
    try { localStorage.setItem(key, v) } catch { /* ignore */ }
    setValue(v)
  }, [key, attr])
  return [value, set] as const
}

function SidebarNav({ id, onNavigate }: { id: string; onNavigate?: () => void }) {
  return (
    <nav className="flex flex-col gap-6 text-sm">
      {nav.map((g) => (
        <div key={g.title} className="flex flex-col gap-1">
          <p className="px-2 py-1 text-xs font-medium text-muted-foreground">{g.title}</p>
          {g.items.map((i) => (
            <a
              key={i.id || 'home'}
              href={`#/${i.id}`}
              onClick={onNavigate}
              className={cn(
                'rounded-md px-2 py-1.5 text-[0.8rem] font-medium text-foreground/80 no-underline transition-colors hover:bg-accent hover:text-foreground',
                id === i.id && 'bg-accent text-foreground',
              )}
            >
              {i.label}
            </a>
          ))}
        </div>
      ))}
    </nav>
  )
}

export function App() {
  const { route, go } = useRoute()
  const [theme, setTheme] = useStored<Theme>('legends-theme', 'theme', 'legends')
  const [mode, setMode] = useStored<Mode>('legends-mode', 'mode', 'dark')
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearchOpen((o) => !o) }
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [])

  const id = route.replace(/^\//, '')
  const item = byId[id]
  const toc = useMemo(() => {
    if (item) return tocFor(item)
    if (id === 'cards' || byFamily[id]) return cardsToc(id)
    if (id === '') return [{ id: 'themes', label: 'Two themes', depth: 0 }, { id: 'components', label: 'Components', depth: 0 }]
    if (id === 'theming') return [{ id: 'how', label: 'How it works', depth: 0 }, { id: 'mapping', label: 'Variable mapping', depth: 0 }, { id: 'dark', label: 'Dark mode', depth: 0 }]
    if (id === 'colors') return [{ id: 'semantic', label: 'Semantic', depth: 0 }, { id: 'scale', label: 'Brand scale', depth: 0 }]
    if (id === 'radius') return [{ id: 'scale', label: 'Scale', depth: 0 }, { id: 'tokens', label: 'Figma tokens', depth: 0 }]
    return []
  }, [id, item])

  let page: ReactNode
  if (item) page = <ComponentPage item={item} />
  else if (id === 'cards') page = <CardsOverview go={go} />
  else if (byFamily[id]) page = <CardsFamily id={id} />
  else if (id === 'theming') page = <Theming />
  else if (id === 'colors') page = <Colors />
  else if (id === 'radius') page = <Radius />
  else page = <Home go={go} />

  const open = (to: string) => { go(to); setSearchOpen(false) }

  return (
    <Settings.Provider value={{ theme, mode }}>
      <TooltipProvider>
        <div className="min-h-screen bg-background text-foreground">
          <header className="sticky top-0 z-40 w-full border-b bg-background/90 backdrop-blur">
            <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-1 px-4 md:gap-2 lg:px-6">
              <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu /></Button>
              <a href="#/" className="flex shrink-0 items-center no-underline md:mr-4" aria-label="Legends UI home"><Logo height={28} /></a>
              <nav className="hidden items-center gap-4 text-sm font-medium lg:flex">
                <a href="#/" className="text-foreground/80 no-underline hover:text-foreground">Docs</a>
                <a href="#/button" className="text-foreground/80 no-underline hover:text-foreground">Components</a>
                <a href="#/theming" className="text-foreground/80 no-underline hover:text-foreground">Theming</a>
              </nav>
              <div className="flex-1" />
              <Button variant="outline" className="hidden w-48 justify-start gap-2 font-normal text-muted-foreground md:inline-flex lg:w-64" onClick={() => setSearchOpen(true)}>
                <Search /> Search documentation...
                <kbd className="pointer-events-none ml-auto rounded border bg-muted px-1.5 font-mono text-[10px]">⌘K</kbd>
              </Button>
              <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSearchOpen(true)} aria-label="Search"><Search /></Button>
              <Select value={theme} onValueChange={(v) => setTheme(v as Theme)}>
                <SelectTrigger size="sm" className="w-[112px] sm:w-[140px]" aria-label="Theme"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="legends">Legends</SelectItem>
                  <SelectItem value="nickelodeon">Nickelodeon</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="ghost" size="icon" onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')} aria-label="Toggle mode">
                {mode === 'dark' ? <Sun /> : <Moon />}
              </Button>
            </div>
          </header>

          <div className="mx-auto flex max-w-[1400px] px-4 lg:px-6">
            <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-56 shrink-0 lg:block">
              <ScrollArea className="h-full py-6 pr-4"><SidebarNav id={id} /></ScrollArea>
            </aside>
            <main className="min-w-0 flex-1 py-6 lg:py-8 xl:px-8">
              <div className="mx-auto max-w-2xl">{page}<div className="h-24" /></div>
            </main>
            <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-52 shrink-0 py-8 xl:block">
              {toc.length > 0 && (
                <>
                  <p className="mb-2 text-sm font-medium">On This Page</p>
                  <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[0.8rem]">
                    {toc.map((t) => (
                      <li key={t.id} className={t.depth ? 'pl-3' : ''}>
                        <a
                          href={`#/${id}`}
                          onClick={(e) => { e.preventDefault(); document.getElementById(t.id)?.scrollIntoView({ behavior: 'smooth' }) }}
                          className="text-muted-foreground no-underline transition-colors hover:text-foreground"
                        >
                          {t.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </aside>
          </div>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetContent side="left" className="w-64 p-4">
              <SheetHeader className="p-0"><SheetTitle>Menu</SheetTitle></SheetHeader>
              <ScrollArea className="h-full"><SidebarNav id={id} onNavigate={() => setMenuOpen(false)} /></ScrollArea>
            </SheetContent>
          </Sheet>

          <CommandDialog open={searchOpen} onOpenChange={setSearchOpen} title="Search" description="Search documentation">
            <CommandInput placeholder="Search documentation..." />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              {nav.map((g) => (
                <CommandGroup key={g.title} heading={g.title}>
                  {allItems.filter((i) => i.group === g.title).map((i) => (
                    <CommandItem key={i.id || 'home'} value={`${g.title} ${i.label}`} onSelect={() => open(i.id)}>{i.label}</CommandItem>
                  ))}
                </CommandGroup>
              ))}
            </CommandList>
          </CommandDialog>
        </div>
        <LightScope className="contents"><Toaster /></LightScope>
      </TooltipProvider>
    </Settings.Provider>
  )
}
