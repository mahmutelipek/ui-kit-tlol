import { registry } from '@/lib/registry'
import { families } from '@/lib/cards'

export type NavItem = { id: string; label: string }
export type NavGroup = { title: string; items: NavItem[] }

export const nav: NavGroup[] = [
  {
    title: 'Getting Started',
    items: [
      { id: '', label: 'Introduction' },
      { id: 'theming', label: 'Theming' },
    ],
  },
  {
    title: 'Foundations',
    items: [
      { id: 'colors', label: 'Colors' },
      { id: 'radius', label: 'Radius' },
    ],
  },
  {
    title: 'Cards',
    items: [{ id: 'cards', label: 'Overview' }, ...families.map((f) => ({ id: f.id, label: f.title }))],
  },
  {
    title: 'Components',
    items: registry.map((r) => ({ id: r.id, label: r.title })),
  },
]

export const allItems = nav.flatMap((g) => g.items.map((i) => ({ ...i, group: g.title })))
