import { APP_SCHEME, DEEP_LINK_ROUTE, isDeepLinkGatePath } from '../src/links/deep-links';

/**
 * Send incoming system URLs through the single deep-link gate.
 * Expo Go and development-client URLs stay untouched so they keep working.
 */
export function redirectSystemPath({ path }: { path: string; initial: boolean }): string {
  const raw = path.trim();
  if (!raw || raw === '/') return '/';
  if (isDeepLinkGatePath(raw)) return raw;

  const schemeMatch = /^([a-z][a-z0-9+.-]*):/i.exec(raw);

  // Relative path handed over by the linking layer.
  if (!schemeMatch) {
    if (raw.startsWith('//')) return '/';
    const relativePath = raw.startsWith('/') ? raw : `/${raw}`;
    return `${DEEP_LINK_ROUTE}?url=${encodeURIComponent(relativePath)}`;
  }

  const scheme = schemeMatch[1].toLowerCase();

  // Expo Go and development-client URLs must keep working in development.
  if (scheme === 'exp' || scheme === 'exps' || scheme.startsWith('exp+')) {
    return path;
  }

  if (scheme === APP_SCHEME) {
    try {
      const url = new URL(raw);
      if (!url.hostname && (url.pathname === '' || url.pathname === '/') && !url.search) {
        return '/';
      }
    } catch {
      return '/';
    }
    return `${DEEP_LINK_ROUTE}?url=${encodeURIComponent(raw)}`;
  }

  // HTTP(S) links are validated by the gate. Only jambhbhakti.com routes open.
  if (scheme === 'https' || scheme === 'http') {
    return `${DEEP_LINK_ROUTE}?url=${encodeURIComponent(raw)}`;
  }

  return '/';
}
