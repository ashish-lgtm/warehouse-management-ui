import { NavLink } from 'react-router-dom'
import Icon from './Icon'
import type { NavItem } from '../utils/navigation'

interface NavItemLinkProps {
    item: NavItem
    onNavigate?: () => void
}

/**
 * Sidebar navigation link with an icon. The active route gets an amber
 * edge marker and bold text (not colour alone) plus aria-current="page".
 */
export default function NavItemLink({ item, onNavigate }: NavItemLinkProps) {
    return (
        <NavLink
            to={item.path}
            onClick={onNavigate}
            className={({ isActive }) =>
                `group flex items-center gap-3 rounded-md border-l-4 px-3 py-2.5 text-sm transition-all duration-150 ${
                    isActive
                        ? 'border-accent bg-chrome-raised font-semibold text-chrome-ink-strong shadow-sm'
                        : 'border-transparent text-chrome-ink hover:border-chrome-ink/40 hover:bg-chrome-raised hover:text-chrome-ink-strong hover:shadow-sm hover:translate-x-0.5'
                }`
            }
        >
            <Icon name={item.icon} className="h-5 w-5 shrink-0" />
            <span>{item.label}</span>
        </NavLink>
    )
}
