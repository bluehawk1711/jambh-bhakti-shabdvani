import { useRouter } from 'expo-router';
import { CircleHelp, House, Search } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { ActionButton, AppHeader, AppText, Card, Screen } from '../src/components/ui';
import { useThemeColors } from '../src/theme';

export default function NotFoundScreen() {
  const router = useRouter();
  const colors = useThemeColors();

  return (
    <Screen contentStyle={styles.content}>
      <AppHeader title="पृष्ठ नहीं मिला" />
      <View style={{ flex: 1, justifyContent: 'center' }}>
      <Card tone="tint" style={styles.card}>
        <ViewIcon color={colors.primary} />
        <AppText size={12} bold color={colors.primary}>पृष्ठ 404</AppText>
        <AppText size={27} serif bold style={styles.title}>यह पृष्ठ नहीं मिला</AppText>
        <AppText size={15} color={colors.muted} style={styles.description}>
          यह लिंक बदल गया हो सकता है या इस सामग्री का पता उपलब्ध नहीं है। आप घर लौटें या खोज से सही पृष्ठ खोलें।
        </AppText>
        <View style={styles.actions}>
          <ActionButton title="होम पर जाएँ" icon={House} onPress={() => router.replace('/')} />
          <ActionButton title="खोजें" icon={Search} secondary onPress={() => router.replace('/search')} />
        </View>
      </Card>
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
  card: { alignItems: 'center', paddingVertical: 28, paddingHorizontal: 20, gap: 8 },
  icon: { width: 68, height: 68, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  title: { textAlign: 'center' },
  description: { textAlign: 'center', maxWidth: 320, marginBottom: 9 },
  actions: { width: '100%', gap: 9 },
});
