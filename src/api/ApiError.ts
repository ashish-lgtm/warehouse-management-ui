export type FieldErrors = Record<string, string[]>

/**
 * Error raised for any non-2xx API response or network failure.
 * Carries the HTTP status (0 for network errors), a human-readable message
 * and per-field validation errors when the backend returns them.
 */
export class ApiError extends Error {
    status: number
    fieldErrors: FieldErrors
    payload: unknown

    /**
     * Creates an ApiError with status, message and optional field errors.
     */
    constructor(status: number, message: string, fieldErrors: FieldErrors = {}, payload: unknown = null) {
        super(message)
        this.name = 'ApiError'
        this.status = status
        this.fieldErrors = fieldErrors
        this.payload = payload
    }
}

/**
 * Converts a Django REST Framework error body into a message and field map.
 * Handles `{detail}`, `{non_field_errors}`, `{field: [..]}` and plain strings.
 */
export function parseErrorPayload(status: number, payload: unknown): ApiError {
    const fallback = status === 0 ? 'Unable to reach the server. Check your connection.' : `Request failed (${status}).`

    if (typeof payload === 'string' && payload.trim() && !payload.trim().startsWith('<')) {
        return new ApiError(status, payload, {}, payload)
    }
    if (!payload || typeof payload !== 'object') {
        return new ApiError(status, fallback, {}, payload)
    }

    const body = payload as Record<string, unknown>
    if (typeof body.detail === 'string') {
        return new ApiError(status, body.detail, {}, payload)
    }

    const fieldErrors: FieldErrors = {}
    for (const [key, value] of Object.entries(body)) {
        if (Array.isArray(value)) {
            fieldErrors[key] = value.map(String)
        } else if (typeof value === 'string') {
            fieldErrors[key] = [value]
        }
    }

    const general = fieldErrors.non_field_errors ?? fieldErrors.error
    if (general?.length) {
        return new ApiError(status, general.join(' '), fieldErrors, payload)
    }

    const firstField = Object.keys(fieldErrors)[0]
    if (firstField) {
        const label = firstField.replace(/_/g, ' ')
        return new ApiError(status, `${label}: ${fieldErrors[firstField].join(' ')}`, fieldErrors, payload)
    }

    return new ApiError(status, fallback, fieldErrors, payload)
}

/**
 * Extracts a user-facing message from any thrown value.
 */
export function getErrorMessage(error: unknown): string {
    if (error instanceof ApiError || error instanceof Error) {
        return error.message
    }
    return 'Something went wrong.'
}
