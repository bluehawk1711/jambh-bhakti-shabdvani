import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight, Sparkles } from 'lucide-react-native';
import { AppText } from './ui';
import { MoonPhaseBadge } from './moon-phase-badge';
import { panchangSnapshot as panchang } from '../content/data';
import { useThemeColors } from '../theme';
import { useAppStore } from '../store';

export function PanchangBanner() {
  const colors = useThemeColors();
  const router = useRouter();
  const city = useAppStore((state) => state.city);
  const fontSize = useAppStore((state) => state.fontSize);
  const { width, fontScale } = useWindowDimensions();
  const stacked = width / (fontScale * (fontSize === 'large' ? 1.16 : 1)) < 310;
  const shortDate = panchang.dateLabel.replace(/^[^,]+,\s*/, '');
  const openPanchang = () => router.push('/panchang');

  return (
    <View style={[styles.hero, { backgroundColor: colors.heroBackground }]}>
      <View pointerEvents="none" accessible={false} style={[styles.orbit, { borderColor: colors.heroLine }]} />
      <View pointerEvents="none" accessible={false} style={[styles.orbit, styles.outerOrbit, { borderColor: colors.heroLine }]} />
      <View style={styles.top}>
        <View style={styles.eyebrow}><Sparkles size={17} color={colors.heroAccent} /><AppText size={12} bold color={colors.heroAccent} style={styles.flexText}>{panchang.paksha}</AppText></View>
        <Pressable onPress={openPanchang} accessibilityRole="button" accessibilityLabel={`${panchang.dateLabel} का पंचांग खोलें`} style={({ pressed }) => [styles.date, { opacity: pressed ? 0.7 : 1 }]}>
          <AppText size={12} bold color={colors.heroMuted} style={styles.dateText}>{shortDate}</AppText>
        </Pressable>
      </View>
      <View style={[styles.main, stacked && styles.stacked]}>
        <Pressable onPress={openPanchang} accessibilityRole="button" accessibilityLabel={`${panchang.tithi}। पूरा पंचांग खोलें`} style={styles.copy}>
          <AppText size={38} serif bold color={colors.heroText}>{panchang.tithi}</AppText>
          <AppText size={14} bold color={colors.heroAccent}>{panchang.tithiUntil} तक, फिर {panchang.nextTithi}</AppText>
          <View style={styles.dateCopy}>
            <AppText size={12} color={colors.heroText}>{panchang.dateLabel}</AppText>
            <AppText size={12} color={colors.heroMuted}>विक्रम संवत {panchang.samvat} · {city}</AppText>
          </View>
        </Pressable>
        <View style={stacked && styles.stackedMoon}><MoonPhaseBadge paksha={panchang.paksha} tithi={panchang.tithi} onPress={() => router.push('/moon-gallery')} /></View>
      </View>
      <View style={[styles.factsPanel, { backgroundColor: colors.heroSurface }]}>
        <View style={styles.facts}>
          {[
            ['सूर्योदय', panchang.sunrise], ['सूर्यास्त', panchang.sunset], ['नक्षत्र', panchang.nakshatra],
          ].map(([label, value]) => <View key={label} style={styles.fact}><AppText size={12} color={colors.heroMuted}>{label}</AppText><AppText size={14} bold color={colors.heroText}>{value}</AppText></View>)}
        </View>
        <Pressable onPress={openPanchang} accessibilityRole="button" accessibilityLabel="पूरा पंचांग खोलें" style={({ pressed }) => [styles.footer, { borderColor: colors.heroLine, opacity: pressed ? 0.65 : 1 }]}>
          <AppText size={11} color={colors.heroMuted} style={styles.rahu}>राहुकाल: {panchang.rahukaal}</AppText>
          <View style={styles.link}><AppText size={13} bold color={colors.heroAccent}>पूरा पंचांग</AppText><ArrowRight size={18} color={colors.heroAccent} /></View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { borderRadius: 24, padding: 18, overflow: 'hidden', gap: 19 },
  orbit: { position: 'absolute', width: 260, height: 260, borderRadius: 130, right: -60, top: -55, borderWidth: 1, opacity: 0.55 },
  outerOrbit: { width: 330, height: 330, borderRadius: 165, right: -95, top: -90, borderStyle: 'dashed', opacity: 0.35 },
  top: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  eyebrow: { flexDirection: 'row', flex: 1, minWidth: 0, alignItems: 'center', gap: 6 },
  flexText: { minWidth: 0, flexShrink: 1 },
  date: { minHeight: 44, maxWidth: '45%', justifyContent: 'flex-start', paddingHorizontal: 2, paddingVertical: 3 },
  dateText: { textAlign: 'right' },
  main: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stacked: { flexDirection: 'column', alignItems: 'stretch' },
  stackedMoon: { alignSelf: 'center' },
  copy: { flex: 1, minWidth: 0, gap: 2 },
  dateCopy: { marginTop: 10, gap: 1 },
  factsPanel: { borderRadius: 18, paddingHorizontal: 14, paddingTop: 15, paddingBottom: 2 },
  facts: { flexDirection: 'row', gap: 10, paddingBottom: 11 },
  fact: { flex: 1, minWidth: 0 },
  footer: { borderTopWidth: StyleSheet.hairlineWidth, minHeight: 48, paddingVertical: 6, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  rahu: { flexGrow: 1, flexShrink: 1, minWidth: 90 },
  link: { flexDirection: 'row', alignItems: 'center', gap: 5 },
});
