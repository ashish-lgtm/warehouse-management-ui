import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppShell from './components/AppShell'
import HomeRedirect from './components/HomeRedirect'
import ProtectedRoute from './components/ProtectedRoute'
import Spinner from './components/Spinner'
import ToastViewport from './components/ToastViewport'
import AuthProvider from './contexts/AuthProvider'
import NotificationProvider from './contexts/NotificationProvider'
import ThemeProvider from './contexts/ThemeProvider'
import ForbiddenPage from './pages/ForbiddenPage'
import LoadPage from './pages/LoadPage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'
import ShuttlePage from './pages/ShuttlePage'
import UsersPage from './pages/UsersPage'
import WarehousePage from './pages/WarehousePage'
import { DASHBOARD_ROLES, OPERATOR_ROLES, USER_ADMIN_ROLES } from './utils/permissions'

const DashboardPage = lazy(() => import('./pages/DashboardPage'))

/**
 * Root component: wires providers, the router and role-guarded routes.
 * All authenticated pages share the AppShell layout.
 */
export default function App() {
    return (
        <ThemeProvider>
            <NotificationProvider>
                <AuthProvider>
                    <BrowserRouter>
                        <Routes>
                            <Route path="/" element={<HomeRedirect />} />
                            <Route path="/login" element={<LoginPage />} />
                            <Route
                                element={
                                    <ProtectedRoute>
                                        <AppShell />
                                    </ProtectedRoute>
                                }
                            >
                                <Route path="/warehouse" element={<WarehousePage />} />
                                <Route path="/shuttle" element={<ShuttlePage />} />
                                <Route
                                    path="/load"
                                    element={
                                        <ProtectedRoute roles={OPERATOR_ROLES}>
                                            <LoadPage />
                                        </ProtectedRoute>
                                    }
                                />
                                <Route
                                    path="/dashboard"
                                    element={
                                        <ProtectedRoute roles={DASHBOARD_ROLES}>
                                            <Suspense
                                                fallback={
                                                    <div className="flex justify-center py-16">
                                                        <Spinner className="h-8 w-8 text-primary" label="Loading dashboard" />
                                                    </div>
                                                }
                                            >
                                                <DashboardPage />
                                            </Suspense>
                                        </ProtectedRoute>
                                    }
                                />
                                <Route
                                    path="/users"
                                    element={
                                        <ProtectedRoute roles={USER_ADMIN_ROLES}>
                                            <UsersPage />
                                        </ProtectedRoute>
                                    }
                                />
                                <Route path="/forbidden" element={<ForbiddenPage />} />
                                <Route path="*" element={<NotFoundPage />} />
                            </Route>
                        </Routes>
                    </BrowserRouter>
                    <ToastViewport />
                </AuthProvider>
            </NotificationProvider>
        </ThemeProvider>
    )
}
