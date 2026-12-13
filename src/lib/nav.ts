import { registry, PROJECT_KITS } from '@/lib/registry'
import { BLOCK_IDS } from '@/lib/registry-blocks'
import { PAGE_IDS } from '@/lib/registry-pages'
import { EXTRA_IDS } from '@/lib/registry-extras'
import { MOBILE_IDS } from '@/lib/registry-mobile'
import { families } from '@/projects/legends/cards-data'

export type NavItem = { id: string; label: string }
export type NavGroup = { title: string; items: NavItem[] }

export const nav: NavGroup[] = [
  {
    title: 'Getting Started',
    items: [
      { id: '', label: 'Introduction' },
      { id: 'setup', label: 'Setup' },
      { id: 'theming', label: 'Theming' },
    ],
  },
  {
    title: 'Foundations',
    items: [
      { id: 'colors', label: 'Colors' },
      { id: 'radius', label: 'Radius' },
      { id: 'states', label: 'States' },
      { id: 'figma-coverage', label: 'Figma coverage' },
    ],
  },
  {
    title: 'Custom Components',
    items: [...families.map((f) => ({ id: f.id, label: f.title })), { id: 'badges', label: 'Badges' }, { id: 'store-badges', label: 'Store badges' }],
  },
  {
    title: 'Project Components',
    items: registry.filter((r) => r.id in PROJECT_KITS).map((r) => ({ id: r.id, label: r.title })),
  },
  {
    title: 'Mobile',
    items: registry.filter((r) => MOBILE_IDS.has(r.id)).map((r) => ({ id: r.id, label: r.title })),
  },
  {
    title: 'More Components',
    items: registry.filter((r) => EXTRA_IDS.has(r.id)).map((r) => ({ id: r.id, label: r.title })),
  },
  {
    title: 'Blocks',
    items: registry.filter((r) => PAGE_IDS.has(r.id)).map((r) => ({ id: r.id, label: r.title })),
  },
  {
    title: 'Block Parts',
    items: registry.filter((r) => BLOCK_IDS.has(r.id)).map((r) => ({ id: r.id, label: r.title })),
  },
  {
    title: 'Components',
    items: registry.filter((r) => !(r.id in PROJECT_KITS) && !BLOCK_IDS.has(r.id) && !PAGE_IDS.has(r.id) && !EXTRA_IDS.has(r.id) && !MOBILE_IDS.has(r.id)).map((r) => ({ id: r.id, label: r.title })),
  },
]

export const allItems = nav.flatMap((g) => g.items.map((i) => ({ ...i, group: g.title })))
