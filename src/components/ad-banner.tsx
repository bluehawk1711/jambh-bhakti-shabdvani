import type { StyleProp, ViewStyle } from 'react-native';

export type AdPlacement =
  | 'home'
  | 'shabdvani'
  | 'jap'
  | 'melas'
  | 'niyam'
  | 'panchang'
  | 'dham'
  | 'dham-detail'
  | 'bhakti'
  | 'bhajan'
  | 'mela-detail'
  | 'biography'
  | 'katha'
  | 'saved'
  | 'search'
  | 'menu'
  | 'moon-gallery'
  | 'notifications'
  | 'settings';

export type AdBannerProps = {
  placement: AdPlacement;
  style?: StyleProp<ViewStyle>;
};

// Web builds have no Google Mobile Ads SDK; native builds use ad-banner.native.tsx.
export function AdBanner(_props: AdBannerProps) {
  return null;
}
