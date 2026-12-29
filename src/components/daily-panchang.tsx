import { StyleSheet, View } from 'react-native';
import { CalendarDays, Sparkles } from 'lucide-react-native';
import { AppText, ActionButton, Card } from './ui';
import { panchangSnapshot as data } from '../content/data';
import { dateTitle } from './month-calendar';
import { useThemeColors } from '../theme';

export function DailyPanchang({ date, onReset }: { date: string; onReset: () => void }) {
  const colors = useThemeColors();
  const available = date === data.date;
  return <Card style={styles.card}>
    <View style={styles.title}><CalendarDays size={20} color={colors.primary} /><AppText size={17} bold color={colors.primary}>दैनिक पंचांग</AppText></View>
    <AppText size={12} color={colors.muted}>{dateTitle(date)} · {data.city}</AppText>
    {available ? <>
      <View style={[styles.summary, { backgroundColor: colors.background, borderColor: colors.divider }]}>
        <View style={[styles.paksha, { backgroundColor: colors.accentTint }]}><AppText size={12} color={colors.primary}>{data.paksha}</AppText></View>
        <View style={styles.tithis}><View style={styles.tithi}><AppText size={12} color={colors.muted}>तिथि</AppText><AppText size={22} serif bold color={colors.primary}>{data.tithi}</AppText></View><View style={[styles.tithi, { borderLeftWidth: 1, borderColor: colors.divider }]}><AppText size={12} color={colors.muted}>अगली तिथि</AppText><AppText size={20} serif bold>{data.nextTithi}</AppText></View></View>
        <View style={[styles.end, { borderColor: colors.divider }]}><AppText size={13} color={colors.muted}>तिथि समाप्ति · <AppText size={13} bold>{data.tithiUntil} तक</AppText></AppText></View>
      </View>
      <View style={[styles.nakshatra, { backgroundColor: colors.tint }]}><Sparkles size={17} color={colors.primary} /><AppText size={13} color={colors.primary}>नक्षत्र</AppText><AppText size={15} bold style={styles.flexText}>{data.nakshatra}</AppText><AppText size={11} color={colors.muted}>चंद्र राशि · {data.moonSign}</AppText></View>
      {[
        ['सूर्योदय', data.sunrise], ['सूर्यास्त', data.sunset], ['नक्षत्र समाप्ति', data.nakshatraUntil], ['योग', data.yoga], ['करण', 'जानकारी उपलब्ध नहीं'], ['राहुकाल', data.rahukaal], ['अभिजित मुहूर्त', data.abhijit], ['विक्रम संवत', data.samvat],
      ].map(([name, value]) => <View key={name} style={[styles.detail, { borderColor: colors.divider }]}><AppText size={12} color={colors.muted}>{name}</AppText><AppText size={13} style={styles.value}>{value}</AppText></View>)}
      <AppText size={11} color={colors.muted}>समय {data.city} · IST (UTC+5:30)</AppText>
    </> : <><AppText size={15}>इस तारीख का पंचांग अभी उपलब्ध नहीं है।</AppText><ActionButton title="27 दिसंबर का पंचांग देखें" secondary onPress={onReset} /></>}
  </Card>;
}

const styles = StyleSheet.create({
  card: { borderRadius: 24, padding: 16, gap: 12 },
  title: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  summary: { borderWidth: 1, borderRadius: 20, padding: 14, gap: 16 },
  paksha: { alignSelf: 'center', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 5 },
  tithis: { flexDirection: 'row' },
  tithi: { flex: 1, alignItems: 'center', paddingHorizontal: 7 },
  end: { alignItems: 'center', paddingTop: 10, borderTopWidth: StyleSheet.hairlineWidth },
  nakshatra: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 7, padding: 12, borderRadius: 14 },
  flexText: { flexGrow: 1 },
  detail: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingBottom: 8, borderBottomWidth: StyleSheet.hairlineWidth },
  value: { flex: 1, textAlign: 'right' },
});
