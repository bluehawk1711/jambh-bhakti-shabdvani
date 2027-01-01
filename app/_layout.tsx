import '../src/global.css';
import 'react-native-reanimated';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  NotoSansDevanagari_400Regular,
  NotoSansDevanagari_500Medium,
  NotoSansDevanagari_700Bold,
} from '@expo-google-fonts/noto-sans-devanagari';
import {
  NotoSerifDevanagari_400Regular,
  NotoSerifDevanagari_700Bold,
} from '@expo-google-fonts/noto-serif-devanagari';
import { useFonts } from 'expo-font';
import { Stack, usePathname, useRouter, useSegments, type ErrorBoundaryProps } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BackHandler, Platform, Pressable, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useReducedMotion } from 'react-native-reanimated';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import * as SystemUI from 'expo-system-ui';
import { PanelUIProvider } from 'panelui-native/provider';
import { useTheme } from 'panelui-native/theme';
import { useToast } from 'panelui-native/components/toast';
import { useAppStore } from '../src/store';
import { lightColors, useThemeColors } from '../src/theme';
import { WebRouteTransition } from '../src/components/web-route-transition';

void SplashScreen.preventAutoHideAsync().catch(() => undefined);

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } },
});
const pushDuration = 240;
const menuDuration = 310;
const fadeDuration = 220;

function Navigation() {
  const colors = useThemeColors();
  const reducedMotion = useReducedMotion();
  const segments = useSegments();
  const pathname = usePathname();
  const hasMasthead = (segments[0] === '(tabs)' && segments.length <= 2) || pathname === '/panchang' || pathname === '/bhakti' || pathname === '/menu' || pathname === '/biography' || pathname === '/bhajan' || pathname === '/dham' || pathname.startsWith('/dham/') || pathname.startsWith('/melas/') || pathname === '/katha' || pathname === '/moon-gallery' || pathname === '/settings' || pathname === '/saved' || pathname === '/notifications' || pathname === '/search';

  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(colors.background).catch((error) => {
      console.warn('Could not update the Android system bar color.', error);
    });
  }, [colors.background]);

  return (
    <>
      <InitialOnboardingRedirect />
      <StatusBar style={!hasMasthead && colors.background === lightColors.background ? 'dark' : 'light'} />
      <Stack
        screenLayout={Platform.OS === 'web' && !reducedMotion ? ({ children, route }) => {
          const menu = route.name === 'menu';
          const fade = route.name === '(tabs)' || route.name === 'moon-gallery' || route.name === 'onboarding';
          return <WebRouteTransition motion={menu ? 'lift' : fade ? 'fade' : 'push'} duration={menu ? menuDuration : fade ? fadeDuration : pushDuration}>{children}</WebRouteTransition>;
        } : undefined}
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: reducedMotion ? 'none' : 'simple_push',
          animationDuration: pushDuration,
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="onboarding" options={{ animation: reducedMotion ? 'none' : 'fade', animationDuration: fadeDuration }} />
        <Stack.Screen name="panchang" />
        <Stack.Screen name="moon-gallery" options={{ animation: reducedMotion ? 'none' : 'fade', animationDuration: fadeDuration }} />
        <Stack.Screen name="bhakti/index" />
        <Stack.Screen name="bhakti/[type]/[id]" />
        <Stack.Screen name="bhajan" />
        <Stack.Screen name="katha/index" />
        <Stack.Screen name="katha/[id]" />
        <Stack.Screen name="dham/index" />
        <Stack.Screen name="dham/[slug]" />
        <Stack.Screen name="menu" options={{ animation: reducedMotion ? 'none' : 'fade_from_bottom', animationDuration: menuDuration }} />
        <Stack.Screen name="biography" />
        <Stack.Screen name="search" />
        <Stack.Screen name="notifications" />
        <Stack.Screen name="saved" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="shabdvani/[number]" />
        <Stack.Screen name="niyam/[number]" />
        <Stack.Screen name="melas/[id]" />
        <Stack.Screen name="deep-link" options={{ animation: reducedMotion ? 'none' : 'fade', animationDuration: fadeDuration }} />
      </Stack>
    </>
  );
}

function InitialOnboardingRedirect() {
  const pathname = usePathname();
  const router = useRouter();
  const onboardingComplete = useAppStore((state) => state.onboardingComplete);
  const [hydrated, setHydrated] = useState(() => useAppStore.persist.hasHydrated());

  useEffect(() => {
    if (hydrated) return;
    const unsubscribe = useAppStore.persist.onFinishHydration(() => setHydrated(true));
    // Close the small render-to-effect race if AsyncStorage finishes first.
    if (useAppStore.persist.hasHydrated()) setHydrated(true);
    return unsubscribe;
  }, [hydrated]);

  useEffect(() => {
    if (!hydrated || onboardingComplete || pathname === '/onboarding' || pathname === '/deep-link') return;
    router.replace('/onboarding');
  }, [hydrated, onboardingComplete, pathname, router]);

  return null;
}

function ThemeBridge({ children }: { children: ReactNode }) {
  const appearance = useAppStore((state) => state.appearance);
  const { theme, setTheme } = useTheme();
  const targetTheme = appearance === 'system' ? 'system' : appearance;

  useEffect(() => {
    if (theme !== targetTheme) setTheme(targetTheme);
  }, [setTheme, targetTheme, theme]);

  return children;
}

function AndroidBackBehavior() {
  const pathname = usePathname();
  const segments = useSegments();
  const router = useRouter();
  const { toast } = useToast();
  const lastHomeBack = useRef(0);

  useEffect(() => {
    lastHomeBack.current = 0;
  }, [pathname]);

  useEffect(() => {
    if (Platform.OS !== 'android') return;

    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      const isTabRoot = segments[0] === '(tabs)' && segments.length <= 2;
      const isHome = pathname === '/' || pathname === '/index' || (
        isTabRoot && (segments[1] ?? 'index') === 'index'
      );

      if (isHome) {
        const now = Date.now();
        if (now - lastHomeBack.current < 2000) {
          BackHandler.exitApp();
          return true;
        }
        lastHomeBack.current = now;
        toast.show({ variant: 'default', label: 'बाहर जाने के लिए एक बार और पीछे दबाएँ' });
        return true;
      }

      if (isTabRoot) {
        router.replace('/(tabs)');
        return true;
      }

      if (router.canGoBack()) {
        router.back();
        return true;
      }
      router.replace('/(tabs)');
      return true;
    });

    return () => subscription.remove();
  }, [pathname, router, segments, toast]);

  return null;
}

export function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  const colors = useThemeColors();
  useEffect(() => {
    void SplashScreen.hideAsync().catch(() => undefined);
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, justifyContent: 'center', padding: 24, backgroundColor: colors.background }}>
      <Text style={{ color: colors.primary, fontSize: 24, fontWeight: '700' }}>ऐप शुरू नहीं हो पाया</Text>
      <Text selectable style={{ color: colors.muted, fontSize: 14, lineHeight: 22, marginTop: 12 }}>
        {error.message}
      </Text>
      <Pressable
        accessibilityRole="button"
        onPress={retry}
        style={{ alignSelf: 'flex-start', marginTop: 22, borderRadius: 12, backgroundColor: colors.primary, paddingHorizontal: 18, paddingVertical: 12 }}
      >
        <Text style={{ color: colors.onPrimary, fontWeight: '700' }}>फिर कोशिश करें</Text>
      </Pressable>
    </SafeAreaView>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    NotoSans: NotoSansDevanagari_400Regular,
    NotoSansMedium: NotoSansDevanagari_500Medium,
    NotoSansBold: NotoSansDevanagari_700Bold,
    NotoSerif: NotoSerifDevanagari_400Regular,
    NotoSerifBold: NotoSerifDevanagari_700Bold,
  });
  const [fontWaitExpired, setFontWaitExpired] = useState(false);
  const [rootHasLaidOut, setRootHasLaidOut] = useState(false);
  const splashCanHide = fontsLoaded || Boolean(fontError) || fontWaitExpired;

  useEffect(() => {
    if (fontsLoaded || fontError) {
      if (fontError) console.warn('Hindi font loading failed; the system font fallback will be used.', fontError);
      return;
    }

    const timeout = setTimeout(() => setFontWaitExpired(true), 4000);
    return () => clearTimeout(timeout);
  }, [fontError, fontsLoaded]);

  useEffect(() => {
    if (!rootHasLaidOut || !splashCanHide) return;
    void SplashScreen.hideAsync().catch((error) => {
      console.warn('Could not hide the native splash screen.', error);
    });
  }, [rootHasLaidOut, splashCanHide]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }} onLayout={() => setRootHasLaidOut(true)}>
      <SafeAreaProvider>
        <PanelUIProvider>
          <AndroidBackBehavior />
          <QueryClientProvider client={queryClient}>
            <ThemeBridge>
              <Navigation />
            </ThemeBridge>
          </QueryClientProvider>
        </PanelUIProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
