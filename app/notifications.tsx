import { useRouter } from 'expo-router';
import { BellOff, Settings2 } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { ActionButton, AppHeader, AppText, Card, Screen } from '../src/components/ui';
import { useAppStore } from '../src/store';
import { useThemeColors } from '../src/theme';

export default function NotificationHistoryScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const reminders = useAppStore((state) => state.reminders);
  const enabledCount = Object.values(reminders).filter(Boolean).length;

  return (
    <Screen contentStyle={styles.content}>
      <AppHeader title="सूचना इतिहास" subtitle="याद दिलाने और ऐप सूचनाएँ" />
      <Card style={styles.emptyCard}>
        <View style={[styles.icon, { backgroundColor: colors.tint }]}>
          <BellOff size={28} color={colors.primary} />
        </View>
        <AppText size={20} serif bold style={styles.center}>अभी कोई सूचना नहीं</AppText>
        <AppText size={14} color={colors.muted} style={styles.center}>
          इस डेमो में याद दिलाने की पसंद सहेजी जाती है, लेकिन फ़ोन पर वास्तविक सूचना शेड्यूल नहीं होती।
        </AppText>
        <View style={[styles.status, { backgroundColor: colors.tint, borderColor: colors.divider }]}>
          <AppText size={13} bold>{enabledCount ? `${enabledCount} याद दिलाने की पसंद चालू` : 'कोई याद दिलाने की पसंद चालू नहीं'}</AppText>
          <AppText size={12} color={colors.muted}>पसंद बदलने पर इतिहास में नकली सूचना नहीं जोड़ी जाती।</AppText>
        </View>
        <ActionButton title="सूचना पसंद खोलें" icon={Settings2} secondary onPress={() => router.push('/settings')} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 30, gap: 16 },
  emptyCard: { alignItems: 'center', paddingVertical: 24, gap: 12 },
  icon: { width: 64, height: 64, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  center: { textAlign: 'center' },
  status: { width: '100%', borderWidth: 1, borderRadius: 14, padding: 13, gap: 4 },
});
