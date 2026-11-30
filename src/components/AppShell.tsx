import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import BrandMark from './BrandMark'
import Icon from './Icon'
import SessionPanel from './SessionPanel'
import SidebarNav from './SidebarNav'
import ThemeToggle from './ThemeToggle'
import { useAuth } from '../hooks/useAuth'
import { useNotify } from '../hooks/useNotify'
import { navItemsForRole } from '../utils/navigation'

/**
 * Authenticated layout: a fixed graphite sidebar on desktop and a top bar
 * with a slide-down menu on mobile. Page content renders in <Outlet />.
 */
export default function AppShell() {
    const { user, logout } = useAuth()
    const { notify } = useNotify()
    const navigate = useNavigate()
    const [menuOpen, setMenuOpen] = useState(false)

    if (!user) {
        return null
    }

    const items = navItemsForRole(user.role)

    /**
     * Ends the session, confirms with a toast and returns to the login page.
     */
    function handleLogout() {
        logout()
        setMenuOpen(false)
        notify('info', 'Signed out')
        navigate('/login', { replace: true })
    }

    /**
     * Closes the mobile menu after a navigation link is chosen.
     */
    function closeMenu() {
        setMenuOpen(false)
    }

    return (
        <div className="min-h-screen lg:flex">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-surface focus:px-3 focus:py-2"
            >
                Skip to content
            </a>

            <header className="sticky top-0 z-30 flex items-center justify-between gap-2 bg-chrome px-4 py-3 lg:hidden">
                <BrandMark />
                <div className="flex items-center gap-2">
                    <ThemeToggle variant="chrome" />
                    <button
                        type="button"
                        onClick={() => setMenuOpen((open) => !open)}
                        className="rounded-md p-2 text-chrome-ink transition-all duration-150 hover:bg-chrome-raised hover:text-chrome-ink-strong hover:shadow-sm active:scale-95"
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    >
                        <Icon name={menuOpen ? 'close' : 'menu'} className="h-6 w-6" />
                    </button>
                </div>
            </header>

            {menuOpen ? (
                <div id="mobile-menu" className="sticky top-[60px] z-20 border-t border-chrome-raised bg-chrome px-4 pt-2 pb-4 shadow-lg lg:hidden">
                    <SidebarNav items={items} onNavigate={closeMenu} />
                    <div className="mt-4">
                        <SessionPanel user={user} onLogout={handleLogout} />
                    </div>
                </div>
            ) : null}

            <aside className="hidden w-64 shrink-0 flex-col bg-chrome px-4 py-5 lg:sticky lg:top-0 lg:flex lg:h-screen">
                <div className="flex items-start justify-between gap-2 px-1">
                    <BrandMark />
                    <ThemeToggle variant="chrome" className="shrink-0" />
                </div>
                <p className="mt-8 mb-2 px-3 text-[11px] font-semibold tracking-widest text-chrome-ink/70 uppercase">
                    Operations
                </p>
                <SidebarNav items={items} />
                <div className="mt-auto">
                    <SessionPanel user={user} onLogout={handleLogout} />
                </div>
            </aside>

            <main id="main-content" className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
                <div className="mx-auto max-w-7xl">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}
