import { useEffect, useState, type ReactNode } from 'react'
import { Check, Copy } from 'lucide-react'
import { useT } from '@/lib/i18n'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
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

export function ComponentPreview({ preview, code, align = 'center' }: { preview: ReactNode; code: string; align?: 'center' | 'start' }) {
  const t = useT()
  return (
    <Tabs defaultValue="preview" className="relative mt-4 mb-6 gap-0">
      <TabsList className="mb-2 justify-start">
        <TabsTrigger value="preview">{t('Preview')}</TabsTrigger>
        <TabsTrigger value="code">{t('Code')}</TabsTrigger>
      </TabsList>
      <TabsContent value="preview" className="m-0">
        <KitScope className={cn('flex min-h-[260px] w-full flex-wrap gap-4 rounded-lg border p-6 sm:p-10', align === 'center' ? 'items-center justify-center' : 'items-start justify-start')}>
          {preview}
        </KitScope>
      </TabsContent>
      <TabsContent value="code" className="m-0">
        <CodeBlock code={code} className="min-h-[260px]" />
      </TabsContent>
    </Tabs>
  )
}

/** A page block in a frame of fixed height. The page scrolls inside it, and its own container width decides the layout. */
export function PageBlockPreview({ page }: { page: { height: number; Demo: () => ReactNode; source: () => Promise<string> } }) {
  const t = useT()
  const [tab, setTab] = useState('preview')
  const [code, setCode] = useState<string>()
  useEffect(() => {
    if (tab === 'code' && code === undefined) page.source().then(setCode, () => setCode(''))
  }, [tab, code, page])
  const Demo = page.Demo
  return (
    <Tabs value={tab} onValueChange={setTab} className="relative mt-4 mb-6 gap-0">
      <TabsList className="mb-2 justify-start">
        <TabsTrigger value="preview">{t('Preview')}</TabsTrigger>
        <TabsTrigger value="code">{t('Code')}</TabsTrigger>
      </TabsList>
      <TabsContent value="preview" className="m-0">
        <div data-page-frame className="w-full overflow-hidden rounded-lg border" style={{ height: page.height }}>
          <KitScope className="relative h-full w-full overflow-auto [transform:translateZ(0)]">
            <Demo />
          </KitScope>
        </div>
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
