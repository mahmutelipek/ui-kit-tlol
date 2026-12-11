import { Code, CodeBlock, ComponentPreview, H2, H3, P, PageIntro } from '@/components/docs'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import type { Item } from '@/lib/registry'

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export function tocFor(item: Item) {
  const rest = item.examples.slice(1)
  return [
    { id: 'installation', label: 'Installation', depth: 0 },
    { id: 'usage', label: 'Usage', depth: 0 },
    ...(rest.length ? [{ id: 'examples', label: 'Examples', depth: 0 }, ...rest.map((e) => ({ id: `ex-${slug(e.title)}`, label: e.title, depth: 1 }))] : []),
  ]
}

export function ComponentPage({ item }: { item: Item }) {
  const main = item.examples[0]
  const rest = item.examples.slice(1)
  return (
    <>
      <PageIntro crumbs={['Docs', 'Components', item.title]} title={item.title} description={item.description}>
        <div className="flex gap-2 pt-1">
          {item.platforms?.map((p) => <Badge key={p} variant="secondary">{p} kit</Badge>)}
        </div>
      </PageIntro>
      <ComponentPreview preview={main.preview} code={main.code} />

      <H2 id="installation">Installation</H2>
      <Tabs defaultValue="cli" className="mt-4 gap-0">
        <TabsList className="mb-2 justify-start">
          <TabsTrigger value="cli">CLI</TabsTrigger>
          <TabsTrigger value="manual">Manual</TabsTrigger>
        </TabsList>
        <TabsContent value="cli" className="m-0">
          <CodeBlock code={`npx shadcn@latest add ${item.file}`} />
        </TabsContent>
        <TabsContent value="manual" className="m-0">
          <ol className="m-0 flex list-decimal flex-col gap-4 pl-5 text-sm">
            {item.deps && (
              <li className="flex flex-col gap-2">
                <span>Install the dependencies.</span>
                <CodeBlock code={`npm install ${item.deps}`} />
              </li>
            )}
            <li>Copy <Code>src/components/ui/{item.file}.tsx</Code> into your project.</li>
            <li>Add the theme once: <Code>src/styles/index.css</Code>, <Code>tokens.css</Code> and <Code>dark.css</Code>.</li>
          </ol>
        </TabsContent>
      </Tabs>

      <H2 id="usage">Usage</H2>
      <CodeBlock className="mt-4" code={item.usage} />

      {rest.length > 0 && (
        <>
          <H2 id="examples">Examples</H2>
          {rest.map((e) => (
            <div key={e.title}>
              <H3 id={`ex-${slug(e.title)}`}>{e.title}</H3>
              <ComponentPreview preview={e.preview} code={e.code} align={e.align} />
            </div>
          ))}
        </>
      )}
      <P className="sr-only">End</P>
    </>
  )
}
