import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react-native';
import { AppHeader, AppText, BottomNav, Card, IconButton, ItemRow, Screen } from '../src/components/ui';
import { events, panchangSnapshot } from '../src/content/data';
import { useAppStore } from '../src/store';
import { useThemeColors } from '../src/theme';

const fields = [
  ['तिथि', `${panchangSnapshot.tithi}, ${panchangSnapshot.tithiUntil} तक`],
  ['नक्षत्र', `${panchangSnapshot.nakshatra}, ${panchangSnapshot.nakshatraUntil} तक`],
  ['योग', panchangSnapshot.yoga],
  ['करण', 'जानकारी उपलब्ध नहीं'],
  ['चंद्र राशि', panchangSnapshot.moonSign],
  ['सूर्योदय / सूर्यास्त', `${panchangSnapshot.sunrise} · ${panchangSnapshot.sunset}`],
  ['राहुकाल', panchangSnapshot.rahukaal],
  ['अभिजित मुहूर्त', panchangSnapshot.abhijit],
  ['विक्रम संवत', panchangSnapshot.samvat],
];

export default function PanchangScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const city = useAppStore((state) => state.city);
  const [date, setDate] = useState(panchangSnapshot.date);
  const sample = date === panchangSnapshot.date;
  const moveDate = (amount: number) => {
    const next = new Date(`${date}T12:00:00`);
    next.setDate(next.getDate() + amount);
    setDate(`${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}-${String(next.getDate()).padStart(2, '0')}`);
  };
  return (
    <Screen footer={<BottomNav />} contentStyle={{ gap: 15 }}>
      <AppHeader title="पंचांग" right={<Pressable onPress={() => router.push('/settings')} style={[styles.city, { backgroundColor: colors.tint }]}><MapPin size={14} color={colors.primary} /><AppText size={13} bold color={colors.primary}>{city}</AppText></Pressable>} />
      <Card style={styles.dateBar}>
        <Pressable onPress={() => moveDate(-1)} accessibilityRole="button" style={styles.dateButton}><ChevronLeft size={18} color={colors.ink} /><AppText size={13}>पिछला दिन</AppText></Pressable>
        <Pressable onPress={() => setDate(panchangSnapshot.date)} accessibilityRole="button" style={[styles.todayButton, { backgroundColor: colors.primary }]}><AppText size={13} bold color={colors.onPrimary}>नमूना दिन</AppText></Pressable>
        <Pressable onPress={() => moveDate(1)} accessibilityRole="button" style={styles.dateButton}><AppText size={13}>अगला दिन</AppText><ChevronRight size={18} color={colors.ink} /></Pressable>
      </Card>
      <Card tone="forest" style={styles.hero}>
        <AppText size={13} color="#F5C767">{sample ? panchangSnapshot.dateLabel : date}</AppText>
        <AppText size={15} color="#E4E9E2">{sample ? panchangSnapshot.paksha : 'इस तारीख का नमूना उपलब्ध नहीं'}</AppText>
        <AppText size={35} serif bold color="#FFFFFF">{sample ? panchangSnapshot.tithi : 'जानकारी उपलब्ध नहीं'}</AppText>
        <View style={styles.sampleTag}><AppText size={12} bold color="#F5C767">नमूना पंचांग</AppText></View>
      </Card>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {(sample ? fields : fields.map(([label]) => [label, 'जानकारी उपलब्ध नहीं'])).map(([label, value]) => <ItemRow key={label} title={label} subtitle={value} />)}
        <View style={[styles.timezone, { backgroundColor: colors.tint }]}><AppText size={12} color={colors.muted}>समय {city} (IST, UTC+5:30) के लिए · वास्तविक शहर-आधारित गणना बाद में जुड़ेगी।</AppText></View>
      </Card>
      <AppText size={16} bold>आने वाले सात दिन</AppText>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {Array.from({ length: 7 }, (_, index) => {
          const day = new Date(`${panchangSnapshot.date}T12:00:00`);
          day.setDate(day.getDate() + index + 1);
          return <ItemRow key={index} title={day.toLocaleDateString('hi-IN', { day: 'numeric', weekday: 'short', month: 'short' })} subtitle="पंचांग जानकारी उपलब्ध नहीं" trailing={<ChevronRight size={16} color={colors.muted} />} onPress={() => setDate(`${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`)} />;
        })}
      </Card>
      <AppText size={16} bold>आने वाली अमावस्याएँ · नमूना</AppText>
      {events.filter((event) => event.kind === 'अमावस्या' || event.title.includes('अमावस्या')).slice(0, 3).map((event) => (
        <Card key={event.id}><AppText size={16} bold>{event.title}</AppText><AppText size={13} color={colors.muted}>{event.dateLabel} · {event.detail}</AppText></Card>
      ))}
      <AppText size={11} color={colors.muted}>पंचांग का यह snapshot 27 दिसंबर 2026 का है। अन्य तारीखों की गणना उपलब्ध नहीं है।</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  city: { height: 38, paddingHorizontal: 10, borderRadius: 19, flexDirection: 'row', alignItems: 'center', gap: 5 },
  dateBar: { padding: 7, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 4 },
  dateButton: { flexDirection: 'row', minHeight: 42, alignItems: 'center', gap: 2 },
  todayButton: { minHeight: 40, borderRadius: 13, paddingHorizontal: 14, justifyContent: 'center' },
  hero: { padding: 20, minHeight: 160, justifyContent: 'center', gap: 4 },
  sampleTag: { position: 'absolute', right: 17, top: 18, borderWidth: 1, borderColor: '#997B43', borderRadius: 14, paddingHorizontal: 9, paddingVertical: 3 },
  timezone: { paddingHorizontal: 14, paddingVertical: 11 },
});
