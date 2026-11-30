import type { LoadPalletRequest } from '../types/warehouse'

export interface LoadPalletFormValues {
    pallet_number: string
    barcode: string
    product_name: string
    quantity: string
    destination: string
}

export type LoadPalletFormErrors = Partial<Record<keyof LoadPalletFormValues, string>>

/**
 * Returns blank form values, optionally pre-selecting a destination.
 */
export function emptyLoadPalletForm(destination = ''): LoadPalletFormValues {
    return { pallet_number: '', barcode: '', product_name: '', quantity: '1', destination }
}

/**
 * Client-side validation mirroring backend rules: all fields required,
 * quantity a positive whole number, destination one of the free slots.
 */
export function validateLoadPallet(values: LoadPalletFormValues, freeCodes: string[]): LoadPalletFormErrors {
    const errors: LoadPalletFormErrors = {}
    if (!values.pallet_number.trim()) {
        errors.pallet_number = 'Pallet number is required.'
    }
    if (!values.barcode.trim()) {
        errors.barcode = 'Barcode is required.'
    }
    if (!values.product_name.trim()) {
        errors.product_name = 'Product name is required.'
    }
    const quantity = Number(values.quantity)
    if (!values.quantity.trim() || !Number.isInteger(quantity) || quantity < 1) {
        errors.quantity = 'Quantity must be a whole number of at least 1.'
    }
    if (!values.destination) {
        errors.destination = 'Choose a free storage location.'
    } else if (!freeCodes.includes(values.destination)) {
        errors.destination = `${values.destination} is no longer free. Choose another location.`
    }
    return errors
}

/**
 * Converts validated form values into the API request payload.
 */
export function toLoadPalletRequest(values: LoadPalletFormValues): LoadPalletRequest {
    return {
        pallet_number: values.pallet_number.trim(),
        barcode: values.barcode.trim(),
        product_name: values.product_name.trim(),
        quantity: Number(values.quantity),
        destination: values.destination,
    }
}
