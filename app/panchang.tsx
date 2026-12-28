import { useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppHeader, AppText, BottomNav, Card, Screen } from '../src/components/ui';
import { panchangSnapshot } from '../src/content/data';
import { useAppStore } from '../src/store';
import { useThemeColors } from '../src/theme';
import { showActionToast } from '../src/feedback';

const fields = [
  ['तिथि', `${panchangSnapshot.tithi}, शाम 5:15 तक`],
  ['नक्षत्र', `${panchangSnapshot.nakshatra}, शाम 6:05 तक`],
  ['योग', panchangSnapshot.yoga],
  ['करण', 'जानकारी उपलब्ध नहीं'],
  ['चंद्र राशि', panchangSnapshot.moonSign],
  ['सूर्योदय / सूर्यास्त', `${panchangSnapshot.sunrise} · ${panchangSnapshot.sunset}`],
  ['राहुकाल', panchangSnapshot.rahukaal],
  ['अभिजित मुहूर्त', panchangSnapshot.abhijit],
  ['विक्रम संवत', panchangSnapshot.samvat],
];

const upcomingTithis = ['पौष शुक्ल पंचमी', 'पौष शुक्ल षष्ठी', 'पौष शुक्ल सप्तमी', 'पौष शुक्ल अष्टमी', 'पौष शुक्ल नवमी', 'पौष शुक्ल दशमी', 'पौष शुक्ल एकादशी'];
const upcomingAmavasyas = [
  { title: 'पौष अमावस्या', detail: '6 जनवरी, रात 11:14 से 8 जनवरी, रात 1:55 तक' },
  { title: 'माघ अमावस्या', detail: '5 फरवरी, रात 7:06 से 6 फरवरी, रात 9:27 तक' },
  { title: 'फाल्गुन अमावस्या', detail: '7 मार्च, दोपहर 1:47 से 8 मार्च, दोपहर 3:01 तक' },
  { title: 'चैत्र अमावस्या', detail: '6 अप्रैल, सुबह 5:42 से 7 अप्रैल, सुबह 5:22 तक' },
];

function formatDate(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export default function PanchangScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const city = useAppStore((state) => state.city);
  const [date, setDate] = useState(panchangSnapshot.date);
  const sample = date === panchangSnapshot.date;

  const moveDate = (amount: number) => {
    const next = new Date(`${date}T12:00:00`);
    next.setDate(next.getDate() + amount);
    const nextDate = formatDate(next);
    setDate(nextDate);
    const nextDateLabel = next.toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    showActionToast('पंचांग की तारीख बदली', `${nextDateLabel} · ${nextDate === panchangSnapshot.date ? 'नमूना पंचांग उपलब्ध है।' : 'पंचांग डेटा उपलब्ध नहीं है।'}`, 'info');
  };

  return (
    <Screen footer={<BottomNav />} contentStyle={styles.content}>
      <AppHeader title="पंचांग" right={(
        <Pressable onPress={() => router.push('/settings')} accessibilityRole="button" accessibilityLabel={`शहर बदलें, ${city}`} style={[styles.city, { backgroundColor: colors.tint, borderColor: colors.divider }]}>
          <MapPin size={14} color={colors.primary} />
          <AppText size={13} bold color={colors.primary}>{city}</AppText>
        </Pressable>
      )} />

      <View style={[styles.dateBar, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
        <Pressable onPress={() => moveDate(-1)} accessibilityRole="button" style={styles.dateButton}>
          <ChevronLeft size={17} color={colors.ink} /><AppText size={12}>पिछला दिन</AppText>
        </Pressable>
        <Pressable onPress={() => {
          setDate(panchangSnapshot.date);
          showActionToast('नमूना पंचांग पर लौटे', panchangSnapshot.dateLabel, 'info');
        }} accessibilityRole="button" style={[styles.todayButton, { backgroundColor: colors.primary }]}>
          <AppText size={12} bold color={colors.onPrimary}>आज</AppText>
        </Pressable>
        <Pressable onPress={() => moveDate(1)} accessibilityRole="button" style={styles.dateButton}>
          <AppText size={12}>अगला दिन</AppText><ChevronRight size={17} color={colors.ink} />
        </Pressable>
      </View>

      <View style={styles.hero}>
        <Image
          pointerEvents="none"
          source={require('../assets/images/tithi-hero-reference.png')}
          resizeMode="cover"
          style={[StyleSheet.absoluteFill, styles.heroImage]}
        />
        <LinearGradient colors={['rgba(11,46,38,0.91)', 'rgba(11,46,38,0.82)', 'rgba(11,46,38,0.68)']} style={StyleSheet.absoluteFill} />
        <View style={styles.heroTop}>
          <AppText size={12} bold color="#F5C767">{sample ? panchangSnapshot.dateLabel : date}</AppText>
          <View style={styles.sampleTag}><AppText size={10} bold color="#F5C767">नमूना</AppText></View>
        </View>
        <AppText size={13} color="#E4E9E2">{sample ? panchangSnapshot.paksha : 'इस तारीख का नमूना उपलब्ध नहीं'}</AppText>
        <AppText size={31} serif bold color="#FFFFFF">{sample ? panchangSnapshot.tithi : 'जानकारी उपलब्ध नहीं'}</AppText>
      </View>

      <View style={[styles.table, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
        {fields.map(([label, value], index) => (
          <View key={label} style={[styles.tableRow, index < fields.length - 1 && { borderBottomColor: colors.divider, borderBottomWidth: StyleSheet.hairlineWidth }]}>
            <AppText size={12} color={colors.muted}>{label}</AppText>
            <AppText size={12} style={styles.tableValue}>{sample ? value : 'जानकारी उपलब्ध नहीं'}</AppText>
          </View>
        ))}
        <View style={[styles.timezone, { backgroundColor: colors.tint }]}>
          <AppText size={10} color={colors.muted}>समय {city} (IST, UTC+5:30) के अनुसार · नमूना पंचांग</AppText>
        </View>
      </View>

      <View style={styles.sectionHeading}>
        <AppText size={16} bold>आने वाले सात दिन</AppText>
        <AppText size={11} color={colors.muted}>नमूना</AppText>
      </View>
      <View style={[styles.upcoming, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
        {upcomingTithis.map((tithi, index) => {
          const day = new Date(`${date}T12:00:00`);
          day.setDate(day.getDate() + index + 1);
          return (
            <Pressable key={tithi} onPress={() => {
              const selectedDate = formatDate(day);
              setDate(selectedDate);
              showActionToast('तारीख चुनी गई', 'इस तारीख का पंचांग डेटा उपलब्ध नहीं है।', 'info');
            }} accessibilityRole="button" style={[styles.dayRow, index < upcomingTithis.length - 1 && { borderBottomColor: colors.divider, borderBottomWidth: StyleSheet.hairlineWidth }]}>
              <AppText size={12} bold>{day.toLocaleDateString('hi-IN', { day: 'numeric', weekday: 'short' })}</AppText>
              <AppText size={12} color={colors.muted}>{sample ? tithi : 'पंचांग जानकारी उपलब्ध नहीं'}</AppText>
              <ChevronRight size={14} color={colors.muted} />
            </Pressable>
          );
        })}
      </View>

      <View style={styles.sectionHeading}><AppText size={16} bold>आने वाली अमावस्याएँ</AppText></View>
      {upcomingAmavasyas.map((event) => (
        <Card key={event.title} style={styles.amavasyaCard}>
          <AppText size={14} bold>{event.title}</AppText>
          <AppText size={11} color={colors.muted}>{event.detail}</AppText>
        </Card>
      ))}
      <AppText size={10} color={colors.muted}>तिथियाँ नमूना हैं; यात्रा या व्रत से पहले स्थानीय पंचांग से पुष्टि करें।</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 10, paddingTop: 3, paddingBottom: 22, gap: 10 },
  city: { minHeight: 34, paddingHorizontal: 9, borderRadius: 18, borderWidth: 1, flexDirection: 'row', alignItems: 'center', gap: 4 },
  dateBar: { minHeight: 43, borderRadius: 13, borderWidth: 1, paddingHorizontal: 5, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dateButton: { minHeight: 40, paddingHorizontal: 3, flexDirection: 'row', alignItems: 'center', gap: 1 },
  todayButton: { minWidth: 39, height: 34, borderRadius: 11, paddingHorizontal: 11, justifyContent: 'center', alignItems: 'center' },
  hero: { minHeight: 103, padding: 13, borderRadius: 15, overflow: 'hidden', justifyContent: 'center', gap: 1 },
  heroImage: { opacity: 0.55 },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sampleTag: { borderRadius: 10, borderWidth: 1, borderColor: 'rgba(245,199,103,0.55)', paddingHorizontal: 7, paddingVertical: 1 },
  table: { overflow: 'hidden', borderWidth: 1, borderRadius: 13 },
  tableRow: { minHeight: 32, paddingHorizontal: 10, paddingVertical: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  tableValue: { flex: 1, textAlign: 'right' },
  timezone: { paddingHorizontal: 10, paddingVertical: 7 },
  sectionHeading: { minHeight: 25, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  upcoming: { borderWidth: 1, borderRadius: 13, overflow: 'hidden' },
  dayRow: { minHeight: 29, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 6 },
  amavasyaCard: { padding: 10, gap: 1, borderRadius: 13 },
});
