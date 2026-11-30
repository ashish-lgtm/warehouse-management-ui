import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ThemeContext } from './ThemeContext'
import type { ThemeMode } from '../types/theme'
import { applyThemeToDocument, readStoredTheme, writeStoredTheme } from '../utils/themeStorage'

interface ThemeProviderProps {
    children: ReactNode
}

/**
 * Chooses an initial theme from storage, then the OS preference, else light.
 */
function resolveInitialTheme(): ThemeMode {
    const stored = readStoredTheme()
    if (stored) {
        return stored
    }
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark'
    }
    return 'light'
}

/**
 * Owns the light/dark theme for the whole app, persists it, and syncs the
 * document root so CSS variables update immediately.
 */
export default function ThemeProvider({ children }: ThemeProviderProps) {
    const [theme, setThemeState] = useState<ThemeMode>(() => resolveInitialTheme())

    useEffect(() => {
        applyThemeToDocument(theme)
        writeStoredTheme(theme)
    }, [theme])

    /**
     * Sets an explicit theme mode.
     */
    const setTheme = useCallback((next: ThemeMode) => {
        setThemeState(next)
    }, [])

    /**
     * Flips between light and dark.
     */
    const toggleTheme = useCallback(() => {
        setThemeState((current) => (current === 'dark' ? 'light' : 'dark'))
    }, [])

    const value = useMemo(
        () => ({
            theme,
            setTheme,
            toggleTheme,
        }),
        [theme, setTheme, toggleTheme],
    )

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
