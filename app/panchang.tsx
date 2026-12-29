import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { MapPin } from 'lucide-react-native';
import { AppHeader, AppText, BottomNav, Screen } from '../src/components/ui';
import { DailyPanchang } from '../src/components/daily-panchang';
import { MonthCalendar } from '../src/components/month-calendar';
import { panchangSnapshot } from '../src/content/data';
import { useAppStore } from '../src/store';
import { useThemeColors } from '../src/theme';
import { showActionToast } from '../src/feedback';

export default function PanchangScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const city = useAppStore((state) => state.city);
  const [date, setDate] = useState(panchangSnapshot.date);
  const returnToAvailableDate = () => {
    setDate(panchangSnapshot.date);
    showActionToast('उपलब्ध पंचांग चुना', panchangSnapshot.dateLabel, 'info');
  };

  return (
    <Screen footer={<BottomNav />} contentStyle={styles.content}>
      <AppHeader
        title="पंचांग"
        subtitle="दर्ज तारीख का विवरण और तिथि कैलेंडर"
        meta={<Pressable onPress={() => router.push('/settings')} accessibilityRole="button" accessibilityLabel={`शहर बदलें, ${city}`} style={[styles.city, { backgroundColor: colors.tint }]}><MapPin size={14} color={colors.primary} /><AppText size={12} bold color={colors.primary}>{city}</AppText></Pressable>}
      />
      <AppText size={12} color={colors.muted}>कैलेंडर में तारीख चुनें। अभी केवल {panchangSnapshot.dateLabel} का पंचांग उपलब्ध है।</AppText>
      <MonthCalendar value={date} onChange={setDate} />
      <DailyPanchang date={date} onReset={returnToAvailableDate} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 12, gap: 12 },
  city: { minHeight: 44, borderRadius: 18, flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10 },
});
