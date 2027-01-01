import type { DeepLinkTarget } from './deep-links';

/**
 * Target from a shared link that arrived while onboarding was not complete.
 * Kept in memory only and consumed once after onboarding finishes.
 */
let pendingDeepLink: DeepLinkTarget | null = null;

export function setPendingDeepLink(target: DeepLinkTarget): void {
  pendingDeepLink = {
    type: target.type,
    pathname: target.pathname,
    ...(target.params ? { params: { ...target.params } } : {}),
  };
}

export function takePendingDeepLink(): DeepLinkTarget | null {
  const target = pendingDeepLink;
  pendingDeepLink = null;
  return target;
}
