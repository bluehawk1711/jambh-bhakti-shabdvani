import type { Href } from 'expo-router';
import { bhaktiCategories, bhaktiItems, dhams, events, kathas, rules, sabads } from '../content/data';

/**
 * Public deep link contract for Jambh Bhakti Shabdvani.
 *
 * HTTPS links use https://jambhbhakti.com. With a verified Android App Link,
 * those links open the app. Without the app, the same URL stays on the
 * existing website page. The custom jambhbhaktishabdvani:// scheme is also
 * accepted for direct app links.
 */
export const SITE_HOST = 'jambhbhakti.com';
export const SITE_ORIGIN = `https://${SITE_HOST}`;
export const APP_SCHEME = 'jambhbhaktishabdvani';
export const DEEP_LINK_ROUTE = '/deep-link';

export type DeepLinkType =
  | 'home'
  | 'shabdvani'
  | 'sabad'
  | 'niyam'
  | 'rule'
  | 'jap'
  | 'melas'
  | 'mela'
  | 'panchang'
  | 'moon-gallery'
  | 'dham'
  | 'dham-detail'
  | 'bhakti'
  | 'bhakti-item'
  | 'bhajan'
  | 'katha'
  | 'katha-detail'
  | 'biography'
  | 'search'
  | 'saved'
  | 'settings'
  | 'notifications'
  | 'menu';

export type DeepLinkTarget = {
  type: DeepLinkType;
  pathname: string;
  params?: Record<string, string>;
};

const INVALID = null;

const kathaWebSlugs: Record<string, string> = {
  'samrathal-1': 'samrathal-dhore-ka-itihas-jambheshwar-ji-se-purwakalin-bhag-1',
  'samrathal-3': 'jambheshwar-bhagwan-shishu-avastha-samrathal-dhora-katha-bhag-3',
  'samrathal-4': 'gaucharan-avastha-jambheshwar-bhagwan-ki-samrathal-dhora-katha-4',
  'samrathal-5': 'bishnoi-panth-sthapna-tatha-samrathal-dhora-katha-bhag-5',
  'samrathal-6': 'raja-lunkaran-evam-mahmad-khan-tatha-samrathal-bhag-6',
  'samrathal-7': 'jat-varg-tatha-samrathal-katha-bhag-7',
  'samrathal-8': 'uttar-pradeshiy-jamat-sahit-ude-ka-sambharathal-aagman-bhag-8',
  'jaitsi-mukam-1': 'jaitsi-ka-mukam-mandir-mein-aagman',
};

const kathaIdsByWebSlug: Record<string, string> = Object.fromEntries(
  Object.entries(kathaWebSlugs).map(([id, slug]) => [slug, id]),
);

const dhamWebSlugs: Record<string, string> = {
  mukam: 'mukti-dham-mukam',
  samrathal: 'samrathal-dhora',
  pipasar: 'pipasar-dham',
  janglu: 'jangloo-dham',
};

const dhamIdsByWebSlug: Record<string, string> = Object.fromEntries(
  Object.entries(dhamWebSlugs).map(([id, slug]) => [slug, id]),
);

const bhaktiWebCategories: Record<string, string> = {
  aarti: 'aarti-evam-bhajan',
  bhajan: 'bhajan',
  mantra: 'bishnoi-mantra',
  sakhi: 'sakhi',
};

const bhaktiCategoryByWebSlug: Record<string, string[]> = {
  'aarti-evam-bhajan': ['aarti', 'bhajan', 'mantra'],
  sakhi: ['sakhi'],
  bhajan: ['bhajan'],
  'bishnoi-mantra': ['mantra'],
};

function target(type: DeepLinkType, pathname: string, params?: Record<string, string>): DeepLinkTarget {
  return params ? { type, pathname, params } : { type, pathname };
}

function decodeSegment(segment: string): string | null {
  try {
    const decoded = decodeURIComponent(segment);
    if (!decoded || decoded === '.' || decoded === '..') return null;
    if (decoded.includes('/') || decoded.includes('\\')) return null;
    return decoded;
  } catch {
    return null;
  }
}

function parseNumber(value: string | null | undefined, min: number, max: number): string | null {
  const raw = value?.trim();
  if (!raw || !/^\d{1,4}$/.test(raw)) return null;
  const number = Number(raw);
  if (!Number.isSafeInteger(number) || number < min || number > max) return null;
  return String(number);
}

function validDate(value: string | null): string | null {
  const raw = value?.trim();
  if (!raw || !/^\d{4}-\d{2}-\d{2}$/.test(raw)) return null;
  const date = new Date(`${raw}T12:00:00`);
  if (Number.isNaN(date.getTime())) return null;
  const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  return key === raw ? raw : null;
}

function queryValue(url: URL, names: string[]): string | null {
  for (const name of names) {
    const value = url.searchParams.get(name)?.trim();
    if (value) return value.slice(0, 100);
  }
  return null;
}

function resolveDham(slug: string): DeepLinkTarget | null {
  const id = dhamWebSlugs[slug] ? slug : dhamIdsByWebSlug[slug];
  if (!id || !dhams.some((dham) => dham.id === id)) return null;
  return target('dham-detail', '/dham/[slug]', { slug: id });
}

function resolveKatha(id: string): DeepLinkTarget | null {
  if (!kathas.some((item) => item.id === id)) return null;
  return target('katha-detail', '/katha/[id]', { id });
}

function resolveMela(id: string): DeepLinkTarget | null {
  if (!events.some((event) => event.id === id)) return null;
  return target('mela', '/melas/[id]', { id });
}

function resolveBhaktiItem(id: string, expectedTypes?: string[]): DeepLinkTarget | null {
  const item = bhaktiItems.find((candidate) => candidate.id === id);
  if (!item) return null;
  if (expectedTypes && !expectedTypes.includes(item.type)) return null;
  return target('bhakti-item', '/bhakti/[type]/[id]', { type: item.type, id: item.id });
}

function resolveCategory(parts: string[], url: URL): DeepLinkTarget | null {
  if (parts.length !== 2) return null;
  const slug = parts[1];
  const bhaktiTypes = bhaktiCategoryByWebSlug[slug];

  if (bhaktiTypes) {
    const bhaktiId = queryValue(url, ['bhakti']);
    if (bhaktiId) return resolveBhaktiItem(bhaktiId, bhaktiTypes);
    if (slug === 'bhajan') return target('bhajan', '/bhajan');
    if (slug === 'sakhi') return target('bhakti', '/bhakti', { category: 'sakhi' });
    if (slug === 'bishnoi-mantra') return target('bhakti', '/bhakti', { category: 'mantra' });
    return target('bhakti', '/bhakti', { category: 'aarti' });
  }

  if (slug === 'katha' || slug === 'jambhoji-katha' || slug === 'samrathal-katha') {
    const kathaId = queryValue(url, ['katha']);
    return kathaId ? resolveKatha(kathaId) : target('katha', '/katha');
  }

  if (slug === 'tirth-sthal-ke-bare-mein') {
    const dhamId = queryValue(url, ['dham']);
    return dhamId ? resolveDham(dhamId) : target('dham', '/dham');
  }

  if (slug === 'jambhoji-ke-bare-mein') {
    return target('biography', '/biography');
  }

  return null;
}

function resolveBishnoiCalendar(parts: string[], url: URL): DeepLinkTarget | null {
  if (parts.length > 2) return null;
  if (parts.length === 2) {
    const slug = parts[1];
    if (slug === 'mukam-mela') return target('mela', '/melas/[id]', { id: 'mukam-phalguna' });
    if (slug === 'jambholav-mela') return target('mela', '/melas/[id]', { id: 'jambholav' });
    if (slug === 'khejarli-mela' || slug === 'bishnoi-panth-sthapana-diwas' || slug === 'jambhoji-avatar-diwas' || slug === 'jambhoji-nirvan-diwas') {
      return target('melas', '/(tabs)/melas');
    }
    return null;
  }

  const melaId = queryValue(url, ['mela']);
  if (melaId) return resolveMela(melaId);
  return target('melas', '/(tabs)/melas');
}

function resolveBhakti(parts: string[], url: URL): DeepLinkTarget | null {
  if (parts.length === 1) {
    const category = queryValue(url, ['category']);
    if (category && (category === 'sakhi' || bhaktiCategories.some((item) => item.id === category))) {
      return target('bhakti', '/bhakti', { category });
    }
    return target('bhakti', '/bhakti');
  }

  if (parts.length === 2) {
    const category = parts[1];
    if (category === 'sakhi' || bhaktiCategories.some((item) => item.id === category)) {
      return target('bhakti', '/bhakti', { category });
    }
    return null;
  }

  if (parts.length === 3) {
    const [, type, id] = parts;
    if (type !== 'sakhi' && !bhaktiCategories.some((item) => item.id === type)) return null;
    return resolveBhaktiItem(id, [type]);
  }

  return null;
}

function resolvePath(parts: string[], url: URL): DeepLinkTarget | null {
  if (parts.length === 0) return target('home', '/(tabs)');
  const first = parts[0];

  if (first === 'shabdvani') {
    if (parts.length === 1) return target('shabdvani', '/(tabs)/shabdvani');
    if (parts.length !== 2) return INVALID;
    const match = /^(?:shabd-)?(\d+)$/.exec(parts[1]);
    const number = match ? parseNumber(match[1], 1, sabads.length) : null;
    return number ? target('sabad', '/shabdvani/[number]', { number }) : INVALID;
  }

  if (first === 'niyam') {
    if (parts.length === 1) return target('niyam', '/(tabs)/niyam');
    if (parts.length !== 2) return INVALID;
    const number = parseNumber(parts[1], 1, rules.length);
    return number ? target('rule', '/niyam/[number]', { number }) : INVALID;
  }

  if (first === 'bishnoi-29-niyam-rules') {
    if (parts.length > 2) return INVALID;
    const raw = parts[1] ?? queryValue(url, ['niyam', 'rule']);
    if (!raw) return target('niyam', '/(tabs)/niyam');
    const number = parseNumber(raw, 1, rules.length);
    return number ? target('rule', '/niyam/[number]', { number }) : INVALID;
  }

  if (first === 'panchang') {
    if (parts.length !== 1) return INVALID;
    const date = validDate(queryValue(url, ['date']));
    return target('panchang', '/panchang', date ? { date } : undefined);
  }

  if (first === 'aaj-ki-tithi' || first === 'kal-ki-tithi') {
    return parts.length === 1 ? target('panchang', '/panchang') : INVALID;
  }

  if (first === 'jyotish') {
    if (parts.length === 2 && (parts[1] === 'aaj-ka-panchang' || parts[1] === 'kal-ka-panchang')) {
      return target('panchang', '/panchang');
    }
    return INVALID;
  }

  if (first === 'moon-gallery') {
    if (parts.length !== 1) return INVALID;
    const phase = queryValue(url, ['phase']);
    return target('moon-gallery', '/moon-gallery', phase === 'full' ? { phase } : undefined);
  }

  if (first === 'jap') {
    return parts.length === 1 ? target('jap', '/(tabs)/jap') : INVALID;
  }

  if (first === 'dham') {
    if (parts.length === 1) return target('dham', '/dham');
    if (parts.length !== 2) return INVALID;
    return resolveDham(parts[1]);
  }

  if (first === 'category') {
    return resolveCategory(parts, url);
  }

  if (first === 'melas') {
    if (parts.length === 1) return target('melas', '/(tabs)/melas');
    if (parts.length !== 2) return INVALID;
    return resolveMela(parts[1]);
  }

  if (first === 'bishnoi-calendar') {
    return resolveBishnoiCalendar(parts, url);
  }

  if (first === 'bhakti') {
    return resolveBhakti(parts, url);
  }

  if (first === 'bhajan') {
    return parts.length === 1 ? target('bhajan', '/bhajan') : INVALID;
  }

  if (first === 'katha') {
    if (parts.length === 1) return target('katha', '/katha');
    if (parts.length !== 2) return INVALID;
    return resolveKatha(parts[1]);
  }

  if (first === 'biography' || first === 'about-us') {
    return parts.length === 1 ? target('biography', '/biography') : INVALID;
  }

  if (first === 'aarti-sangrah' || first === 'jambheshwar-bhagwan-ki-aarti' || first === 'jambheshwar-bhajan-aarti') {
    return parts.length === 1 ? target('bhakti', '/bhakti', { category: 'aarti' }) : INVALID;
  }

  if (first === 'search') {
    if (parts.length !== 1) return INVALID;
    const query = queryValue(url, ['q']);
    return target('search', '/search', query ? { q: query } : undefined);
  }

  if (first === 'saved') return parts.length === 1 ? target('saved', '/saved') : INVALID;
  if (first === 'settings') return parts.length === 1 ? target('settings', '/settings') : INVALID;
  if (first === 'notifications') return parts.length === 1 ? target('notifications', '/notifications') : INVALID;
  if (first === 'menu') return parts.length === 1 ? target('menu', '/menu') : INVALID;

  if (parts.length === 1) {
    const kathaId = kathaIdsByWebSlug[first];
    if (kathaId) return resolveKatha(kathaId);
    const dham = resolveDham(first);
    if (dham) return dham;
  }

  return INVALID;
}

/**
 * Parse an incoming HTTPS website link or custom-scheme link into an app route.
 * Only jambhbhakti.com links and the app's own scheme are accepted.
 */
export function parseIncomingDeepLink(rawUrl: string): DeepLinkTarget | null {
  const raw = rawUrl.trim();
  if (!raw) return null;

  const rawPathPart = raw.split(/[?#]/, 1)[0] ?? '';
  if (rawPathPart.includes('\\') || /\.\.|%2e%2e|%2e\.|\.%2e/i.test(rawPathPart)) {
    return null;
  }

  const hasScheme = /^[a-z][a-z0-9+.-]*:/i.test(raw);
  let url: URL;
  try {
    url = hasScheme
      ? new URL(raw)
      : new URL(raw.startsWith('/') ? raw : `/${raw}`, SITE_ORIGIN);
  } catch {
    return null;
  }

  const protocol = url.protocol.toLowerCase();
  const isCustom = protocol === `${APP_SCHEME}:`;
  const isSite = protocol === 'https:';
  if (!isCustom && !isSite) return null;
  if (url.username || url.password) return null;

  if (isSite) {
    const host = url.hostname.toLowerCase();
    if ((host !== SITE_HOST && host !== `www.${SITE_HOST}`) || url.port) return null;
  }

  const rawPath = isCustom && url.hostname ? `/${url.hostname}${url.pathname}` : url.pathname;
  const decodedParts = rawPath.split('/').filter(Boolean).map(decodeSegment);
  if (decodedParts.some((part) => part === null)) return null;

  return resolvePath(decodedParts as string[], url);
}

/** Route to the single deep-link gate, preserving the incoming URL for validation. */
export function isDeepLinkGatePath(path: string): boolean {
  return path === DEEP_LINK_ROUTE || path.startsWith(`${DEEP_LINK_ROUTE}?`);
}

/** Expo Router href for a validated deep link target. */
export function deepLinkTargetHref(targetValue: DeepLinkTarget): Href {
  if (targetValue.params && Object.keys(targetValue.params).length) {
    return { pathname: targetValue.pathname, params: targetValue.params } as unknown as Href;
  }
  return targetValue.pathname as unknown as Href;
}

export function deepLinkTargetKey(targetValue: DeepLinkTarget): string {
  const params = targetValue.params
    ? Object.keys(targetValue.params).sort().map((key) => `${key}=${targetValue.params?.[key] ?? ''}`).join('&')
    : '';
  return `${targetValue.pathname}${params ? `?${params}` : ''}`;
}

function sitePath(pathname: string, params?: Record<string, string>): string {
  const url = new URL(pathname, SITE_ORIGIN);
  if (params) {
    for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  }
  return url.toString();
}

/** Website URL for one Sabad; the web page exists for all 120 Sabad. */
export function createSabadShareUrl(number: number | string): string {
  const value = parseNumber(String(number), 1, sabads.length);
  if (!value) throw new Error('Invalid Sabad number');
  return `${SITE_ORIGIN}/shabdvani/shabd-${value}/`;
}

/** Website URL for one rule; the web page lists all 29 rules and the app reads ?niyam=. */
export function createNiyamShareUrl(number: number | string): string {
  const value = parseNumber(String(number), 1, rules.length);
  if (!value) throw new Error('Invalid rule number');
  return sitePath('/bishnoi-29-niyam-rules/', { niyam: value });
}

/** Website URL for one Katha; uses the matching page when available. */
export function createKathaShareUrl(id: string): string {
  if (!kathas.some((item) => item.id === id)) throw new Error('Invalid Katha id');
  const slug = kathaWebSlugs[id];
  return slug ? `${SITE_ORIGIN}/${slug}/` : sitePath('/category/katha/', { katha: id });
}

/** Website URL for one Dham; uses the matching page when available. */
export function createDhamShareUrl(id: string): string {
  if (!dhams.some((item) => item.id === id)) throw new Error('Invalid Dham id');
  const slug = dhamWebSlugs[id];
  return slug
    ? `${SITE_ORIGIN}/${slug}/`
    : sitePath('/category/tirth-sthal-ke-bare-mein/', { dham: id });
}

/** Website URL for one event; the website calendar page stays the fallback. */
export function createMelaShareUrl(id: string): string {
  if (!events.some((item) => item.id === id)) throw new Error('Invalid event id');
  return sitePath('/bishnoi-calendar/', { mela: id });
}

/** Website URL for one Bhakti / Bhajan / Sakhi item; matching website category is the fallback. */
export function createBhaktiShareUrl(id: string): string {
  const item = bhaktiItems.find((candidate) => candidate.id === id);
  if (!item) throw new Error('Invalid Bhakti id');
  const category = bhaktiWebCategories[item.type] ?? 'aarti-evam-bhajan';
  return sitePath(`/category/${category}/`, { bhakti: item.id });
}

/** Website URL for the Panchang snapshot page, with an optional stored date. */
export function createPanchangShareUrl(date?: string): string {
  const valid = date ? validDate(date) : null;
  return sitePath('/aaj-ki-tithi/', valid ? { date: valid } : undefined);
}

/** Public website home. */
export function createHomeShareUrl(): string {
  return `${SITE_ORIGIN}/`;
}
