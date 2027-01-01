import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { CircleHelp, House, Search } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { ActionButton, AppHeader, AppText, Screen } from '../src/components/ui';
import { useAppStore } from '../src/store';
import { useThemeColors } from '../src/theme';
import { deepLinkTargetHref, parseIncomingDeepLink } from '../src/links/deep-links';
import { setPendingDeepLink } from '../src/links/pending-deep-link';

/**
 * Single gate for every incoming deep link.
 *
 * It waits for settings hydration, validates the URL against the supported
 * website routes, remembers the destination while onboarding is pending,
 * and replaces itself with the target so the gate never stays in the stack.
 */
export default function DeepLinkScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const params = useLocalSearchParams<{ url?: string | string[] }>();
  const rawUrl = Array.isArray(params.url) ? params.url[0] : params.url;
  const target = useMemo(() => (rawUrl ? parseIncomingDeepLink(rawUrl) : null), [rawUrl]);
  const onboardingComplete = useAppStore((state) => state.onboardingComplete);
  const [hydrated, setHydrated] = useState(() => useAppStore.persist.hasHydrated());
  const handledUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (hydrated) return;
    const unsubscribe = useAppStore.persist.onFinishHydration(() => setHydrated(true));
    if (useAppStore.persist.hasHydrated()) setHydrated(true);
    return unsubscribe;
  }, [hydrated]);

  useEffect(() => {
    if (!hydrated || !rawUrl || handledUrlRef.current === rawUrl) return;
    handledUrlRef.current = rawUrl;
    if (!target) return;

    if (!onboardingComplete) {
      setPendingDeepLink(target);
      router.replace('/onboarding');
      return;
    }

    router.replace(deepLinkTargetHref(target));
  }, [hydrated, onboardingComplete, rawUrl, router, target]);

  if (!hydrated || (target && !onboardingComplete)) {
    return (
      <Screen contentStyle={styles.content}>
        <AppHeader title="जम्भ भक्ति" />
        <AppText size={15} color={colors.muted}>लिंक खोल रहे हैं…</AppText>
      </Screen>
    );
  }

  if (!target) {
    return (
      <Screen contentStyle={styles.content}>
        <AppHeader title="जम्भ भक्ति" />
        <View style={styles.card}>
          <View style={styles.icon}>
            <CircleHelp size={34} color={colors.primary} strokeWidth={1.8} />
          </View>
          <AppText accessibilityRole="header" size={26} serif bold>लिंक उपलब्ध नहीं है</AppText>
          <AppText size={15} color={colors.muted} style={styles.description}>
            यह लिंक बदल गया हो सकता है या इस सामग्री का पता उपलब्ध नहीं है। आप घर लौटें या खोज से सही पृष्ठ खोलें।
          </AppText>
          <View style={styles.actions}>
            <ActionButton title="होम पर जाएँ" icon={House} onPress={() => router.replace('/(tabs)')} />
            <ActionButton title="खोजें" icon={Search} secondary onPress={() => router.replace('/search')} />
          </View>
        </View>
      </Screen>
    );
  }

  return (
    <Screen contentStyle={styles.content}>
      <AppHeader title="जम्भ भक्ति" />
      <AppText size={15} color={colors.muted}>लिंक खोल रहे हैं…</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingHorizontal: 20 },
  card: { alignItems: 'flex-start', paddingVertical: 28, gap: 10 },
  icon: { minHeight: 44, justifyContent: 'center' },
  description: { maxWidth: 360, marginBottom: 9 },
  actions: { width: '100%', gap: 9 },
});
