import NavItemLink from './NavItemLink'
import type { NavItem } from '../utils/navigation'

interface SidebarNavProps {
    items: NavItem[]
    onNavigate?: () => void
}

/**
 * Vertical list of role-filtered navigation links.
 */
export default function SidebarNav({ items, onNavigate }: SidebarNavProps) {
    return (
        <nav aria-label="Main navigation">
            <ul className="flex flex-col gap-1">
                {items.map((item) => (
                    <li key={item.path}>
                        <NavItemLink item={item} onNavigate={onNavigate} />
                    </li>
                ))}
            </ul>
        </nav>
    )
}
