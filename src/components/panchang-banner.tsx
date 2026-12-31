import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight } from 'lucide-react-native';
import { AppText } from './ui';
import { MoonPhaseBadge } from './moon-phase-badge';
import { panchangSnapshot as panchang } from '../content/data';
import { useThemeColors } from '../theme';
import { useAppStore } from '../store';

export function PanchangBanner() {
  const colors = useThemeColors();
  const router = useRouter();
  const fontSize = useAppStore((state) => state.fontSize);
  const { width, fontScale } = useWindowDimensions();
  const compact = width < 370;
  const stacked = width / (fontScale * (fontSize === 'large' ? 1.16 : 1)) < 245;
  const shortDate = panchang.dateLabel.replace(/^[^,]+,\s*/, '');
  const openPanchang = () => router.push('/panchang');

  return (
    <View style={[styles.hero, { backgroundColor: colors.panchangBackground }]}>
      <View pointerEvents="none" accessible={false} style={[styles.orbit, { borderColor: colors.panchangLine }]} />
      <View style={styles.top}>
        <AppText size={12} bold color={colors.heroAccent} style={styles.eyebrow}>{panchang.paksha}</AppText>
        <AppText size={12} color={colors.heroMuted}>{shortDate}</AppText>
      </View>
      <View style={[styles.main, stacked && styles.stacked]}>
        <Pressable onPress={openPanchang} accessibilityRole="button" accessibilityLabel={`${panchang.tithi}। पूरा पंचांग खोलें`} style={styles.copy}>
          <AppText size={compact ? 30 : 36} serif bold color={colors.heroText}>{panchang.tithi}</AppText>
          <AppText size={13} bold color={colors.heroAccent}>{panchang.tithiUntil} तक, फिर {panchang.nextTithi}</AppText>
          <AppText size={11} color={colors.heroMuted}>विक्रम संवत {panchang.samvat} · {panchang.city}</AppText>
        </Pressable>
        <View style={stacked && styles.stackedMoon}><MoonPhaseBadge compact={compact} paksha={panchang.paksha} tithi={panchang.tithi} onPress={() => router.push('/moon-gallery')} /></View>
      </View>
      <View style={[styles.factsPanel, { backgroundColor: colors.panchangSurface }]}>
        <View style={styles.facts}>
          {[
            ['सूर्योदय', panchang.sunrise], ['सूर्यास्त', panchang.sunset], ['नक्षत्र', panchang.nakshatra],
          ].map(([label, value]) => <View key={label} style={styles.fact}><AppText size={12} color={colors.heroMuted}>{label}</AppText><AppText size={14} bold color={colors.heroText}>{value}</AppText></View>)}
        </View>
        <Pressable onPress={openPanchang} accessibilityRole="button" accessibilityLabel="पूरा पंचांग खोलें" style={({ pressed }) => [styles.footer, { borderColor: colors.panchangLine, opacity: pressed ? 0.65 : 1 }]}>
          <AppText size={11} color={colors.heroMuted} style={styles.rahu}>राहुकाल: {panchang.rahukaal}</AppText>
          <View style={styles.link}><AppText size={13} bold color={colors.heroAccent}>पूरा पंचांग</AppText><ArrowRight size={18} color={colors.heroAccent} /></View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: 18, padding: 14, overflow: 'hidden', gap: 12 },
  orbit: { position: 'absolute', width: 260, height: 260, borderRadius: 130, right: -60, top: -55, borderWidth: 1, opacity: 0.55 },
  top: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', columnGap: 10 },
  eyebrow: { minWidth: 0 },
  main: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stacked: { flexDirection: 'column', alignItems: 'stretch' },
  stackedMoon: { alignSelf: 'center' },
  copy: { flex: 1, minWidth: 0, gap: 2 },
  factsPanel: { borderRadius: 12, paddingHorizontal: 10, paddingTop: 7 },
  facts: { flexDirection: 'row', gap: 8, paddingBottom: 6 },
  fact: { flex: 1, minWidth: 0 },
  footer: { borderTopWidth: StyleSheet.hairlineWidth, minHeight: 48, paddingVertical: 6, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  rahu: { flexGrow: 1, flexShrink: 1, minWidth: 90 },
  link: { flexDirection: 'row', alignItems: 'center', gap: 5 },
});
