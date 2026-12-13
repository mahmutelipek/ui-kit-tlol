/**
 * Badge color pool. Every stop points at a color primitive (src/styles/tokens.css),
 * so the same table drives the component and the docs page.
 * `theme` follows the active theme (each theme brand color) through the action tokens.
 */
export type BadgeColor =
  | 'neutral' | 'theme' | 'purple' | 'blue' | 'turquoise' | 'green' | 'lime'
  | 'yellow' | 'amber' | 'orange' | 'red' | 'pink' | 'gold'

export type BadgeStops = {
  label: string
  /** primitive names without the --color- prefix, or a raw css var for the theme color */
  solid: string
  solidOn: string
  subtle: string
  subtleText: string
  line: string
}

const t = (name: string) => `var(--${name})`

export const badgeColors: Record<BadgeColor, BadgeStops> = {
  neutral:   { label: 'Neutral',   solid: 'gray-700',         solidOn: 'base-white',      subtle: 'gray-100',         subtleText: 'gray-700',         line: 'gray-300' },
  theme:     { label: 'Theme',     solid: '@action-primary-default', solidOn: '@action-primary-on', subtle: '@action-secondary-default', subtleText: '@action-secondary-on', line: '@action-secondary-pressed' },
  purple:    { label: 'Purple',    solid: 'nick-purple-500',  solidOn: 'base-white',      subtle: 'nick-purple-100',  subtleText: 'nick-purple-600',  line: 'nick-purple-300' },
  blue:      { label: 'Blue',      solid: 'blue-400',         solidOn: 'base-white',      subtle: 'blue-100',         subtleText: 'blue-600',         line: 'blue-200' },
  turquoise: { label: 'Turquoise', solid: 'turquoise-500',    solidOn: 'base-white',      subtle: 'turquoise-100',    subtleText: 'turquoise-600',    line: 'turquoise-200' },
  green:     { label: 'Green',     solid: 'success-700',      solidOn: 'base-white',      subtle: 'success-100',      subtleText: 'success-700',      line: 'success-300' },
  lime:      { label: 'Lime',      solid: 'nick-green-600',   solidOn: 'base-white',      subtle: 'nick-green-100',   subtleText: 'nick-green-700',   line: 'nick-green-300' },
  yellow:    { label: 'Yellow',    solid: 'nick-yellow-400',  solidOn: 'nick-yellow-900', subtle: 'nick-yellow-100',  subtleText: 'nick-yellow-800',  line: 'nick-yellow-300' },
  amber:     { label: 'Amber',     solid: 'warning-500',      solidOn: 'gray-950',        subtle: 'warning-100',      subtleText: 'warning-700',      line: 'warning-300' },
  orange:    { label: 'Orange',    solid: 'orange-700',       solidOn: 'base-white',      subtle: 'orange-100',       subtleText: 'orange-800',       line: 'orange-300' },
  red:       { label: 'Red',       solid: 'error-600',        solidOn: 'base-white',      subtle: 'error-100',        subtleText: 'error-700',        line: 'error-300' },
  pink:      { label: 'Pink',      solid: 'pink-500',         solidOn: 'base-white',      subtle: 'pink-50',          subtleText: 'pink-700',         line: 'pink-200' },
  gold:      { label: 'Gold',      solid: 'gold-500',         solidOn: 'base-white',      subtle: 'gold-100',         subtleText: 'gold-600',         line: 'gold-200' },
}

export const badgeColorNames = Object.keys(badgeColors) as BadgeColor[]

const ref = (v: string) => (v.startsWith('@') ? t(v.slice(1)) : t(`color-${v}`))

/** inline css variables for one badge color */
export function badgeStyle(color: BadgeColor): Record<string, string> {
  const c = badgeColors[color]
  return {
    '--b-solid': ref(c.solid),
    '--b-solid-on': ref(c.solidOn),
    '--b-subtle': ref(c.subtle),
    '--b-subtle-text': ref(c.subtleText),
    '--b-line': ref(c.line),
  }
}
