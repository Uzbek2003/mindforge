export type PublicLegalRoute = '/privacy' | '/terms' | '/about' | '/support'

export type LegalScreen = 'privacy' | 'terms' | 'about' | 'contact'

export const LANDING_ROUTE = '/'
export const PLAY_ROUTE = '/play'

const PUBLIC_TO_SCREEN: Record<PublicLegalRoute, LegalScreen> = {
  '/privacy': 'privacy',
  '/terms': 'terms',
  '/about': 'about',
  '/support': 'contact',
}

const SCREEN_TO_PUBLIC: Record<LegalScreen, PublicLegalRoute> = {
  privacy: '/privacy',
  terms: '/terms',
  about: '/about',
  contact: '/support',
}

/** Vite `base`, always with a trailing slash. */
export function getBaseUrl(): string {
  const base = import.meta.env.BASE_URL || '/'
  return base.endsWith('/') ? base : `${base}/`
}

/** Prefix an app path with the Vite base, e.g. `/play` → `/mindforge/play` on GitHub Pages. */
export function withBase(path: string): string {
  const base = getBaseUrl()
  if (!path || path === '/') return base
  const trimmed = path.startsWith('/') ? path.slice(1) : path
  return `${base}${trimmed}`
}

/** Strip the Vite base and trailing slash from a browser pathname. */
export function stripBase(pathname: string): string {
  const base = getBaseUrl()
  let path = pathname || '/'

  if (base !== '/') {
    const prefix = base.endsWith('/') ? base.slice(0, -1) : base
    if (path === prefix) {
      path = '/'
    } else if (path.startsWith(base)) {
      path = `/${path.slice(base.length)}`
    } else if (path.startsWith(`${prefix}/`)) {
      path = path.slice(prefix.length) || '/'
    }
  }

  if (!path.startsWith('/')) path = `/${path}`
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1)
  if (path === '/index.html') return '/'
  return path
}

export function isPlayPath(pathname: string): boolean {
  const path = stripBase(pathname)
  return path === PLAY_ROUTE || path.startsWith(`${PLAY_ROUTE}/`)
}

export function isLandingPath(pathname: string): boolean {
  const path = stripBase(pathname)
  return path === LANDING_ROUTE || path === ''
}

export function legalPathToScreen(pathname: string): LegalScreen | null {
  return PUBLIC_TO_SCREEN[stripBase(pathname) as PublicLegalRoute] ?? null
}

export function screenToLegalPath(screen: LegalScreen): PublicLegalRoute {
  return SCREEN_TO_PUBLIC[screen]
}

export const PUBLIC_LEGAL_ROUTES: PublicLegalRoute[] = [
  '/privacy',
  '/terms',
  '/about',
  '/support',
]
