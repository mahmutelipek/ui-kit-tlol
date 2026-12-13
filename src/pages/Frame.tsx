import { useEffect } from 'react'
import { KitScope } from '@/components/kit-scope'
import { TooltipProvider } from '@/components/ui/tooltip'
import { byId } from '@/lib/registry'
import { Settings, type Lang, type Theme } from '@/lib/settings'
import { defaultTheme } from '@/themes.generated'
import { cn } from '@/lib/utils'

const read = (key: string, fallback: string) => { try { return localStorage.getItem(key) || fallback } catch { return fallback } }

/**
 * One example on its own page, with nothing around it. The device tab of the docs shows it in an iframe of
 * phone or tablet width, so media queries answer to that width and not to the docs window.
 * Address: #/_frame/<id>/<index>, or #/_frame/<id>/page for a page block.
 */
export function FramePage() {
  const [, id = '', which = '0'] = window.location.hash.replace(/^#\/?/, '').split('/')
  const item = byId[id]
  const theme = read('legends-theme', defaultTheme) as Theme
  const lang = read('legends-lang', 'en') as Lang
  useEffect(() => {
    document.documentElement.dataset.mode = 'light'
    document.documentElement.dataset.theme = theme
    document.documentElement.lang = lang
  }, [theme, lang])
  if (!item) return <p className="p-4 text-sm">Not found</p>
  const Page = item.page?.Demo
  const ex = item.examples[Number(which)] ?? item.examples[0]
  return (
    <Settings.Provider value={{ theme, mode: 'light', lang }}>
      <TooltipProvider>
        <KitScope className={cn('w-full', Page ? 'h-screen overflow-auto [transform:translateZ(0)]' : 'flex min-h-screen flex-wrap gap-4 p-4 ' + (ex?.align === 'start' ? 'items-start justify-start' : 'items-center justify-center'))}>
          <div data-frame-ready className="contents">{Page ? <Page /> : ex?.preview}</div>
        </KitScope>
      </TooltipProvider>
    </Settings.Provider>
  )
}
