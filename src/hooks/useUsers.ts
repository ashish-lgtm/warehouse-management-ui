import { fetchUsers } from '../api/usersApi'
import { useResource } from './useResource'

/**
 * Loads the user list once; call `reload` after mutations.
 */
export function useUsers() {
    return useResource(fetchUsers)
}
