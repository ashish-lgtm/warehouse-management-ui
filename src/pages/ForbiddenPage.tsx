import { Link } from 'react-router-dom'
import Card from '../components/Card'
import EmptyState from '../components/EmptyState'
import { useAuth } from '../hooks/useAuth'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { homePathForRole } from '../utils/permissions'

/**
 * Shown when a signed-in user opens a route their role cannot access.
 */
export default function ForbiddenPage() {
    useDocumentTitle('Access denied')
    const { user } = useAuth()
    return (
        <Card>
            <EmptyState icon="alert" title="You don't have access to this page">
                <p>Your role does not permit this area.</p>
                <Link to={user ? homePathForRole(user.role) : '/login'} className="mt-3 inline-block font-semibold text-primary underline">
                    Go to your home page
                </Link>
            </EmptyState>
        </Card>
    )
}
