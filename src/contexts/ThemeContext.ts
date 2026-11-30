import { createContext } from 'react'
import type { ThemeMode } from '../types/theme'

export interface ThemeContextValue {
    theme: ThemeMode
    setTheme: (theme: ThemeMode) => void
    toggleTheme: () => void
}

/**
 * React context holding the active light/dark theme and mutators.
 */
export const ThemeContext = createContext<ThemeContextValue | null>(null)
