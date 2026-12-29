import { useRouter } from 'expo-router';
import { Bell, Settings2 } from 'lucide-react-native';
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
        <View style={[styles.icon, { backgroundColor: colors.tint }]}><Bell size={23} color={colors.primary} /></View>
        <AppText size={12} bold color={colors.primary}>इतिहास खाली है</AppText>
        <AppText size={23} serif bold>अभी कोई सूचना नहीं</AppText>
        <AppText size={14} color={colors.muted}>फ़ोन पर वास्तविक सूचनाएँ अभी शेड्यूल नहीं होतीं। याद रखने की पसंद आप नीचे बदल सकते हैं।</AppText>
        <View style={[styles.status, { borderColor: colors.divider }]}>
          <AppText size={12} color={colors.muted}>सहेजी हुई पसंद</AppText>
          <AppText size={16} bold>{enabledCount ? `${enabledCount} विकल्प चालू` : 'कोई विकल्प चालू नहीं'}</AppText>
        </View>
        <ActionButton title="सूचना पसंद खोलें" icon={Settings2} secondary onPress={() => router.push('/settings')} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 44, gap: 16 },
  emptyCard: { alignItems: 'flex-start', padding: 20, gap: 12, borderRadius: 20 },
  icon: { width: 48, height: 48, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  status: { width: '100%', borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 14, gap: 2, marginTop: 8 },
});
