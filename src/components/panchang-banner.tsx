import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRight, CalendarDays } from 'lucide-react-native';
import { AppText } from './ui';
import { MoonPhaseLink } from './moon-phase-link';
import { panchangSnapshot as panchang } from '../content/data';
import { useThemeColors } from '../theme';
import { useAppStore } from '../store';

export function PanchangBanner() {
  const colors = useThemeColors();
  const router = useRouter();
  const fontSize = useAppStore((state) => state.fontSize);
  const { width, fontScale } = useWindowDimensions();
  const compact = width < 370;
  const stacked = (width - 64) / (fontScale * (fontSize === 'large' ? 1.16 : 1)) < 195;
  const shortDate = panchang.dateLabel.replace(/^[^,]+,\s*/, '');
  const openPanchang = () => router.push('/panchang');

  return (
    <View style={[styles.hero, { backgroundColor: colors.panchangBackground, borderColor: colors.panchangLine }]}>
      <LinearGradient
        pointerEvents="none"
        colors={[colors.panchangBackground, colors.panchangSurface]}
        start={{ x: 0, y: 0.9 }}
        end={{ x: 1, y: 0 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.top}>
        <CalendarDays size={16} color={colors.heroAccent} />
        <AppText size={13} bold color={colors.heroText}>{shortDate}</AppText>
      </View>
      <View style={[styles.main, stacked && styles.stacked]}>
        <Pressable
          onPress={openPanchang}
          accessibilityRole="button"
          accessibilityLabel={`${panchang.tithi} की तिथि का विवरण खोलें`}
          style={({ pressed }) => [styles.copy, stacked && styles.stackedCopy, pressed && styles.pressed]}
        >
          <AppText size={12} bold color={colors.heroAccent}>{panchang.paksha}</AppText>
          <AppText size={compact ? 31 : 38} serif bold color={colors.heroText} style={styles.tithi}>{panchang.tithi}</AppText>
          <View style={styles.timing}>
            <AppText size={13} bold color={colors.heroAccent}>{panchang.tithiUntil} तक</AppText>
            <AppText size={13} color={colors.heroMuted}>फिर {panchang.nextTithi}</AppText>
          </View>
          <AppText size={11} color={colors.heroMuted}>विक्रम संवत {panchang.samvat} · {panchang.city}</AppText>
        </Pressable>
        <MoonPhaseLink
          inline={stacked}
          compact={compact}
          paksha={panchang.paksha}
          tithi={panchang.tithi}
          onPress={() => router.push('/moon-gallery')}
        />
      </View>
      <View style={[styles.facts, stacked && styles.stackedFacts, { backgroundColor: colors.panchangBackground, borderColor: colors.panchangLine }]}>
        {[
          ['सूर्योदय', panchang.sunrise], ['सूर्यास्त', panchang.sunset], ['नक्षत्र', panchang.nakshatra],
        ].map(([label, value]) => (
          <View key={label} style={stacked ? styles.factRow : styles.fact}>
            <AppText size={11} color={colors.heroMuted}>{label}</AppText>
            <AppText size={13} bold color={colors.heroText}>{value}</AppText>
          </View>
        ))}
      </View>
      <View style={styles.footer}>
        <AppText size={11} color={colors.heroMuted} style={styles.rahu}>राहुकाल · {panchang.rahukaal}</AppText>
        <Pressable
          onPress={openPanchang}
          accessibilityRole="button"
          accessibilityLabel="पूरा पंचांग खोलें"
          style={({ pressed }) => [styles.link, { backgroundColor: colors.heroAccent, opacity: pressed ? 0.78 : 1 }]}
        >
          <AppText size={12} bold color={colors.heroOnAccent}>पूरा पंचांग</AppText>
          <ArrowRight size={16} color={colors.heroOnAccent} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: 20, padding: 14, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth, gap: 12 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  main: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stacked: { flexDirection: 'column', alignItems: 'stretch' },
  copy: { flex: 1, minWidth: 0, minHeight: 44, gap: 2 },
  pressed: { opacity: 0.76 },
  stackedCopy: { flex: 0 },
  tithi: { marginVertical: -2 },
  timing: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 8 },
  facts: { flexDirection: 'row', gap: 8, borderRadius: 12, borderWidth: StyleSheet.hairlineWidth, paddingHorizontal: 11, paddingVertical: 8 },
  fact: { flex: 1, minWidth: 0 },
  stackedFacts: { flexDirection: 'column', gap: 3 },
  factRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 6 },
  footer: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  rahu: { flexGrow: 1, flexShrink: 1, minWidth: 110 },
  link: { minHeight: 44, minWidth: 0, flexShrink: 1, borderRadius: 10, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', gap: 6 },
});
