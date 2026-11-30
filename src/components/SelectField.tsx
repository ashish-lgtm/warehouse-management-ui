import { useId, type SelectHTMLAttributes } from 'react'

export interface SelectOption {
    value: string
    label: string
}

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label: string
    options: SelectOption[]
    placeholder?: string
    error?: string
    hint?: string
}

/**
 * Labelled native select with optional placeholder, hint and error message.
 */
export default function SelectField({
    label,
    options,
    placeholder,
    error,
    hint,
    id,
    className = '',
    ...rest
}: SelectFieldProps) {
    const generatedId = useId()
    const selectId = id ?? generatedId
    const describedBy = error ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined

    return (
        <div className={`flex flex-col gap-1.5 ${className}`}>
            <label htmlFor={selectId} className="text-sm font-medium text-ink">
                {label}
                {rest.required ? <span className="text-danger"> *</span> : null}
            </label>
            <select
                id={selectId}
                aria-invalid={error ? true : undefined}
                aria-describedby={describedBy}
                className={`h-10 rounded-md border bg-surface px-3 text-sm text-ink transition-colors duration-150 hover:border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none disabled:bg-surface-muted disabled:hover:border-border-strong ${error ? 'border-danger hover:border-danger' : 'border-border-strong'}`}
                {...rest}
            >
                {placeholder !== undefined ? (
                    <option value="" disabled>
                        {placeholder}
                    </option>
                ) : null}
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {error ? (
                <p id={`${selectId}-error`} className="text-xs font-medium text-danger">
                    {error}
                </p>
            ) : hint ? (
                <p id={`${selectId}-hint`} className="text-xs text-ink-muted">
                    {hint}
                </p>
            ) : null}
        </div>
    )
}
