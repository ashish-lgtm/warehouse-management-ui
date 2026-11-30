import { Navigate } from 'react-router-dom'
import FullPageLoader from './FullPageLoader'
import { useAuth } from '../hooks/useAuth'
import { homePathForRole } from '../utils/permissions'

/**
 * Sends "/" to the right place: the role's home page when signed in,
 * otherwise the login page.
 */
export default function HomeRedirect() {
    const { user, status } = useAuth()
    if (status === 'checking') {
        return <FullPageLoader label="Restoring session…" />
    }
    return <Navigate to={user ? homePathForRole(user.role) : '/login'} replace />
}
