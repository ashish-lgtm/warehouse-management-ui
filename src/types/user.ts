import type { Role } from './auth'

export interface CreateUserRequest {
    username: string
    password: string
    role: Role
    first_name?: string
    last_name?: string
    email?: string
}

export interface UpdateUserRequest {
    role?: Role
    first_name?: string
    last_name?: string
    email?: string
    is_active?: boolean
}

export interface ResetPasswordRequest {
    password: string
}
