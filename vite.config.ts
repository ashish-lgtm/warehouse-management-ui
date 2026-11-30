import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Builds the Vite configuration.
 * - Registers the React and Tailwind CSS v4 plugins.
 * - Honours HOST and PORT for the dev and preview servers.
 * - Resolves the API base URL from VITE_API_BASE_URL, REACT_APP_API_BASE_URL
 *   or API_BASE_URL (process env or .env files) and exposes it to the client
 *   as the compile-time constant __API_BASE_URL__.
 */
export default defineConfig(({ mode }) => {
    const fileEnv = loadEnv(mode, process.cwd(), '')
    const env = { ...fileEnv, ...process.env }
    const apiBaseUrl =
        env.VITE_API_BASE_URL ||
        env.REACT_APP_API_BASE_URL ||
        env.API_BASE_URL ||
        ''

    const host = process.env.HOST || '127.0.0.1'
    const port = Number(process.env.PORT) || 5173

    return {
        plugins: [react(), tailwindcss()],
        envPrefix: ['VITE_', 'REACT_APP_'],
        define: {
            __API_BASE_URL__: JSON.stringify(apiBaseUrl),
        },
        server: {
            host,
            port,
        },
        preview: {
            host,
            port,
        },
    }
})
