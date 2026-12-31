import { useRouter } from 'expo-router';
import { CircleHelp, House, Search } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { ActionButton, AppHeader, AppText, Screen } from '../src/components/ui';
import { useThemeColors } from '../src/theme';

export default function NotFoundScreen() {
  const router = useRouter();
  const colors = useThemeColors();

  return (
    <Screen contentStyle={styles.content}>
      <AppHeader title="जम्भ भक्ति" />
      <View style={styles.card}>
        <ViewIcon color={colors.primary} />
        <AppText accessibilityRole="header" size={26} serif bold>पृष्ठ नहीं मिला</AppText>
        <AppText size={15} color={colors.muted} style={styles.description}>
          यह लिंक बदल गया हो सकता है या इस सामग्री का पता उपलब्ध नहीं है। आप घर लौटें या खोज से सही पृष्ठ खोलें।
        </AppText>
        <View style={styles.actions}>
          <ActionButton title="होम पर जाएँ" icon={House} onPress={() => router.replace('/')} />
          <ActionButton title="खोजें" icon={Search} secondary onPress={() => router.replace('/search')} />
        </View>
      </View>
    </Screen>
  );
}

function ViewIcon({ color }: { color: string }) {
  return (
    <View style={styles.icon}>
      <CircleHelp size={34} color={color} strokeWidth={1.8} />
    </View>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, paddingHorizontal: 20 },
  card: { alignItems: 'flex-start', paddingVertical: 28, gap: 10 },
  icon: { minHeight: 44, justifyContent: 'center' },
  description: { maxWidth: 360, marginBottom: 9 },
  actions: { width: '100%', gap: 9 },
});
