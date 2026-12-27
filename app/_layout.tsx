import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { NotoSansDevanagari_400Regular, NotoSansDevanagari_500Medium, NotoSansDevanagari_700Bold } from '@expo-google-fonts/noto-sans-devanagari';
import { NotoSerifDevanagari_400Regular, NotoSerifDevanagari_700Bold } from '@expo-google-fonts/noto-serif-devanagari';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useThemeColors } from '../src/theme';
import 'react-native-reanimated';

void SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } },
});

function Navigation() {
  const colors = useThemeColors();
  return (
    <>
      <StatusBar style={colors.background === '#101F19' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background }, animation: 'slide_from_right' }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="panchang" />
        <Stack.Screen name="bhakti/index" />
        <Stack.Screen name="bhakti/[type]/[id]" />
        <Stack.Screen name="bhajan" />
        <Stack.Screen name="katha/index" />
        <Stack.Screen name="katha/[id]" />
        <Stack.Screen name="dham/index" />
        <Stack.Screen name="dham/[slug]" />
        <Stack.Screen name="biography" />
        <Stack.Screen name="search" />
        <Stack.Screen name="saved" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="shabdvani/[number]" />
        <Stack.Screen name="niyam/[number]" />
        <Stack.Screen name="melas/[id]" />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    NotoSans: NotoSansDevanagari_400Regular,
    NotoSansMedium: NotoSansDevanagari_500Medium,
    NotoSansBold: NotoSansDevanagari_700Bold,
    NotoSerif: NotoSerifDevanagari_400Regular,
    NotoSerifBold: NotoSerifDevanagari_700Bold,
  });

  useEffect(() => {
    if (error) throw error;
    if (loaded) void SplashScreen.hideAsync();
  }, [error, loaded]);

  if (!loaded) return null;
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <Navigation />
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
