import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useThemeColors } from '../theme';
import type { AdBannerProps, AdPlacement } from './ad-banner';

type AdsModule = typeof import('react-native-google-mobile-ads');

// Real AdMob unit IDs will replace these entries; every placement falls back to Google's test banner.
const PLACEMENT_UNIT_IDS: Partial<Record<AdPlacement, string>> = {};

let adsModule: AdsModule | null | undefined;
let initialization: Promise<unknown> | null = null;

function getAdsModule(): AdsModule | null {
  if (adsModule === undefined) {
    try {
      adsModule = require('react-native-google-mobile-ads') as AdsModule;
    } catch (error) {
      // Expo Go and web builds do not include the native ads module.
      console.warn('Google Mobile Ads is not available in this runtime.', error);
      adsModule = null;
    }
  }
  return adsModule;
}

function ensureAdsInitialized(ads: AdsModule) {
  if (!initialization) {
    initialization = ads.default().initialize().catch((error) => {
      console.warn('Google Mobile Ads did not initialize.', error);
      initialization = null;
    });
  }
  return initialization;
}

export function AdBanner({ placement, style }: AdBannerProps) {
  const colors = useThemeColors();
  const ads = getAdsModule();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (ads) void ensureAdsInitialized(ads);
  }, [ads]);

  if (!ads || failed) return null;

  const { BannerAd, BannerAdSize, TestIds } = ads;
  const unitId = PLACEMENT_UNIT_IDS[placement] ?? TestIds.BANNER;

  return (
    <View style={[styles.wrap, style]} accessible={false}>
      <View style={[styles.frame, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
        <BannerAd
          unitId={unitId}
          size={BannerAdSize.BANNER}
          onAdFailedToLoad={(error) => {
            setFailed(true);
            console.warn('Banner ad failed to load.', error.message);
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { width: '100%', alignItems: 'center', paddingVertical: 4 },
  frame: { borderRadius: 12, borderWidth: StyleSheet.hairlineWidth, overflow: 'hidden', minHeight: 50, minWidth: 320, alignItems: 'center', justifyContent: 'center' },
});
