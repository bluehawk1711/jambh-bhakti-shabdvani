import { Pressable, StyleSheet, View } from 'react-native';
import { ArrowUpRight } from 'lucide-react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { AppText } from './ui';
import { MoonDisc } from './moon-disc';
import { closestMoonPhase, moonPhaseForTithi, moonPhases } from '../content/moon-phases';
import { useThemeColors } from '../theme';

export function MoonPhaseLink({ paksha, tithi, onPress, compact = false, inline = false }: {
  paksha: string;
  tithi: string;
  onPress: () => void;
  compact?: boolean;
  inline?: boolean;
}) {
  const colors = useThemeColors();
  const reducedMotion = useReducedMotion();
  const phase = moonPhaseForTithi(paksha, tithi);
  const label = phase === null ? undefined : moonPhases[closestMoonPhase(phase)].title;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label ? `${label}। चंद्र कला संग्रह खोलें` : 'चंद्र कला संग्रह खोलें'}
      onPress={onPress}
      style={({ pressed }) => [
        styles.target,
        inline ? styles.inline : { width: compact ? 106 : 128 },
        { opacity: pressed ? 0.72 : 1 },
        pressed && !reducedMotion && { transform: [{ scale: 0.97 }] },
      ]}
    >
      {phase !== null ? <MoonDisc phase={phase} size={compact || inline ? 88 : 106} animate={false} /> : null}
      <View style={[styles.copy, inline && styles.inlineCopy]}>
        {label ? <AppText size={12} bold color={colors.heroText} style={!inline && styles.center}>{label}</AppText> : null}
        <View style={[styles.action, !inline && styles.centerAction]}>
          <AppText size={11} color={colors.heroAccent} style={!inline && styles.center}>कलाएँ देखें</AppText>
          <ArrowUpRight size={13} color={colors.heroAccent} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  target: { minHeight: 44, flexShrink: 0, alignItems: 'center', justifyContent: 'center' },
  inline: { flexDirection: 'row', justifyContent: 'flex-start', gap: 8 },
  copy: { minWidth: 0, maxWidth: '100%' },
  inlineCopy: { flex: 1 },
  center: { textAlign: 'center' },
  action: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 3 },
  centerAction: { justifyContent: 'center' },
});
