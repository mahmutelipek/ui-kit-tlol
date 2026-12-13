import { CodeBlock, H2, P, PageIntro } from '@/components/docs'
import { Rich } from '@/lib/i18n'
import { themes } from '@/themes.generated'

export const setupToc = [
  { id: 'install', label: 'Add it to a project', depth: 0 },
  { id: 'theme', label: 'Pick a theme', depth: 0 },
  { id: 'new-theme', label: 'Add a theme for a new project', depth: 0 },
  { id: 'structure', label: 'What lives where', depth: 0 },
]

export function SetupPage() {
  const origin = window.location.origin
  return (
    <>
      <PageIntro crumbs={['Docs', 'Setup']} title="Setup" description="Use the kit in any project, and add the next project to it." />
      <H2 id="install">Add it to a project</H2>
      <P><Rich s="The kit has its own shadcn registry. The styles come first, then any component. Your project needs shadcn set up once (<c>components.json</c> and <c>cn</c> in <c>lib/utils</c>)." /></P>
      <CodeBlock className="mt-4" code={`npx shadcn@latest add ${origin}/r/kit-styles.json\nnpx shadcn@latest add ${origin}/r/button.json`} />
      <P><Rich s="Then import the styles once, after Tailwind, in your main CSS file." /></P>
      <CodeBlock className="mt-4" code={`@import "tailwindcss";\n@import "tw-animate-css";\n@import "./kit/kit.css";`} />
      <H2 id="theme">Pick a theme</H2>
      <P><Rich s="A theme is a <c>data-theme</c> value on any element. Everything inside follows it." /></P>
      <CodeBlock className="mt-4" code={themes.map((t) => `<html data-theme="${t.id}">`).join('\n')} />
      <H2 id="new-theme">Add a theme for a new project</H2>
      <ol className="mt-4 flex list-decimal flex-col gap-3 pl-5 text-sm leading-7">
        <li><Rich s="In <c>tokens/tokens.mjs</c> write the values the theme changes, next to <c>themeNickelodeon</c>. List only what differs from the base theme." /></li>
        <li><Rich s="Add one line to the <c>themes</c> list at the bottom of that file: id, label and the name of its brand color scale." /></li>
        <li><Rich s="Run <c>npm run tokens</c>. The tokens, the theme picker, the previews and every test pick the new theme up on their own." /></li>
        <li><Rich s="If the theme needs a fix in code only (a font weight, a secondary color), add it to <c>src/styles/theme-fixes.css</c> under its own <c>data-theme</c> selector." /></li>
      </ol>
      <H2 id="structure">What lives where</H2>
      <ul className="mt-4 flex flex-col gap-2 text-sm leading-7">
        <li><Rich s="<c>src/components/ui</c> and <c>src/components/project</c>: the kit. No project or theme name inside." /></li>
        <li><Rich s="<c>tokens/</c> and <c>src/styles/kit.css</c>: the design values and the styles that read them." /></li>
        <li><Rich s="<c>src/projects/legends</c>: what belongs to one project: its logo, cards, store badges and dialog examples with real copy." /></li>
        <li><Rich s="<c>src/project.ts</c>: which project this docs site shows." /></li>
      </ul>
    </>
  )
}
