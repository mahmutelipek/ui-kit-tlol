# Changelog

## 0.9.0

- Fewer variants, taken from a scan of seventeen sprint pages: Dialog `xl` and `full` sizes, Field `responsive`, Item `muted` and the input group `block-start` and `block-end` addons are gone. No screen and no example used them. The README has the table of what the screens use.

## 0.8.0

- Cards are one family now: Content Card (stacked, side and overlay layouts) and Info Card, next to Product Card. The sprint's ten or more named cards map onto these. The README has a table of what the screens use.
- Badge has no Ghost and Link variants: no screen and no example used them.

## 0.7.1

- The docs site is light only. The mode toggle and `dark.css` are gone.

## 0.7.0

- Added after a look at BoardUI's component list. More components (`src/components/extras`): Announcement, Chip, Close Button, Color Picker, Command Palette, Sortable Table, Link Button, Meter, Notification, Number Field, Social Button, Tag Group, Time Field, Tree View.
- Page blocks: Billing Page, Team Members, Notification Settings, Integrations Page.
- The main docs chunk limit is now 1000 kB (it was 900).

## 0.6.0

- Device tab: every example in the docs has a Desktop / Tablet / Mobile switch. Tablet and mobile show the example alone in an iframe of 768 or 390 px (`#/_frame/<id>/<index>`), so media queries answer to that width. Page blocks are in it too.
- Mobile (`src/components/mobile`): Bottom Sheet, Action Sheet, Status Bar, Large Title Header, Search Bar, Segmented Control, Swipe Row, Pull to Refresh. They are marked as App kit and work with touch, mouse and keyboard.
- The check that every docs string has a translation is gone. Strings without a row show in English.

## 0.5.0

- More Components (`src/components/extras`): Combobox, Multi Select, Date Picker (and Date Range Picker), File Upload, Rating, Timeline, Split Button, Stat Card, Progress Circle, Password Input, Copy Button, Chat Message, Prompt Input, Thinking Indicator. They are built from the kit's own parts, are in the registry as `registry:component`, and every word they show is a prop.
- The test that keeps words out of the code now covers `extras` too.

## 0.4.0

- Page blocks (`src/components/blocks/pages`): Login Page, Signup Page, Login Split, Signup Split, OTP Verify, Forgot Password, App Shell, Dashboard, Product List, Product Detail, Cart Page, Checkout Page, Order Success Page, Orders Page, Account Settings, Pricing Plans. Each is a whole page built from the parts, with data and handlers as props. They are in the registry as `registry:block`.
- The docs show a page block in a frame, with its own source in the Code tab. The demos, the page code and the chart library load only when a page block is opened.
- The earlier 15 blocks are now called Block Parts in the docs. Their names and install commands did not change.
- Product Card has a `relative` root, so a badge sits on its own card.

## 0.3.2

- On Vercel the registry addresses use the project's production address by themselves. Before, a deploy without `REGISTRY_URL` pointed every install at localhost.

## 0.3.1

- `tailwind-merge` 3: a `className` now replaces the kit's `h-(--control-height-md)` style classes instead of sitting next to them.
- The kit no longer has `dark:` classes. The docs site keeps its dark look for its own controls (`dark.css`).
- Blocks: every word, including screen reader text and placeholders, has a prop (`labels`, `wasLabel`, `includedLabel` ...). A test keeps it that way.
- A build without `REGISTRY_URL` warns; `REGISTRY_STRICT=1` makes it fail.
- GitHub Actions runs the tests on every push to `main` and on pull requests.
- Removed `scripts/push-to-github.sh`.

## 0.3.0

- Blocks (`src/components/blocks`): Price, Section Header, Product Card, Variant Picker, Cart Item, Coupon Form, Order Summary, Checkout Bar, Contact Form, Guest Form, Payment Form, Order Confirmation, Login Form, Signup Form, Order Card. A Checkout Flow page shows them together. They are in the registry as `registry:block`.
- Chart examples load only on the Chart page. The 490 kB chart library is no longer fetched on the first visit.
- Brand fonts (Gotham, Neue Plak) are tracked in git. Keep the repository private.

## 0.2.0

- Themes come from one list (`tokens/tokens.mjs`). A new project theme is one list line, and the picker, previews and tests follow.
- The kit is separated from the docs site and from the Legends project (`src/projects/legends`). A test keeps it that way.
- The kit has its own shadcn registry (`npm run registry`, served at `/r/<name>.json`). Install commands in the docs use it.
- `src/styles/kit.css` bundles the kit's styles. `dark:` classes no longer follow the visitor's system setting.
- Project components: Counter, Stepper, Navigation Bar, Footer, Bottom Nav, Selection Bar.
- 44 px touch targets on touch screens (`touch.css`).
- Dark mode is for the docs site only. `LightScope` is now `KitScope`.
- Pages: Setup, Figma coverage, States. API tables for about 55 components. Four languages (EN, TR, RU, DE).
- Build: big libraries split into their own files (main file 1.75 MB to 0.74 MB).

## 0.1.0

First version: shadcn components on the Figma tokens, docs site, Legends and Nickelodeon themes.
