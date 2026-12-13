import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Globe, Menu, Moon, Search, Sun } from 'lucide-react'
import { project } from '@/project'
import { Button } from '@/components/ui/button'
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Toaster } from '@/components/ui/sonner'
import { KitScope } from '@/components/kit-scope'
import { Settings, type Lang, type Mode, type Theme } from '@/lib/settings'
import { defaultTheme, themes } from '@/themes.generated'
import { LANGS, translate, useT } from '@/lib/i18n'
import { allItems, nav } from '@/lib/nav'
import { byId } from '@/lib/registry'
import { ComponentPage, tocFor } from '@/pages/ComponentPage'
import { PAGE_IDS } from '@/lib/registry-pages'
import { Colors, Home, NotFound, Radius, Theming } from '@/pages/Pages'
import { SetupPage, setupToc } from '@/pages/Setup'
import { StatesPage, statesToc } from '@/pages/States'
import { FigmaCoveragePage, coverageToc } from '@/pages/FigmaCoverage'
import { CardsFamily, cardsToc } from '@/projects/legends/pages/Cards'
import { byFamily } from '@/projects/legends/cards-data'
import { StorePage, storeToc } from '@/projects/legends/pages/Store'
import { BadgesPage, badgesToc } from '@/pages/Badges'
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

function useStored<T extends string>(key: string, attr: 'theme' | 'mode' | 'lang', fallback: T) {
  const [value, setValue] = useState<T>(() => {
    let v = fallback
    try { v = (localStorage.getItem(key) as T) || fallback } catch { /* ignore */ }
    if (attr === 'lang') document.documentElement.lang = v; else document.documentElement.dataset[attr] = v
    return v
  })
  // Set the attribute before React re-renders, so effects reading CSS variables see the new value.
  const set = useCallback((v: T) => {
    if (attr === 'lang') document.documentElement.lang = v; else document.documentElement.dataset[attr] = v
    try { localStorage.setItem(key, v) } catch { /* ignore */ }
    setValue(v)
  }, [key, attr])
  return [value, set] as const
}

function SidebarNav({ id, onNavigate }: { id: string; onNavigate?: () => void }) {
  const t = useT()
  return (
    <nav className="flex flex-col gap-6 text-sm">
      {nav.map((g) => (
        <div key={g.title} className="flex flex-col gap-1">
          <p className="px-2 py-1 text-xs font-medium text-muted-foreground">{t(g.title)}</p>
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
              {t(i.label)}
            </a>
          ))}
        </div>
      ))}
    </nav>
  )
}

export function App() {
  const { route, go } = useRoute()
  const [theme, setTheme] = useStored<Theme>('legends-theme', 'theme', defaultTheme)
  const [mode, setMode] = useStored<Mode>('legends-mode', 'mode', 'dark')
  const [lang, setLang] = useStored<Lang>('legends-lang', 'lang', 'en')
  const t = (s: string) => translate(lang, s)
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
    if (byFamily[id]) return cardsToc(id)
    if (id === 'store-badges') return storeToc
    if (id === 'badges') return badgesToc
    if (id === 'states') return statesToc
    if (id === 'figma-coverage') return coverageToc
    if (id === 'setup') return setupToc
    if (id === '') return [{ id: 'themes', label: 'Every theme', depth: 0 }, { id: 'components', label: 'Components', depth: 0 }]
    if (id === 'theming') return [{ id: 'how', label: 'How it works', depth: 0 }, { id: 'mapping', label: 'Variable mapping', depth: 0 }, { id: 'dark', label: 'Dark mode', depth: 0 }]
    if (id === 'colors') return [{ id: 'semantic', label: 'Semantic', depth: 0 }, { id: 'scale', label: 'Brand scale', depth: 0 }]
    if (id === 'radius') return [{ id: 'scale', label: 'Scale', depth: 0 }, { id: 'tokens', label: 'Figma tokens', depth: 0 }]
    return []
  }, [id, item])

  const known = !!item || !!byFamily[id] || ['', 'store-badges', 'badges', 'theming', 'colors', 'radius', 'states', 'figma-coverage', 'setup'].includes(id)
  const pageTitle = item?.title ?? byFamily[id]?.title ?? allItems.find((i) => i.id === id)?.label ?? ''
  useEffect(() => {
    document.title = !known ? 'Page not found - Legends UI' : id === '' ? 'Legends UI' : `${pageTitle} - Legends UI`
  }, [id, known, pageTitle])
  const flat = allItems
  const at = flat.findIndex((i) => i.id === id)
  const prev = at > 0 ? flat[at - 1] : undefined
  const next = at >= 0 && at < flat.length - 1 ? flat[at + 1] : undefined

  let page: ReactNode
  if (!known) page = <NotFound go={go} />
  else if (item) page = <ComponentPage item={item} />
  else if (byFamily[id]) page = <CardsFamily id={id} />
  else if (id === 'store-badges') page = <StorePage />
  else if (id === 'badges') page = <BadgesPage />
  else if (id === 'theming') page = <Theming />
  else if (id === 'colors') page = <Colors />
  else if (id === 'radius') page = <Radius />
  else if (id === 'states') page = <StatesPage />
  else if (id === 'figma-coverage') page = <FigmaCoveragePage />
  else if (id === 'setup') page = <SetupPage />
  else page = <Home go={go} />

  const open = (to: string) => { go(to); setSearchOpen(false) }

  return (
    <Settings.Provider value={{ theme, mode, lang }}>
      <TooltipProvider>
        <div className="min-h-screen bg-background text-foreground">
          <a
            href="#/"
            onClick={(e) => { e.preventDefault(); const m = document.getElementById('main-content'); m?.focus(); m?.scrollIntoView() }}
            className="sr-only z-50 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground no-underline focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
          >
            {t('Skip to content')}
          </a>
          <header className="sticky top-0 z-40 w-full border-b bg-background/90 backdrop-blur">
            <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-0.5 px-2 sm:gap-1 sm:px-4 md:gap-2 lg:px-6">
              <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMenuOpen(true)} aria-label={t('Open menu')}><Menu /></Button>
              <a href="#/" className="flex shrink-0 items-center no-underline md:mr-4" aria-label={`${project.name} home`}><project.Logo height={28} className="h-5 w-auto sm:h-7" /></a>
              <nav className="hidden items-center gap-4 text-sm font-medium lg:flex">
                <a href="#/" className="text-foreground/80 no-underline hover:text-foreground">{t('Docs')}</a>
                <a href="#/button" className="text-foreground/80 no-underline hover:text-foreground">{t('Components')}</a>
                <a href="#/theming" className="text-foreground/80 no-underline hover:text-foreground">{t('Theming')}</a>
              </nav>
              <div className="flex-1" />
              <Button variant="outline" className="hidden w-48 justify-start gap-2 font-normal text-muted-foreground md:inline-flex lg:w-64" onClick={() => setSearchOpen(true)}>
                <Search /> {t('Search documentation...')}
                <kbd className="pointer-events-none ml-auto rounded border bg-muted px-1.5 font-mono text-[10px]">⌘K</kbd>
              </Button>
              <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSearchOpen(true)} aria-label={t('Search')}><Search /></Button>
              <Select value={theme} onValueChange={(v) => setTheme(v as Theme)}>
                <SelectTrigger size="sm" className="w-[96px] px-2 sm:w-[140px] sm:px-3" aria-label={t('Theme')}><SelectValue /></SelectTrigger>
                <SelectContent>
                  {themes.map((th) => <SelectItem key={th.id} value={th.id}>{th.label}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={lang} onValueChange={(v) => setLang(v as Lang)}>
                <SelectTrigger size="sm" className="w-[60px] gap-1 px-1.5 sm:w-[72px] sm:px-2" aria-label={t('Language')}><Globe className="size-4 shrink-0" /><SelectValue>{lang.toUpperCase()}</SelectValue></SelectTrigger>
                <SelectContent align="end">
                  {LANGS.map((l) => <SelectItem key={l.id} value={l.id}>{l.label}</SelectItem>)}
                </SelectContent>
              </Select>
              <Button variant="ghost" size="icon" onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')} aria-label={t('Toggle mode')}>
                {mode === 'dark' ? <Sun /> : <Moon />}
              </Button>
            </div>
          </header>

          <div className="mx-auto flex max-w-[1400px] px-4 lg:px-6">
            <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-56 shrink-0 lg:block">
              <ScrollArea className="h-full py-6 pr-4"><SidebarNav id={id} /></ScrollArea>
            </aside>
            <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 py-6 outline-none lg:py-8 xl:px-8">
              <div className={cn('mx-auto', id === 'states' ? 'max-w-4xl' : PAGE_IDS.has(id) ? 'max-w-5xl' : 'max-w-2xl')}>
                {page}
                {known && (prev || next) && (
                  <nav aria-label={t('Page navigation')} className="mt-16 flex items-center justify-between gap-4 border-t pt-6">
                    {prev ? <Button asChild variant="outline" className="min-w-0 max-w-[48%]"><a href={`#/${prev.id}`}><ChevronLeft /><span className="truncate">{t(prev.label)}</span></a></Button> : <span />}
                    {next ? <Button asChild variant="outline" className="min-w-0 max-w-[48%]"><a href={`#/${next.id}`}><span className="truncate">{t(next.label)}</span><ChevronRight /></a></Button> : <span />}
                  </nav>
                )}
                <div className="h-24" />
              </div>
            </main>
            <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-52 shrink-0 py-8 xl:block">
              {toc.length > 0 && (
                <>
                  <p className="mb-2 text-sm font-medium">{t('On This Page')}</p>
                  <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[0.8rem]">
                    {toc.map((tc) => (
                      <li key={tc.id} className={tc.depth ? 'pl-3' : ''}>
                        <a
                          href={`#/${id}`}
                          onClick={(e) => { e.preventDefault(); document.getElementById(tc.id)?.scrollIntoView({ behavior: 'smooth' }) }}
                          className="text-muted-foreground no-underline transition-colors hover:text-foreground"
                        >
                          {t(tc.label)}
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
              <SheetHeader className="p-0"><SheetTitle>{t('Menu')}</SheetTitle></SheetHeader>
              <ScrollArea className="h-full"><SidebarNav id={id} onNavigate={() => setMenuOpen(false)} /></ScrollArea>
            </SheetContent>
          </Sheet>

          <CommandDialog open={searchOpen} onOpenChange={setSearchOpen} title={t('Search')} description={t('Search documentation')}>
            <CommandInput placeholder={t('Search documentation...')} />
            <CommandList>
              <CommandEmpty>{t('No results found.')}</CommandEmpty>
              {nav.map((g) => (
                <CommandGroup key={g.title} heading={t(g.title)}>
                  {allItems.filter((i) => i.group === g.title).map((i) => (
                    <CommandItem key={i.id || 'home'} value={`${g.title} ${i.label} ${t(i.label)}`} onSelect={() => open(i.id)}>{t(i.label)}</CommandItem>
                  ))}
                </CommandGroup>
              ))}
            </CommandList>
          </CommandDialog>
        </div>
        <KitScope className="contents"><Toaster /></KitScope>
      </TooltipProvider>
    </Settings.Provider>
  )
}
