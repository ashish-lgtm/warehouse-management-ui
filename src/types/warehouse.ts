export type ColumnLetter = 'A' | 'B' | 'C' | 'D' | 'E'

export interface Pallet {
    id: number
    pallet_number: string
    barcode: string
    product_name: string
    quantity: number
    loaded_at: string
}

export interface Location {
    code: string
    column: ColumnLetter | string
    row: number
    is_transfer_point: boolean
    is_occupied: boolean
    pallet: Pallet | null
}

export interface LoadPalletRequest {
    pallet_number: string
    barcode: string
    product_name: string
    quantity: number
    destination: string
}

export interface UnloadPalletRequest {
    location: string
}

export type LocationStatus = 'free' | 'occupied' | 'transfer'
