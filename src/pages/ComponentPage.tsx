import { CodeBlock, ComponentPreview, PageBlockPreview, H2, H3, P, PageIntro } from '@/components/docs'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { PROJECT_KITS, type Item } from '@/lib/registry'
import { BLOCK_IDS } from '@/lib/registry-blocks'
import { PAGE_IDS } from '@/lib/registry-pages'
import { EXTRA_IDS } from '@/lib/registry-extras'
import { MOBILE_IDS } from '@/lib/registry-mobile'
import { registryNames } from '@/registry-names.generated'
import { Rich, useT } from '@/lib/i18n'

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export function tocFor(item: Item) {
  const rest = item.examples.slice(1)
  return [
    ...(item.file || registryNames.has(item.id) ? [{ id: 'installation', label: 'Installation', depth: 0 }] : []),
    { id: 'usage', label: 'Usage', depth: 0 },
    ...(item.props ? [{ id: 'api', label: 'API Reference', depth: 0 }] : []),
    ...(rest.length ? [{ id: 'examples', label: 'Examples', depth: 0 }, ...rest.map((e) => ({ id: `ex-${slug(e.title)}`, label: e.title, depth: 1 }))] : []),
  ]
}

export function ComponentPage({ item }: { item: Item }) {
  const t = useT()
  const main = item.examples[0]
  const name = item.file || item.id
  const inRegistry = registryNames.has(name)
  const isPage = PAGE_IDS.has(item.id)
  const isBlock = BLOCK_IDS.has(item.id) || isPage
  const isExtra = EXTRA_IDS.has(item.id)
  const isMobile = MOBILE_IDS.has(item.id)
  const dir = isMobile ? 'mobile' : isExtra ? 'extras' : isPage ? 'blocks/pages' : isBlock ? 'blocks' : item.id in PROJECT_KITS ? 'project' : 'ui'
  const rest = item.examples.slice(1)
  return (
    <>
      <PageIntro crumbs={['Docs', isMobile ? 'Mobile' : isExtra ? 'More Components' : isPage ? 'Blocks' : isBlock ? 'Block Parts' : item.id in PROJECT_KITS ? 'Project Components' : 'Components', item.title]} title={item.title} description={item.description}>
        <div className="flex gap-2 pt-1">
          {item.platforms?.map((p) => <Badge key={p} variant="secondary">{t(`${p} kit`)}</Badge>)}
        </div>
      </PageIntro>
      {item.page ? <PageBlockPreview page={item.page} id={item.id} /> : <ComponentPreview preview={main.preview} code={main.code} frame={`${item.id}/0`} />}

      {inRegistry || item.file ? <><H2 id="installation">Installation</H2>
      <Tabs defaultValue="cli" className="mt-4 gap-0">
        <TabsList className="mb-2 justify-start">
          <TabsTrigger value="cli">CLI</TabsTrigger>
          <TabsTrigger value="manual">{t('Manual')}</TabsTrigger>
        </TabsList>
        <TabsContent value="cli" className="m-0">
          {inRegistry ? <CodeBlock code={`npx shadcn@latest add ${window.location.origin}/r/${name}.json`} /> : <p className="m-0 text-sm text-muted-foreground">{t('This one is built from other components. Copy the example code, or add the components it uses.')}</p>}
        </TabsContent>
        <TabsContent value="manual" className="m-0">
          <ol className="m-0 flex list-decimal flex-col gap-4 pl-5 text-sm">
            {item.deps && (
              <li className="flex flex-col gap-2">
                <span>{t('Install the dependencies.')}</span>
                <CodeBlock code={`npm install ${item.deps}`} />
              </li>
            )}
            <li><Rich s="Copy <c>src/components/{dir}/{file}.tsx</c> into your project." vars={{ dir, file: name }} /></li>
            <li><Rich s="Add the styles once: run <c>add {url}/r/kit-styles.json</c>, then import <c>kit/kit.css</c> after Tailwind in your main CSS file." vars={{ url: window.location.origin }} /></li>
          </ol>
        </TabsContent>
      </Tabs></> : null}

      <H2 id="usage">Usage</H2>
      <CodeBlock className="mt-4" code={item.usage} />

      {item.props && (
        <>
          <H2 id="api">API Reference</H2>
          <div className="mt-4 rounded-lg border">
            <Table aria-label={`${item.title} props`}>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('Prop')}</TableHead>
                  <TableHead>{t('Type')}</TableHead>
                  <TableHead>{t('Default')}</TableHead>
                  <TableHead>{t('Description')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {item.props.map((p) => (
                  <TableRow key={p.name}>
                    <TableCell className="align-top"><code className="font-mono text-[13px] font-semibold">{p.name}</code></TableCell>
                    <TableCell className="max-w-56 align-top whitespace-normal"><code className="font-mono text-xs break-words text-muted-foreground">{p.type}</code></TableCell>
                    <TableCell className="align-top"><code className="font-mono text-xs">{p.default ?? '–'}</code></TableCell>
                    <TableCell className="min-w-48 align-top whitespace-normal text-muted-foreground">{t(p.description)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </>
      )}

      {rest.length > 0 && (
        <>
          <H2 id="examples">Examples</H2>
          {rest.map((e, i) => (
            <div key={e.title}>
              {e.group && e.group !== rest[i - 1]?.group && (
                <p className="mt-12 border-b pb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">{t(e.group)}</p>
              )}
              <H3 id={`ex-${slug(e.title)}`}>{e.title}</H3>
              <ComponentPreview preview={e.preview} code={e.code} align={e.align} frame={`${item.id}/${i + 1}`} />
            </div>
          ))}
        </>
      )}
      <P className="sr-only">{t('End')}</P>
    </>
  )
}
