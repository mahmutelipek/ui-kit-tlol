# Legends UI

shadcn/ui, themed for The Land of Legends. Real shadcn components (`src/components/ui`), docs site in the shadcn style.

Colors and radius come from the Figma variables (Foundations file), through the standard shadcn CSS variables:

- `tokens/tokens.mjs` mirrors the Figma variables; `npm run tokens` generates `src/styles/tokens.css` and `src/themes.generated.ts`.
- `src/styles/kit.css` is the kit's styles in one file. It points `--primary`, `--background`, `--radius` ... at the Theme tokens. `src/styles/index.css` is the docs site on top of it.
- `data-theme="<id>"` switches theme. The themes are one list at the bottom of `tokens/tokens.mjs`. The kits and the docs site have one look and no dark mode, and previews always use `KitScope`.

## Layout

| Where | What |
|---|---|
| `src/components/ui`, `src/components/project`, `src/components/blocks`, `src/components/dialogs` | The kit. Knows no project and no theme by name. |
| `tokens/`, `src/styles/kit.css`, `touch.css`, `theme-fixes.css` | Design values and the styles that read them. |
| `src/projects/legends/` | Everything of one project: logo, cards, store badges, dialog examples with real copy. |
| `src/project.ts` | Which project the docs site shows. |
| `src/lib`, `src/pages`, `src/App.tsx` | The docs site. |

`tests/boundaries.spec.ts` keeps this true: the kit may not import the docs site or a project.

### Blocks

`src/components/blocks/` holds ready-made sections built from the kit, for selling tickets or any other product: Price, Section Header, Product Card, Variant Picker, Cart Item, Coupon Form, Order Summary, Checkout Bar, Contact Form, Guest Form, Payment Form, Order Confirmation, Login Form, Signup Form and Order Card. The Checkout Flow page shows how they fit together. Every word they show, including the words only screen readers read, has a default in English and a prop to replace it (`labels`, `submitLabel`, `wasLabel` ...). They hold no data and no payment code: the Payment Form only collects values, so hand the card fields to your payment provider's hosted fields. Install one with `npx shadcn@latest add <url>/r/product-card.json`; it brings the components it needs. `tests/blocks.spec.ts` uses them like a person would.

### Mobile

`src/components/mobile/` holds parts for phone screens: Bottom Sheet, Action Sheet, Status Bar, Large Title Header, Search Bar, Segmented Control, Swipe Row and Pull to Refresh. Sheets are built on the Drawer, so they open inside a `PortalContainerContext` if you give one (the docs open them inside a phone box). A swipe also has a keyboard way: the left arrow on a Swipe Row opens its actions. Use the device tab on any docs page to see an example at 390 px.

### More components

`src/components/extras/` holds components that shadcn/ui has no page for but most projects end up writing: Combobox, Multi Select, Date Picker and Date Range Picker, File Upload, Rating, Timeline, Split Button, Stat Card, Progress Circle, Password Input, Copy Button, and the chat parts Chat Message, Prompt Input and Thinking Indicator. Also Announcement, Chip, Close Button, Color Picker, Command Palette, Sortable Table, Link Button, Meter, Notification, Number Field, Social Button, Tag Group, Time Field and Tree View. Social Button takes your own logo: the kit ships no brand marks. Like the blocks, they hold no data, every word is a prop with an English default, and they are added with `npx shadcn@latest add <url>/r/combobox.json`. File Upload only collects files; sending them is up to you. `tests/extras.spec.ts` uses them like a person would.

### Page blocks

`src/components/blocks/pages/` holds whole pages made of the parts above: Login Page, Signup Page, Login Split, Signup Split, OTP Verify, Forgot Password, App Shell, Dashboard, Product List, Product Detail, Cart Page, Checkout Page, Order Success Page, Orders Page, Account Settings, Pricing Plans, Billing Page, Team Members, Notification Settings and Integrations Page. The auth pages, the splits and the App Shell fill the height of their parent, so put them in a box with a height (or in a full screen route). The other pages are as tall as their content. Its layout follows the width of its own box (container queries), not the window, so it also works inside a panel. It holds no data: lists, prices and handlers come in as props. `npx shadcn@latest add <url>/r/dashboard.json` brings the page and every part it uses. `tests/blocks-pages.spec.ts` uses them like a person would.

## What the screens use

The kit is cut to what the design sprint screens use, not to what shadcn can do. These numbers come from a read-only scan of seventeen sprint pages (Home, Buy now, Theme Park, Buy Ticket, Profile, My Tickets, Guest Information, Events, Sign in, Sign up, News, Campaigns, Shopping Avenue, Accomodation, ATLAS Chat, My Orders, Ticket Success, My Guests, Profile / Account).

| Part | In the screens | In the kit |
| --- | --- | --- |
| Button | Default, Outline, Ghost, Secondary, Link. Sizes default, sm, lg, icon, icon-sm, icon-lg. xs only inside input groups | all kept. Destructive is not in any screen yet; it stays for delete flows |
| Badge | Default, Outline, Secondary, Destructive, plus status colors (warning, verified) | Ghost and Link are gone |
| Alert | Default, Informative, Success, Destructive, Gradient | unchanged |
| Dialog | one size (sm) | xs, sm, md, lg. xl and full are gone |
| Field | vertical (horizontal for switches and checkboxes) | `responsive` is gone |
| Input group | addons at the start or the end of the line (icon, key hint, check, dropdown, button) | the `block-start` and `block-end` addons are gone |
| Item | Default, Outline | `muted` is gone |
| Cards | about ten named cards (ticket, listing, land carousel, attraction list, campaign, hotel mega, highlight, privileges, ...) | **Content Card** (stacked, side, overlay), **Product Card** and **Info Card** |

The Cards pages in the docs list 22 canonical cards from the Figma kits. In code three components cover them, and no card changes its look:

| Component | Layouts | Covers (canonical cards) |
| --- | --- | --- |
| Content Card | stacked, side, overlay | Base, Main, Highlight, ImageOverlay (default and mega), Category, Campaign, Event, Attraction, Venue, Feature, Product list and wide |
| Product Card | vertical, horizontal | Product, Store, Ticket, Ticket Button |
| Info Card | one | Information, Price Info, Session, Chip, Summary |

Counter and Stepper stay their own parts, since they are controls and not cards.

Rule: a new section gets a layout of an existing card. A new card is added only when no layout fits.

## Add a project theme

1. In `tokens/tokens.mjs` write only the values that differ from the base theme (like `themeNickelodeon`).
2. Add one line to the `themes` list at the bottom of the file: `id`, `label`, `scale` (its brand color scale).
3. `npm run tokens`. The tokens, the theme picker, the previews and the tests pick it up. Code-only fixes go to `src/styles/theme-fixes.css` under `[data-theme="<id>"]`.

## Use the kit in another project

The build writes a shadcn registry to `dist/r/` (and `public/r/`). Set the address it will be served from, then build:

```bash
REGISTRY_URL=https://ui.example.com npm run build
# in the other project (shadcn set up once):
npx shadcn@latest add https://ui.example.com/r/kit-styles.json
npx shadcn@latest add https://ui.example.com/r/button.json
```

Then `@import "./kit/kit.css";` after Tailwind. Without `REGISTRY_URL` the addresses point to `http://localhost:4173` (`npm run preview`).
On Vercel you do not need to set it: the build uses the production address of the project (set `REGISTRY_URL` if you serve the site from your own domain). A build without `REGISTRY_URL` anywhere else prints a warning. For your deploy step set `REGISTRY_STRICT=1`: the build then stops instead of writing localhost addresses.

The other project needs `tailwind-merge` 3 or newer (shadcn's `cn()` uses it). Version 2 does not know Tailwind v4 variable classes such as `h-(--control-height-md)`, so a `className` of `h-12` would not replace the kit's height.

```bash
npm install
npm run dev
```

## Fonts

Legends uses Gotham, Nickelodeon uses Neue Plak. Both are licensed brand fonts. The web files are in `public/fonts/` and are tracked in git: `gotham-300.woff2`, `gotham-400.woff2`, `gotham-500.woff2`, `gotham-700.woff2`, `neue-plak-600.woff2` (declared in `src/styles/fonts.css`).
Keep the repository **private**, or make sure your font license allows publishing web files, before you share it. To stop tracking them, add `public/fonts/` back to `.gitignore`.
Without the files the site falls back to the system font stack.

## Tests

```bash
npx playwright install chromium   # once (or set CHROME_PATH to an installed Chrome)
npm test                          # builds, serves the build and runs everything
npm run test:a11y                 # only the axe accessibility scan
npm run test:pages                # only the "every page opens cleanly" run
```

What is covered: every docs page in both themes at 1440 / 820 / 390 px (no console errors, no horizontal overflow), the four site languages,
focus rings (no default browser outline), core behaviour (theme and mode, search, dialog, sheet, select, tabs, switch, menus) and an
axe WCAG 2 A/AA scan of every component preview in both themes, page titles / 404 / previous-next links, a check that no page shows an untranslated string in TR, RU or DE, and a States parity check: real hover, pressed and keyboard focus must look the same as the cells on the States page.

`tests/blocks.spec.ts` covers the blocks (coupon states, variant keys, the order total, guest field names, payment methods, the checkout flow).

`tests/project.spec.ts` covers the project components (Counter, Stepper, Navigation Bar, Footer, Bottom Nav, Selection Bar). They live in `src/components/project/` and are listed under Project Components in the docs. The Figma coverage page lists where code and Figma differ.

Touch screens: `src/styles/touch.css` gives every control a 44 px hit area when the pointer is coarse (`--touch-target`). Desktop sizes are unchanged. `tests/touch.spec.ts` probes the hit areas on a phone.

`tests/boundaries.spec.ts` needs no browser: it reads the source (kit imports, theme list, registry closure). To also run Firefox and WebKit: `npx playwright install firefox webkit` and `BROWSERS=all npm test`.
