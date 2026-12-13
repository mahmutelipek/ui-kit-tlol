import type { ComponentType } from 'react'

// Card inventory read from the two Figma kits (Website UI Kit "Custom Cards", App UI Kit "Cards").
// action: same = identical size in both kits, safe to merge; variant = becomes a variant of the canonical card;
// rename = keep, fix the name; review = needs a design decision; other = not a card.
export type Action = 'keep' | 'same' | 'variant' | 'rename' | 'review' | 'other'
export type Row = { name: string; kit: 'Web' | 'App'; size: string; action: Action; note?: string }
export type Family = { id: string; title: string; description: string; canonical: string[]; rows: Row[] }

const r = (kit: 'Web' | 'App', name: string, size: string, action: Action, note?: string): Row => ({ name, kit, size, action, note })

export const families: Family[] = [
  {
    id: 'cards-base', title: 'Base cards',
    description: 'Content card with media, text and an action. Everything else is built on this.',
    canonical: ['Card/Base', 'Card/Main', 'Card/Highlight'],
    rows: [
      r('Web', 'Card / Base (set, 4 variants)', '1532×331', 'keep', 'canonical'),
      r('Web', 'Card / Base', '344×485', 'same', 'same size as App BaseCard'),
      r('App', 'BaseCard', '344×485', 'same', 'merge with Card/Base'),
      r('Web', 'Card / Main', '411×851', 'keep', 'canonical'),
      r('Web', 'Main Card (set)', '989×891', 'variant', 'size=wide of Card/Main'),
      r('Web', 'Highligh Card (set)', '879×460', 'rename', 'typo → Card/Highlight'),
    ],
  },
  {
    id: 'cards-media', title: 'Media cards',
    description: 'Image first. Text sits on top of the image or in a small label.',
    canonical: ['Card/ImageOverlay (size: default, mega)', 'Card/Category', 'Card/Campaign'],
    rows: [
      r('Web', 'Card / Image Overlay', '344×409', 'same', 'same size as App ImageOverlayCard'),
      r('App', 'ImageOverlayCard', '344×409', 'same', 'merge with Card/ImageOverlay'),
      r('Web', 'ImageOverlay Mega Card', '1280×485', 'variant', 'size=mega'),
      r('Web', 'Card / Category (set)', '1056×478', 'keep'),
      r('Web', 'Campaign Card', '411×380', 'keep'),
    ],
  },
  {
    id: 'cards-product', title: 'Product and store cards',
    description: 'Things you can buy: souvenirs, food, store locations.',
    canonical: ['Card/Product (layout: vertical, wide, list)', 'Card/Store'],
    rows: [
      r('Web', 'Card / Product (set, 4)', '954×713', 'keep', 'canonical'),
      r('Web', 'Product Card (set, 2)', '1777×568', 'variant', 'duplicate of Card/Product'),
      r('Web', 'Card / Product Base', '302×452', 'variant', 'layout=vertical'),
      r('App', 'Product Card', '370×548', 'variant', 'App size of Card/Product'),
      r('Web', 'Card / Product Wide (set, 9)', '1267×1314', 'variant', 'layout=wide'),
      r('Web', 'Card / Wide Product', '343×150', 'variant', 'layout=wide, compact'),
      r('Web', 'Card / Store (set, 4)', '839×925', 'keep'),
      r('Web', 'Card / Store Info (set, 2)', '1056×721', 'variant', 'variant of Card/Store'),
      r('Web', 'ItemListCell', '846×132', 'variant', 'layout=list (title, text, tag, price)'),
    ],
  },
  {
    id: 'cards-event', title: 'Event and venue cards',
    description: 'Events, attractions, hotels, restaurants and rooms.',
    canonical: ['Card/Event (size: default, wide, mega)', 'Card/Attraction', 'Card/Venue (type: hotel, restaurant, room)', 'Card/Feature (size: default, wide)', 'Card/Countdown'],
    rows: [
      r('Web', 'Card / Event (set, 4)', '527×2083', 'keep', 'canonical'),
      r('Web', 'Event Card', '903×240', 'variant', 'size=wide'),
      r('Web', 'Event Mega Card', '411×468', 'variant', 'size=mega'),
      r('Web', 'event status (set, 4)', '192×199', 'other', 'sub-component (Badge)'),
      r('Web', 'Attraction Card', '411×276', 'keep', 'canonical'),
      r('Web', 'Attraction Card (2nd)', '411×484', 'variant', 'size=tall'),
      r('Web', 'Hotel Card', '411×567', 'variant', 'Card/Venue type=hotel'),
      r('Web', 'Restaurant Card', '411×408', 'variant', 'Card/Venue type=restaurant'),
      r('App', 'Room Card', '402×475', 'variant', 'Card/Venue type=room'),
      r('Web', 'Card / Countdown (set, 6)', '954×1246', 'keep'),
      r('Web', 'Card/Land (set, 4)', '2112×1423', 'variant', 'Card/Feature: time, tag, title, text, button'),
      r('Web', 'Card / Crazy (set, 3)', '2112×1266', 'variant', 'Card/Feature size=default (has Device prop)'),
      r('Web', 'Card / Crazy Wide (set, 4)', '1670×3705', 'variant', 'Card/Feature size=wide'),
      r('Web', 'Card / Future', '521×328', 'variant', 'Card/Feature with a bottom info bar'),
    ],
  },
  {
    id: 'cards-ticket', title: 'Ticket cards',
    description: 'Choosing, showing and buying tickets.',
    canonical: ['Card/Ticket (platform: web, app)', 'Card/TicketButton', 'Card/TicketHeader'],
    rows: [
      r('Web', 'Card / Ticket (set, 14)', '1320×2450', 'keep', 'canonical'),
      r('Web', 'Ticket Card', '411×732', 'variant', 'platform=web'),
      r('App', 'Ticket Card', '330×516', 'variant', 'platform=app'),
      r('Web', 'Card / Ticket Button', '370×104', 'same', 'same size as App Ticket Button'),
      r('App', 'Ticket Button', '370×104', 'same', 'merge with Card/TicketButton'),
      r('Web', 'Ticket Detail Header', '343×118', 'same', '2 px height difference, check'),
      r('App', 'Ticket Detail Header', '343×120', 'same', 'merge with Card/TicketHeader'),
    ],
  },
  {
    id: 'cards-info', title: 'Info and summary cards',
    description: 'Prices, summaries, sessions and small information blocks.',
    canonical: ['Card/Information (type: note, payment)', 'Card/PriceInfo', 'Card/Summary (type: product, checkout, purchased, discounts)', 'Card/Session', 'Card/Chip', 'Card/Counter'],
    rows: [
      r('Web', 'Card / Information (×2)', '370×256', 'same', 'two copies on the Web page'),
      r('App', 'Information Card', '370×256', 'same', 'merge into one Card/Information'),
      r('Web', 'Card / Price Info', '383×88', 'keep', 'canonical'),
      r('Web', 'Price Info (set, 2)', '817×203', 'variant', 'layout=wide'),
      r('App', 'Price Info', '311×72', 'variant', 'size=compact'),
      r('Web', 'Card / Product Summary', '379×120', 'keep', 'canonical'),
      r('App', 'Card / Product Summary', '343×120', 'variant', 'size=compact'),
      r('Web', 'Card / Checkout Summary', '411×1064', 'variant', 'type=checkout'),
      r('Web', 'Purchased Item Card', '938×504', 'variant', 'type=purchased, Web'),
      r('App', 'Purchased Item Card', '370×487', 'variant', 'type=purchased, App'),
      r('Web', 'Session', '821×92', 'keep', 'canonical'),
      r('App', 'Session', '346×92', 'variant', 'size=compact'),
      r('Web', 'session items (set, 3)', '663×80', 'variant', 'part of Card/Session'),
      r('App', 'Session Items (set, 3)', '305×80', 'variant', 'part of Card/Session'),
      r('App', 'Chip/Information Card', '165×66', 'keep', 'Card/Chip'),
      r('App', 'Counter Card', '311×72', 'keep', 'Card/Counter'),
      r('Web', 'Total Earnings Info', '370×164', 'variant', 'Card/Summary type=discounts (header + coupon rows)'),
      r('App', 'Card/Payment MIR Card', '370×73', 'variant', 'Card/Information type=payment (note + card logos)'),
      r('App', 'Result', '375×735', 'other', 'full screen (icon, order number, buttons): a template, not a card'),
      r('Web', 'Card / Brand', '112×112', 'other', 'only an aspect-ratio logo tile: move to Brand logos'),
      r('App', 'toast', '343×60', 'other', 'use Sonner'),
      r('App', 'FAQ Accordion / Accordion item', '387×164', 'other', 'use Accordion'),
      r('App', 'Selection', '190×36', 'other', 'use Toggle group / Tabs'),
    ],
  },
]

export const byFamily: Record<string, Family> = Object.fromEntries(families.map((f) => [f.id, f]))

type Mod = { title: string; default: ComponentType }
const mods = import.meta.glob<Mod>('/src/projects/*/cards/*/*.tsx', { eager: true })
const raws = import.meta.glob<string>('/src/projects/*/cards/*/*.tsx', { eager: true, query: '?raw', import: 'default' })

const dir: Record<string, string> = { base: 'cards-base', media: 'cards-media', product: 'cards-product', event: 'cards-event', ticket: 'cards-ticket', info: 'cards-info' }

export type CardExample = { title: string; Demo: ComponentType; code: string }
export const examplesOf = (familyId: string): CardExample[] =>
  Object.keys(mods)
    .filter((p) => dir[p.split('/cards/')[1].split('/')[0]] === familyId)
    .sort()
    .map((p) => ({ title: mods[p].title, Demo: mods[p].default, code: raws[p] }))

export const stats = () => {
  const rows = families.flatMap((f) => f.rows)
  const cards = rows.filter((x) => x.action !== 'other')
  return { total: cards.length, canonical: families.reduce((n, f) => n + f.canonical.length, 0), same: rows.filter((x) => x.action === 'same').length, review: rows.filter((x) => x.action === 'review').length, other: rows.filter((x) => x.action === 'other').length }
}
