import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import FullPageLoader from './FullPageLoader'
import { useAuth } from '../hooks/useAuth'
import { hasRole } from '../utils/permissions'
import type { Role } from '../types/auth'

interface ProtectedRouteProps {
    children: ReactNode
    /** Roles allowed to view the route. Omit to allow any signed-in user. */
    roles?: Role[]
}

/**
 * Route guard.
 * - While the session is being restored, shows a loader.
 * - Anonymous users are redirected to /login (remembering the target).
 * - Signed-in users without a permitted role are sent to /forbidden.
 */
export default function ProtectedRoute({ children, roles }: ProtectedRouteProps) {
    const { user, status } = useAuth()
    const location = useLocation()

    if (status === 'checking') {
        return <FullPageLoader label="Restoring session…" />
    }
    if (!user) {
        return <Navigate to="/login" replace state={{ from: location.pathname }} />
    }
    if (roles && !hasRole(user.role, roles)) {
        return <Navigate to="/forbidden" replace />
    }
    return <>{children}</>
}
