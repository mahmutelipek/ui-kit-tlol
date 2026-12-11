import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { useSettings, type Theme } from '@/lib/settings'
import { cn } from '@/lib/utils'

/*
 * The docs site can be dark, the components never are.
 * LightScope re-declares the light Theme tokens for its subtree and gives portaled content
 * (dialog, select, tooltip, ...) a container inside that subtree, so it stays light too.
 */
const PortalContainerContext = createContext<HTMLElement | null>(null)
export const usePortalContainer = () => useContext(PortalContainerContext) ?? undefined

export function LightScope({ children, className, theme: forced }: { children: ReactNode; className?: string; theme?: Theme }) {
  const settings = useSettings()
  const theme = forced ?? settings.theme
  const [el, setEl] = useState<HTMLElement | null>(null)
  return (
    <div
      data-theme="legends"
      data-preview
      className="contents [color-scheme:light]"
      // Demo links use href="#"; without this they would change the docs route and jump to the home page.
      onClickCapture={(e) => {
        if ((e.target as HTMLElement).closest?.('a[href="#"]')) e.preventDefault()
      }}
    >
      <div data-theme={theme} ref={setEl} className={cn('bg-background text-foreground', className)} style={{ fontFamily: 'var(--font-family-body)', fontWeight: 'var(--font-style-regular)' }}>
        <PortalContainerContext.Provider value={el}>{children}</PortalContainerContext.Provider>
      </div>
    </div>
  )
}

/** Reads CSS variables as the components see them (light), for the current theme. */
export function useLightVars(names: string[]) {
  const { theme } = useSettings()
  const [values, setValues] = useState<Record<string, string>>({})
  useEffect(() => {
    const outer = document.createElement('div')
    outer.dataset.theme = 'legends'
    outer.dataset.preview = ''
    outer.style.display = 'none'
    const inner = document.createElement('div')
    inner.dataset.theme = theme
    outer.appendChild(inner)
    document.body.appendChild(outer)
    const cs = getComputedStyle(inner)
    const v: Record<string, string> = {}
    names.forEach((n) => (v[n] = cs.getPropertyValue(n).trim()))
    document.body.removeChild(outer)
    setValues(v)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme])
  return values
}
