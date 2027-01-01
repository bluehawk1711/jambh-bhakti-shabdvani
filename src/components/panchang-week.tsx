import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { panchangSnapshot } from '../content/data';
import { useAppStore } from '../store';
import { useThemeColors } from '../theme';
import { dateKey, dateTitle } from './month-calendar';
import { AppText } from './ui';

const days = ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'];
const dateNumber = new Intl.NumberFormat('hi-IN-u-nu-deva');
const week = Array.from({ length: 6 }, (_, offset) => {
  const date = new Date(`${panchangSnapshot.date}T12:00:00`);
  date.setDate(date.getDate() + offset);
  return { iso: dateKey(date), day: days[date.getDay()], number: dateNumber.format(date.getDate()) };
});

export function PanchangWeek() {
  const router = useRouter();
  const colors = useThemeColors();
  const fontSize = useAppStore((state) => state.fontSize);
  const { width, fontScale } = useWindowDimensions();
  const wrapDays = (width - 32) / (fontScale * (fontSize === 'large' ? 1.16 : 1)) < 238;

  return (
    <View style={styles.preview}>
      <View style={styles.week}>
        {week.map((date) => {
          const available = date.iso === panchangSnapshot.date;
          return (
            <Pressable
              key={date.iso}
              accessibilityRole="button"
              accessibilityLabel={`${dateTitle(date.iso)} का पंचांग`}
              onPress={() => router.push({ pathname: '/panchang', params: { date: date.iso } })}
              style={({ pressed }) => [styles.day, {
                flexBasis: wrapDays ? '30%' : 0,
                backgroundColor: available ? colors.primary : colors.surface,
                borderColor: available ? colors.primary : colors.divider,
                opacity: pressed ? 0.75 : 1,
              }]}
            >
              <AppText size={10} color={available ? colors.onPrimary : colors.muted} style={styles.center}>{date.day}</AppText>
              <AppText size={14} bold color={available ? colors.onPrimary : colors.ink} style={styles.center}>{date.number}</AppText>
            </Pressable>
          );
        })}
      </View>
      <View style={styles.week}>
        {[
          { label: 'अमावस्या', hint: 'पौष अमावस्या व्रत का विवरण', action: () => router.push('/melas/paush-amavasya') },
          { label: 'पूर्णिमा', hint: 'पूर्णिमा की चंद्र कला देखें', action: () => router.push({ pathname: '/moon-gallery', params: { phase: 'full' } }) },
          { label: 'पंचांग देखें', hint: 'पंचांग कैलेंडर देखें', action: () => router.push('/panchang') },
        ].map(({ label, hint, action }) => (
          <Pressable key={label} accessibilityRole="button" accessibilityLabel={hint} onPress={action}
            style={({ pressed }) => [styles.shortcut, { backgroundColor: colors.accentTint, opacity: pressed ? 0.72 : 1 }]}>
            <AppText size={12} bold color={colors.primary} style={styles.center}>{label}</AppText>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  preview: { gap: 8 },
  week: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  day: { flexGrow: 1, minWidth: 44, minHeight: 52, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 3 },
  shortcut: { flexGrow: 1, flexBasis: '30%', minHeight: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5 },
  center: { textAlign: 'center' },
});
