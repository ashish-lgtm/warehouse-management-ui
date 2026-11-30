import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import Alert from './Alert'
import Button from './Button'
import SelectField from './SelectField'
import TextField from './TextField'
import { loadPallet } from '../api/warehouseApi'
import { ApiError, getErrorMessage } from '../api/ApiError'
import { useNotify } from '../hooks/useNotify'
import { getFreeStorageLocations } from '../utils/locations'
import {
    emptyLoadPalletForm,
    toLoadPalletRequest,
    validateLoadPallet,
    type LoadPalletFormErrors,
    type LoadPalletFormValues,
} from '../utils/loadPalletValidation'
import type { Location } from '../types/warehouse'

interface LoadPalletFormProps {
    locations: Location[]
    initialDestination?: string
    onLoaded?: (destination: string) => void
    onCancel?: () => void
}

/**
 * Form to register a pallet and send it to a storage slot.
 * - Destination options are limited to free, non-transfer locations and
 *   update live as the parent polls the warehouse.
 * - Validates on the client, then surfaces backend field errors inline.
 * - Shows a success toast and resets on completion.
 */
export default function LoadPalletForm({ locations, initialDestination = '', onLoaded, onCancel }: LoadPalletFormProps) {
    const { notify } = useNotify()
    const [values, setValues] = useState<LoadPalletFormValues>(() => emptyLoadPalletForm(initialDestination))
    const [errors, setErrors] = useState<LoadPalletFormErrors>({})
    const [formError, setFormError] = useState<string | null>(null)
    const [submitting, setSubmitting] = useState(false)

    const freeLocations = useMemo(() => getFreeStorageLocations(locations), [locations])
    const freeCodes = useMemo(() => freeLocations.map((location) => location.code), [freeLocations])
    const destinationOptions = freeLocations.map((location) => ({
        value: location.code,
        label: `${location.code} — Column ${location.column}, Row ${location.row} (Free)`,
    }))

    /**
     * Updates a single field and clears its error as the user types.
     */
    function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        const { name, value } = event.target
        setValues((current) => ({ ...current, [name]: value }))
        setErrors((current) => ({ ...current, [name]: undefined }))
    }

    /**
     * Validates, submits the load request and reports the outcome.
     */
    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setFormError(null)
        const validation = validateLoadPallet(values, freeCodes)
        if (Object.keys(validation).length > 0) {
            setErrors(validation)
            return
        }

        setSubmitting(true)
        try {
            const request = toLoadPalletRequest(values)
            await loadPallet(request)
            notify('success', 'Pallet loaded', `${request.pallet_number} stored at ${request.destination}.`)
            setValues(emptyLoadPalletForm())
            setErrors({})
            onLoaded?.(request.destination)
        } catch (error) {
            if (error instanceof ApiError) {
                const fieldErrors: LoadPalletFormErrors = {}
                for (const key of Object.keys(values) as (keyof LoadPalletFormValues)[]) {
                    const messages = error.fieldErrors[key]
                    if (messages?.length) {
                        fieldErrors[key] = messages.join(' ')
                    }
                }
                setErrors(fieldErrors)
            }
            setFormError(getErrorMessage(error))
            notify('error', 'Load failed', getErrorMessage(error))
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4" aria-label="Load pallet">
            {formError ? (
                <Alert tone="error" title="Could not load pallet" onDismiss={() => setFormError(null)}>
                    {formError}
                </Alert>
            ) : null}

            {freeLocations.length === 0 ? (
                <Alert tone="warning" title="Warehouse full">
                    There are no free storage locations. Unload a pallet first.
                </Alert>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                    label="Pallet number"
                    name="pallet_number"
                    value={values.pallet_number}
                    onChange={handleChange}
                    error={errors.pallet_number}
                    placeholder="e.g. P-1001"
                    autoComplete="off"
                    required
                />
                <TextField
                    label="Barcode"
                    name="barcode"
                    value={values.barcode}
                    onChange={handleChange}
                    error={errors.barcode}
                    placeholder="Scan or type"
                    autoComplete="off"
                    required
                />
                <TextField
                    label="Product name"
                    name="product_name"
                    value={values.product_name}
                    onChange={handleChange}
                    error={errors.product_name}
                    placeholder="e.g. Steel brackets"
                    className="sm:col-span-2"
                    required
                />
                <TextField
                    label="Quantity"
                    name="quantity"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    step={1}
                    value={values.quantity}
                    onChange={handleChange}
                    error={errors.quantity}
                    required
                />
                <SelectField
                    label="Destination"
                    name="destination"
                    value={values.destination}
                    onChange={handleChange}
                    options={destinationOptions}
                    placeholder={freeLocations.length ? 'Select a free location' : 'No free locations'}
                    error={errors.destination}
                    hint={`${freeLocations.length} free storage location${freeLocations.length === 1 ? '' : 's'}`}
                    disabled={freeLocations.length === 0}
                    required
                />
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
                {onCancel ? (
                    <Button variant="secondary" onClick={onCancel} disabled={submitting}>
                        Cancel
                    </Button>
                ) : null}
                <Button type="submit" icon="load" loading={submitting} disabled={freeLocations.length === 0}>
                    Load pallet
                </Button>
            </div>
        </form>
    )
}
