export type Role = 'admin' | 'auditor' | 'technician'

export interface User {
    id: number
    username: string
    role: Role
    first_name: string
    last_name: string
    email: string
    is_active: boolean
}

export interface LoginRequest {
    username: string
    password: string
}

export interface LoginResponse {
    access: string
    refresh: string
    user: User
}

export interface RefreshResponse {
    access: string
    refresh?: string
}
