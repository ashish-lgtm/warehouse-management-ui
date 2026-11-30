import type { IconName } from '../components/Icon'
import type { Role } from '../types/auth'
import { ALL_ROLES, DASHBOARD_ROLES, OPERATOR_ROLES, USER_ADMIN_ROLES } from './permissions'

export interface NavItem {
    path: string
    label: string
    icon: IconName
    roles: Role[]
}

export const NAV_ITEMS: NavItem[] = [
    { path: '/warehouse', label: 'Warehouse Map', icon: 'map', roles: ALL_ROLES },
    { path: '/load', label: 'Load Pallet', icon: 'load', roles: OPERATOR_ROLES },
    { path: '/shuttle', label: 'Shuttle', icon: 'shuttle', roles: ALL_ROLES },
    { path: '/dashboard', label: 'Dashboard', icon: 'dashboard', roles: DASHBOARD_ROLES },
    { path: '/users', label: 'Users', icon: 'users', roles: USER_ADMIN_ROLES },
]

/**
 * Returns the navigation entries visible to the given role.
 */
export function navItemsForRole(role: Role): NavItem[] {
    return NAV_ITEMS.filter((item) => item.roles.includes(role))
}
