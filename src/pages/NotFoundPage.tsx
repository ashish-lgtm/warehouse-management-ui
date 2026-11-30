import { Link } from 'react-router-dom'
import Card from '../components/Card'
import EmptyState from '../components/EmptyState'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

/**
 * Fallback for unknown routes inside the app shell.
 */
export default function NotFoundPage() {
    useDocumentTitle('Not found')
    return (
        <Card>
            <EmptyState icon="map" title="Page not found">
                <p>The page you requested does not exist.</p>
                <Link to="/" className="mt-3 inline-block font-semibold text-primary underline">
                    Back to start
                </Link>
            </EmptyState>
        </Card>
    )
}
