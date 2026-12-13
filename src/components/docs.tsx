import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Check, Copy, Monitor, Smartphone, Tablet } from 'lucide-react'
import { useT } from '@/lib/i18n'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { KitScope } from '@/components/kit-scope'
import { cn } from '@/lib/utils'

export function CodeBlock({ code, className }: { code: string; className?: string }) {
  const t = useT()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch { /* ignore */ }
  }
  return (
    <div className={cn('relative rounded-lg border bg-zinc-950 text-zinc-50 dark:bg-zinc-900/60', className)}>
      <Button variant="ghost" size="icon-sm" onClick={copy} className="absolute right-2 top-2 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-50 dark:hover:bg-zinc-800" aria-label={t('Copy code')}>
        {copied ? <Check /> : <Copy />}
      </Button>
      <pre tabIndex={0} className="m-0 max-h-[450px] overflow-auto p-4 pr-12 font-mono text-[13px] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export type Device = 'desktop' | 'tablet' | 'mobile'
const widths: Record<Exclude<Device, 'desktop'>, number> = { tablet: 768, mobile: 390 }

/** Desktop shows the example in the page. Tablet and mobile show it alone in an iframe of that width, so media queries answer to it. */
export function DeviceSwitch({ value, onChange }: { value: Device; onChange: (d: Device) => void }) {
  const t = useT()
  return (
    <ToggleGroup type="single" variant="outline" size="sm" value={value} onValueChange={(v) => { if (v) onChange(v as Device) }} aria-label={t('Device')}>
      <ToggleGroupItem value="desktop" aria-label={t('Desktop')}><Monitor /></ToggleGroupItem>
      <ToggleGroupItem value="tablet" aria-label={t('Tablet')}><Tablet /></ToggleGroupItem>
      <ToggleGroupItem value="mobile" aria-label={t('Mobile')}><Smartphone /></ToggleGroupItem>
    </ToggleGroup>
  )
}

export function DeviceFrame({ device, frame, height }: { device: Exclude<Device, 'desktop'>; frame: string; height?: number }) {
  const ref = useRef<HTMLIFrameElement>(null)
  const [h, setH] = useState(height ?? 360)
  useEffect(() => {
    if (height) return
    const el = ref.current
    if (!el) return
    let ro: ResizeObserver | undefined
    const fit = () => {
      const doc = el.contentDocument
      if (!doc?.body) return
      setH(Math.max(240, Math.min(900, doc.documentElement.scrollHeight)))
    }
    const onLoad = () => { fit(); const doc = el.contentDocument; if (doc?.body) { ro = new ResizeObserver(fit); ro.observe(doc.body) } }
    el.addEventListener('load', onLoad)
    if (el.contentDocument?.readyState === 'complete') onLoad()
    return () => { el.removeEventListener('load', onLoad); ro?.disconnect() }
  }, [height, frame, device])
  return (
    <div data-device-frame={device} className="flex w-full justify-center overflow-x-auto rounded-lg border bg-muted/40 p-4">
      <iframe key={frame} ref={ref} title={`${device} preview`} src={`${window.location.pathname}#/_frame/${frame}`} style={{ width: widths[device], height: h }} className="max-w-full shrink-0 rounded-md border bg-background shadow-sm" />
    </div>
  )
}

export function ComponentPreview({ preview, code, align = 'center', frame }: { preview: ReactNode; code: string; align?: 'center' | 'start'; /** `<id>/<index>`: with it a device switch appears. */ frame?: string }) {
  const t = useT()
  const [device, setDevice] = useState<Device>('desktop')
  return (
    <Tabs defaultValue="preview" className="relative mt-4 mb-6 gap-0">
      <div className="mb-2 flex items-center justify-between gap-2">
        <TabsList className="justify-start">
          <TabsTrigger value="preview">{t('Preview')}</TabsTrigger>
          <TabsTrigger value="code">{t('Code')}</TabsTrigger>
        </TabsList>
        {frame && <DeviceSwitch value={device} onChange={setDevice} />}
      </div>
      <TabsContent value="preview" className="m-0">
        {device !== 'desktop' && frame ? <DeviceFrame device={device} frame={frame} /> : <KitScope className={cn('flex min-h-[260px] w-full flex-wrap gap-4 rounded-lg border p-6 sm:p-10', align === 'center' ? 'items-center justify-center' : 'items-start justify-start')}>
          {preview}
        </KitScope>}
      </TabsContent>
      <TabsContent value="code" className="m-0">
        <CodeBlock code={code} className="min-h-[260px]" />
      </TabsContent>
    </Tabs>
  )
}

/** A page block in a frame of fixed height. The page scrolls inside it, and its own container width decides the layout. */
export function PageBlockPreview({ page, id }: { page: { height: number; Demo: () => ReactNode; source: () => Promise<string> }; id: string }) {
  const t = useT()
  const [tab, setTab] = useState('preview')
  const [code, setCode] = useState<string>()
  const [device, setDevice] = useState<Device>('desktop')
  useEffect(() => {
    if (tab === 'code' && code === undefined) page.source().then(setCode, () => setCode(''))
  }, [tab, code, page])
  const Demo = page.Demo
  return (
    <Tabs value={tab} onValueChange={setTab} className="relative mt-4 mb-6 gap-0">
      <div className="mb-2 flex items-center justify-between gap-2">
        <TabsList className="justify-start">
          <TabsTrigger value="preview">{t('Preview')}</TabsTrigger>
          <TabsTrigger value="code">{t('Code')}</TabsTrigger>
        </TabsList>
        <DeviceSwitch value={device} onChange={setDevice} />
      </div>
      <TabsContent value="preview" className="m-0">
        {device !== 'desktop' ? <DeviceFrame device={device} frame={`${id}/page`} height={page.height} /> : <div data-page-frame className="w-full overflow-hidden rounded-lg border" style={{ height: page.height }}>
          <KitScope className="relative h-full w-full overflow-auto [transform:translateZ(0)]">
            <Demo />
          </KitScope>
        </div>}
      </TabsContent>
      <TabsContent value="code" className="m-0">
        <CodeBlock code={code ?? ''} className="[&_pre]:max-h-[560px]" />
      </TabsContent>
    </Tabs>
  )
}

export function H2({ id, children }: { id: string; children: ReactNode }) {
  const t = useT()
  return <h2 id={id} className="mt-12 scroll-m-20 border-b pb-2 text-2xl font-semibold tracking-tight first:mt-0">{typeof children === 'string' ? t(children) : children}</h2>
}

export function H3({ id, children }: { id?: string; children: ReactNode }) {
  const t = useT()
  return <h3 id={id} className="mt-8 scroll-m-20 text-xl font-semibold tracking-tight">{typeof children === 'string' ? t(children) : children}</h3>
}

export function P({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('leading-7 [&:not(:first-child)]:mt-4', className)}>{children}</p>
}

export function Code({ children }: { children: ReactNode }) {
  return <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-[0.8rem]">{children}</code>
}

export function PageIntro({ title, description, crumbs, children }: { title: string; description: string; crumbs: string[]; children?: ReactNode }) {
  const t = useT()
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
        {crumbs.map((c, i) => (
          <span key={c} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>/</span>}
            <span className={i === crumbs.length - 1 ? 'text-foreground' : ''}>{t(c)}</span>
          </span>
        ))}
      </div>
      <h1 className="scroll-m-20 text-4xl font-bold tracking-tight">{t(title)}</h1>
      <p className="text-balance text-[1.05rem] text-muted-foreground sm:text-base">{t(description)}</p>
      {children}
    </div>
  )
}
