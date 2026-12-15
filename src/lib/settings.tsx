import { createContext, useContext } from 'react'

import { defaultTheme, type Theme } from '@/themes.generated'

export type { Theme }
export type Mode = 'light' | 'dark'

export type Lang = 'en' | 'tr' | 'ru' | 'de'
export const Settings = createContext<{ theme: Theme; mode: Mode; lang: Lang }>({ theme: defaultTheme, mode: 'light', lang: 'en' })
export const useSettings = () => useContext(Settings)
