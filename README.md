# Legends UI

shadcn/ui, themed for The Land of Legends. Real shadcn components (`src/components/ui`), docs site in the shadcn style.

Colors and radius come from the Figma variables (Foundations file), through the standard shadcn CSS variables:

- `tokens/tokens.mjs` mirrors the Figma variables; `npm run tokens` generates `src/styles/tokens.css`.
- `src/styles/index.css` points `--primary`, `--background`, `--radius` ... at the Theme tokens.
- `data-theme="legends" | "nickelodeon"` switches theme, `data-mode="light" | "dark"` switches mode (dark values are code-only, `src/styles/dark.css`).

```bash
npm install
npm run dev
```
