import { useId, type InputHTMLAttributes } from 'react'

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string
    error?: string
    hint?: string
}

/**
 * Labelled text input with optional hint and validation error.
 * The error is linked via aria-describedby and marks the input invalid.
 */
export default function TextField({ label, error, hint, id, className = '', ...rest }: TextFieldProps) {
    const generatedId = useId()
    const inputId = id ?? generatedId
    const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined

    return (
        <div className={`flex flex-col gap-1.5 ${className}`}>
            <label htmlFor={inputId} className="text-sm font-medium text-ink">
                {label}
                {rest.required ? <span className="text-danger"> *</span> : null}
            </label>
            <input
                id={inputId}
                aria-invalid={error ? true : undefined}
                aria-describedby={describedBy}
                className={`h-10 rounded-md border bg-surface px-3 text-sm text-ink placeholder:text-ink-subtle transition-colors duration-150 hover:border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none disabled:bg-surface-muted disabled:hover:border-border-strong ${error ? 'border-danger hover:border-danger' : 'border-border-strong'}`}
                {...rest}
            />
            {error ? (
                <p id={`${inputId}-error`} className="text-xs font-medium text-danger">
                    {error}
                </p>
            ) : hint ? (
                <p id={`${inputId}-hint`} className="text-xs text-ink-muted">
                    {hint}
                </p>
            ) : null}
        </div>
    )
}
