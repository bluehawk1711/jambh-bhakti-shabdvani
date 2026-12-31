import { Pressable, StyleSheet, View } from 'react-native';
import { ArrowUpRight } from 'lucide-react-native';
import { AppText } from './ui';
import { MoonDisc } from './moon-disc';
import { closestMoonPhase, moonPhaseForTithi, moonPhases } from '../content/moon-phases';
import { useThemeColors } from '../theme';

export function MoonPhaseBadge({ paksha, tithi, onPress, compact = false }: { paksha: string; tithi: string; onPress: () => void; compact?: boolean }) {
  const colors = useThemeColors();
  const phase = moonPhaseForTithi(paksha, tithi);
  const label = phase === null ? 'चंद्र कलाएँ' : moonPhases[closestMoonPhase(phase)].title;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`${label}। चंद्र दीर्घा खोलें`} onPress={onPress}
      style={({ pressed }) => [styles.badge, { width: compact ? 86 : 112, borderColor: colors.panchangLine, opacity: pressed ? 0.7 : 1, transform: [{ scale: pressed ? 0.97 : 1 }] }]}>
      {phase !== null ? <MoonDisc phase={phase} size={compact ? 70 : 90} /> : null}
      <View style={styles.link}><AppText size={11} bold color={colors.heroText} style={styles.label}>{label}</AppText><ArrowUpRight size={13} color={colors.heroAccent} /></View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  badge: { flexShrink: 0, paddingHorizontal: 4, paddingVertical: 5, borderRadius: 13, borderWidth: 1, alignItems: 'center' },
  label: { textAlign: 'center', minWidth: 0 },
  link: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 2, flexWrap: 'wrap' },
});
