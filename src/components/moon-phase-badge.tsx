import { Pressable, StyleSheet, View } from 'react-native';
import { ArrowUpRight } from 'lucide-react-native';
import { AppText } from './ui';
import { MoonDisc } from './moon-disc';
import { closestMoonPhase, moonPhaseForTithi, moonPhases } from '../content/moon-phases';
import { useThemeColors } from '../theme';

export function MoonPhaseBadge({ paksha, tithi, onPress }: { paksha: string; tithi: string; onPress: () => void }) {
  const colors = useThemeColors();
  const phase = moonPhaseForTithi(paksha, tithi);
  const label = phase === null ? 'चंद्र कलाएँ' : moonPhases[closestMoonPhase(phase)].title;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${label}। चंद्र दीर्घा खोलें`} onPress={onPress}
      style={({ pressed }) => [styles.badge, { backgroundColor: colors.heroSurface, borderColor: colors.heroLine, opacity: pressed ? 0.8 : 1, transform: [{ scale: pressed ? 0.97 : 1 }] }]}>
      {phase !== null ? <MoonDisc phase={phase} size={104} /> : null}
      <AppText size={12} bold color={colors.heroText} style={styles.label}>{label}</AppText>
      <View style={styles.link}><AppText size={11} color={colors.heroAccent}>कलाएँ देखें</AppText><ArrowUpRight size={13} color={colors.heroAccent} /></View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  badge: { width: 112, flexShrink: 0, paddingHorizontal: 4, paddingVertical: 10, borderRadius: 22, borderWidth: 1, alignItems: 'center' },
  label: { textAlign: 'center', alignSelf: 'stretch' },
  link: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 3, flexWrap: 'wrap' },
});