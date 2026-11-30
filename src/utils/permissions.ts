import type { Role } from '../types/auth'

export const ROLE_LABELS: Record<Role, string> = {
    admin: 'Administrator',
    auditor: 'Auditor',
    technician: 'Technician',
}

export const ALL_ROLES: Role[] = ['admin', 'auditor', 'technician']
export const OPERATOR_ROLES: Role[] = ['admin', 'technician']
export const DASHBOARD_ROLES: Role[] = ['admin', 'auditor']
export const USER_ADMIN_ROLES: Role[] = ['admin']

/**
 * Returns true when the role is in the allowed list.
 */
export function hasRole(role: Role | undefined, allowed: Role[]): boolean {
    return role !== undefined && allowed.includes(role)
}

/**
 * Returns true when the role may load and unload pallets.
 */
export function canOperate(role: Role | undefined): boolean {
    return hasRole(role, OPERATOR_ROLES)
}

/**
 * Returns the landing route for a role after login:
 * auditors go to the dashboard, everyone else to the warehouse map.
 */
export function homePathForRole(role: Role): string {
    return role === 'auditor' ? '/dashboard' : '/warehouse'
}
