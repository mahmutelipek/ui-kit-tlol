import { createContext, useContext } from 'react'

export type Theme = 'legends' | 'nickelodeon'
export type Mode = 'light' | 'dark'

export const Settings = createContext<{ theme: Theme; mode: Mode }>({ theme: 'legends', mode: 'dark' })
export const useSettings = () => useContext(Settings)
