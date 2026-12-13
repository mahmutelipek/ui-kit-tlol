import { Download, Play, Smartphone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { translate, type Lang } from '@/lib/i18n'
import { useSettings } from '@/lib/settings'
import { cn } from '@/lib/utils'

export type Store = 'apple' | 'google'

const meta: Record<Store, { caption: string; name: string; full: string; icon: ReactNode }> = {
  apple: { caption: 'Download on the', name: 'App Store', full: 'Download on the App Store', icon: <Smartphone className="size-full" /> },
  google: { caption: 'Get it on', name: 'Google Play', full: 'Get it on Google Play', icon: <Play className="size-full fill-current" /> },
}

const sizes = {
  sm: 'h-10 gap-2 rounded-lg px-3 [&_svg]:size-5 [&_[data-caption]]:text-[10px] [&_[data-name]]:text-sm',
  md: 'h-12 gap-2.5 rounded-xl px-4 [&_svg]:size-6 [&_[data-caption]]:text-[11px] [&_[data-name]]:text-base',
  lg: 'h-14 gap-3 rounded-xl px-5 [&_svg]:size-7 [&_[data-caption]]:text-xs [&_[data-name]]:text-lg',
}

const tones = {
  dark: 'bg-foreground text-background hover:opacity-90',
  light: 'bg-background text-foreground border border-border hover:bg-muted',
  brand: 'bg-primary text-primary-foreground hover:opacity-90',
}

type BadgeProps = {
  store: Store
  size?: keyof typeof sizes
  tone?: keyof typeof tones
  href?: string
  /** language of the labels; defaults to the language of the site */
  lang?: Lang
  /** image URL of the official badge from Apple or Google. When set, it replaces the drawn badge. */
  artwork?: string
  className?: string
}

/**
 * A download badge for the mobile app. The drawn version uses neutral icons and text only,
 * so it never copies a store logo. For the real store badge, pass the official artwork you
 * get from Apple or Google (their brand guidelines require it for the public site).
 */
export function StoreBadge({ store, size = 'md', tone = 'dark', href = '#', lang, artwork, className }: BadgeProps) {
  const ctx = useSettings().lang
  const l = lang ?? ctx
  const m = meta[store]
  const label = translate(l, m.full)
  if (artwork) {
    return (
      <a href={href} aria-label={label} className={cn('inline-flex rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-(--focus-ring)', className)}>
        <img src={artwork} alt={label} className={cn(size === 'sm' ? 'h-10' : size === 'md' ? 'h-12' : 'h-14', 'w-auto')} />
      </a>
    )
  }
  return (
    <a
      href={href}
      aria-label={label}
      className={cn('inline-flex shrink-0 items-center no-underline outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-(--focus-ring)', sizes[size], tones[tone], className)}
    >
      {m.icon}
      <span className="flex flex-col items-start leading-none">
        <span data-caption className="opacity-80">{translate(l, m.caption)}</span>
        <span data-name className="mt-0.5 font-semibold">{m.name}</span>
      </span>
    </a>
  )
}

/** App Store and Google Play badges side by side. */
export function StoreBadges(props: Omit<BadgeProps, 'store'> & { appHref?: string; playHref?: string }) {
  const { appHref, playHref, className, ...rest } = props
  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      <StoreBadge store="apple" href={appHref} {...rest} />
      <StoreBadge store="google" href={playHref} {...rest} />
    </div>
  )
}

/** "Download now" call to action, translated with the site language. */
export function DownloadButton({ lang, size = 'default', className, href = '#' }: { lang?: Lang; size?: 'default' | 'sm' | 'lg'; className?: string; href?: string }) {
  const ctx = useSettings().lang
  return (
    <Button asChild size={size} className={className}>
      <a href={href}><Download />{translate(lang ?? ctx, 'Download now')}</a>
    </Button>
  )
}

/** Large banner with a title, a short text, the download button and both badges. */
export function DownloadBanner({ lang, className }: { lang?: Lang; className?: string }) {
  const ctx = useSettings().lang
  const l = lang ?? ctx
  return (
    <section className={cn('flex w-full flex-col items-start gap-6 overflow-hidden rounded-(--card-radius) bg-primary p-6 text-primary-foreground sm:flex-row sm:items-center sm:justify-between sm:p-8', className)}>
      <div className="flex max-w-md flex-col gap-4">
        <h3 className="text-2xl font-semibold sm:text-3xl">{translate(l, 'Get the Legends app')}</h3>
        <p className="text-primary-foreground/80">{translate(l, 'Tickets, maps and wait times in your pocket.')}</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button asChild variant="secondary" size="lg"><a href="#"><Download />{translate(l, 'Download now')}</a></Button>
          <StoreBadges lang={l} size="sm" tone="light" />
        </div>
      </div>
      <div aria-hidden className="hidden h-36 w-20 shrink-0 rounded-2xl border-4 border-primary-foreground/70 bg-primary-foreground/15 sm:block" />
    </section>
  )
}

/** Compact bar for the bottom of a phone screen. */
export function DownloadBar({ lang, className }: { lang?: Lang; className?: string }) {
  const ctx = useSettings().lang
  const l = lang ?? ctx
  return (
    <div className={cn('flex w-full max-w-sm items-center gap-3 rounded-xl border bg-card p-3 shadow-sm', className)}>
      <span aria-hidden className="size-10 shrink-0 rounded-lg bg-primary" />
      <span className="flex min-w-0 flex-1 flex-col leading-tight">
        <span className="truncate text-sm font-semibold">{translate(l, 'Get the Legends app')}</span>
        <span className="truncate text-xs text-muted-foreground">{translate(l, 'Free')}</span>
      </span>
      <DownloadButton lang={l} size="sm" />
    </div>
  )
}
