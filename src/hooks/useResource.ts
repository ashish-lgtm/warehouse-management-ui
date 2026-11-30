import { useCallback, useEffect, useRef, useState } from 'react'
import { getErrorMessage } from '../api/ApiError'

export interface ResourceOptions {
    /** Re-fetch interval in ms. Omit or null to fetch once. */
    intervalMs?: number | null
    /** Skip fetching entirely while false (default true). */
    enabled?: boolean
}

export interface ResourceState<T> {
    data: T | null
    error: string | null
    loading: boolean
    refreshing: boolean
    lastUpdated: Date | null
    reload: () => Promise<void>
}

/**
 * Generic data-fetching hook with optional polling.
 * - Fetches on mount and, if `intervalMs` is set, on a fixed interval.
 * - Pauses polling while the browser tab is hidden and refreshes when it
 *   becomes visible again ("poll while page active").
 * - Aborts in-flight requests on unmount and ignores stale responses.
 * - Keeps the last good data when a refresh fails so the UI never flashes.
 */
export function useResource<T>(
    fetcher: (signal: AbortSignal) => Promise<T>,
    { intervalMs = null, enabled = true }: ResourceOptions = {},
): ResourceState<T> {
    const [data, setData] = useState<T | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(enabled)
    const [refreshing, setRefreshing] = useState(false)
    const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

    const fetcherRef = useRef(fetcher)
    const controllerRef = useRef<AbortController | null>(null)
    const mountedRef = useRef(true)

    useEffect(() => {
        fetcherRef.current = fetcher
    }, [fetcher])

    /**
     * Runs the fetcher once, cancelling any previous in-flight request.
     */
    const load = useCallback(async () => {
        controllerRef.current?.abort()
        const controller = new AbortController()
        controllerRef.current = controller
        setRefreshing(true)
        try {
            const result = await fetcherRef.current(controller.signal)
            if (controller.signal.aborted || !mountedRef.current) {
                return
            }
            setData(result)
            setError(null)
            setLastUpdated(new Date())
        } catch (caught) {
            if (controller.signal.aborted || !mountedRef.current) {
                return
            }
            setError(getErrorMessage(caught))
        } finally {
            if (controllerRef.current === controller && mountedRef.current) {
                setLoading(false)
                setRefreshing(false)
            }
        }
    }, [])

    useEffect(() => {
        mountedRef.current = true
        if (!enabled) {
            return
        }
        void load()

        let timer: number | undefined
        /**
         * Starts the polling timer if an interval is configured.
         */
        const start = () => {
            if (intervalMs && timer === undefined) {
                timer = window.setInterval(() => void load(), intervalMs)
            }
        }
        /**
         * Stops the polling timer.
         */
        const stop = () => {
            if (timer !== undefined) {
                window.clearInterval(timer)
                timer = undefined
            }
        }
        /**
         * Pauses polling when the tab is hidden; refreshes and resumes when visible.
         */
        const handleVisibility = () => {
            if (document.hidden) {
                stop()
            } else {
                void load()
                start()
            }
        }

        if (!document.hidden) {
            start()
        }
        if (intervalMs) {
            document.addEventListener('visibilitychange', handleVisibility)
        }

        return () => {
            mountedRef.current = false
            stop()
            document.removeEventListener('visibilitychange', handleVisibility)
            controllerRef.current?.abort()
        }
    }, [enabled, intervalMs, load])

    return { data, error, loading, refreshing, lastUpdated, reload: load }
}
