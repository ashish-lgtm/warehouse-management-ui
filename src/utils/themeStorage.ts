import type { ThemeMode } from '../types/theme'

const STORAGE_KEY = 'wms.theme'

/**
 * Reads the persisted theme preference from localStorage.
 * Returns null when nothing valid is stored.
 */
export function readStoredTheme(): ThemeMode | null {
    try {
        const value = localStorage.getItem(STORAGE_KEY)
        if (value === 'light' || value === 'dark') {
            return value
        }
    } catch {
        // Ignore quota / privacy-mode failures and fall through.
    }
    return null
}

/**
 * Persists the chosen theme so it survives reloads.
 */
export function writeStoredTheme(theme: ThemeMode): void {
    try {
        localStorage.setItem(STORAGE_KEY, theme)
    } catch {
        // Ignore storage failures; the in-memory theme still applies.
    }
}

/**
 * Applies the theme to the document root for CSS variable switching.
 */
export function applyThemeToDocument(theme: ThemeMode): void {
    const root = document.documentElement
    root.dataset.theme = theme
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme
}
