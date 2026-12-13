import { ComponentPreview, H2, P, PageIntro } from '@/components/docs'
import { DownloadBanner, DownloadBar, DownloadButton, StoreBadge, StoreBadges } from '@/projects/legends/store-badge'
import { useT } from '@/lib/i18n'

export const storeToc = [
  { id: 'pair', label: 'Badge pair', depth: 0 },
  { id: 'sizes', label: 'Sizes and tones', depth: 0 },
  { id: 'banner', label: 'Download banner', depth: 0 },
  { id: 'bar', label: 'Sticky mobile bar', depth: 0 },
  { id: 'artwork', label: 'Official artwork', depth: 0 },
]

export function StorePage() {
  const t = useT()
  return (
    <>
      <PageIntro crumbs={['Docs', 'Custom Components', 'Store badges']} title="Store badges" description="Store badges for the mobile app, translated with the site language." />
      <P className="text-muted-foreground">{t('The same badges, in your language: switch the site language in the header.')}</P>

      <H2 id="pair">Badge pair</H2>
      <ComponentPreview
        preview={<StoreBadges />}
        code={`import { StoreBadges } from "@/projects/legends/store-badge"

<StoreBadges appHref="https://apps.apple.com/..." playHref="https://play.google.com/..." />`}
      />

      <H2 id="sizes">Sizes and tones</H2>
      <ComponentPreview
        align="start"
        preview={
          <div className="flex w-full flex-col gap-4">
            {(['sm', 'md', 'lg'] as const).map((s) => (
              <div key={s} className="flex flex-wrap items-center gap-3">
                <StoreBadge store="apple" size={s} />
                <StoreBadge store="google" size={s} tone="light" />
                <StoreBadge store="apple" size={s} tone="brand" />
              </div>
            ))}
            <DownloadButton />
          </div>
        }
        code={`<StoreBadge store="apple" size="sm" />
<StoreBadge store="google" size="md" tone="light" />
<StoreBadge store="apple" size="lg" tone="brand" />

<DownloadButton />   // "Download now" in the site language`}
      />

      <H2 id="banner">Download banner</H2>
      <ComponentPreview
        preview={<DownloadBanner />}
        code={`import { DownloadBanner } from "@/projects/legends/store-badge"

<DownloadBanner />`}
      />

      <H2 id="bar">Sticky mobile bar</H2>
      <ComponentPreview preview={<DownloadBar />} code={`<DownloadBar />`} />

      <H2 id="artwork">Official artwork</H2>
      <P>The drawn badges use neutral icons and text, so they never copy a store logo. For the public site, use the official badge files from Apple and Google and pass them in. Both stores publish one file per language, so pick the one that matches.</P>
      <ComponentPreview
        preview={<p className="text-sm text-muted-foreground">artwork="/badges/app-store-tr.svg"</p>}
        code={`<StoreBadge store="apple" artwork="/badges/app-store-tr.svg" />
<StoreBadge store="google" artwork="/badges/google-play-tr.png" />`}
      />
    </>
  )
}
