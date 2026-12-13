import * as React from "react"
import { cn } from "@/lib/utils"

type FooterColumn = { title: string; links: { label: string; href: string }[] }

/** Site footer: brand block, link columns and a legal line. Columns stack in a narrow container. */
function Footer({
  brand, description, columns, legal, social, className, ...props
}: Omit<React.ComponentProps<"footer">, "children"> & { brand: React.ReactNode; description?: string; columns: FooterColumn[]; legal?: React.ReactNode; social?: React.ReactNode }) {
  return (
    <footer data-slot="footer" className={cn("@container w-full bg-muted/50", className)} {...props}>
      <div className="grid gap-8 px-4 py-10 @xl:grid-cols-[1.4fr_repeat(3,1fr)] @xl:px-8">
        <div className="flex flex-col gap-3">
          {brand}
          {description && <p className="max-w-xs text-sm text-muted-foreground">{description}</p>}
          {social && <div className="flex gap-2">{social}</div>}
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title} className="flex flex-col gap-2">
            <h2 className="text-sm font-semibold">{c.title}</h2>
            <ul className="flex flex-col gap-1.5">
              {c.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="rounded-sm text-sm text-muted-foreground outline-none hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-(--focus-ring)">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      {legal && <div className="border-t px-4 py-4 text-xs text-muted-foreground @xl:px-8">{legal}</div>}
    </footer>
  )
}

export { Footer }
export type { FooterColumn }
