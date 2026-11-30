export type IconName =
    | 'map'
    | 'shuttle'
    | 'dashboard'
    | 'users'
    | 'load'
    | 'unload'
    | 'logout'
    | 'menu'
    | 'close'
    | 'refresh'
    | 'check'
    | 'alert'
    | 'info'
    | 'box'
    | 'plus'
    | 'key'
    | 'warehouse'
    | 'battery'
    | 'sun'
    | 'moon'

const PATHS: Record<IconName, string> = {
    map: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    shuttle: 'M3 13h13l3-4h2v8H3zM6 17v2M17 17v2M6 13V9h6v4',
    dashboard: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    users: 'M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6M22 19v-1a4 4 0 0 0-3-3.9M16 4.1a3 3 0 0 1 0 5.8',
    load: 'M12 3v12M7 10l5 5 5-5M4 21h16',
    unload: 'M12 21V9M7 14l5-5 5 5M4 3h16',
    logout: 'M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l-5-5 5-5M5 12h11',
    menu: 'M3 6h18M3 12h18M3 18h18',
    close: 'M6 6l12 12M18 6 6 18',
    refresh: 'M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7',
    check: 'M5 12l5 5 9-10',
    alert: 'M12 3 2 20h20zM12 10v4M12 17v.5',
    info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M12 11v6M12 7v.5',
    box: 'M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8',
    plus: 'M12 5v14M5 12h14',
    key: 'M15 7a4 4 0 1 1-3.9 5H3v3h3v3h3v-3h2.1A4 4 0 0 1 15 7zM16 10.5v.01',
    warehouse: 'M3 21V9l9-5 9 5v12M7 21v-8h10v8M7 17h10',
    battery: 'M3 7h15v10H3zM21 10v4',
    sun: 'M12 4V2M12 22v-2M4.9 4.9 3.5 3.5M20.5 20.5 19.1 19.1M4 12H2M22 12h-2M4.9 19.1 3.5 20.5M20.5 3.5 19.1 4.9M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z',
    moon: 'M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5z',
}

interface IconProps {
    name: IconName
    className?: string
    title?: string
}

/**
 * Renders a stroke-based inline SVG icon from a small built-in set.
 * Decorative by default (aria-hidden); pass `title` to expose it to
 * assistive technology.
 */
export default function Icon({ name, className = 'h-5 w-5', title }: IconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden={title ? undefined : true}
            role={title ? 'img' : undefined}
        >
            {title ? <title>{title}</title> : null}
            <path d={PATHS[name]} />
        </svg>
    )
}
