import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ArrowUpRight, ChevronDown } from 'lucide-react-native';
import Animated, { FadeIn, FadeOut, LinearTransition, ReduceMotion, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useThemeColors } from '../theme';
import { AppText, BookmarkAction } from './ui';

const digits = new Intl.NumberFormat('hi-IN-u-nu-deva');
const transition = LinearTransition.duration(220).reduceMotion(ReduceMotion.System);

export function NiyamCard({ rule, category, expanded, onToggle, onOpen }: {
  rule: { id: string; number: number; title: string };
  category?: string;
  expanded: boolean;
  onToggle: () => void;
  onOpen: () => void;
}) {
  const colors = useThemeColors();
  const progress = useSharedValue(expanded ? 1 : 0);
  useEffect(() => {
    progress.value = withTiming(expanded ? 1 : 0, { duration: 220, reduceMotion: ReduceMotion.System });
  }, [expanded, progress]);
  const chevronStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${progress.value * -180}deg` }] }));
  const mint = rule.number % 3 === 0;
  const titleColor = expanded ? colors.heroText : colors.ink;

  return (
    <Animated.View layout={transition} style={[styles.card, { borderColor: colors.divider, backgroundColor: colors.surface }]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`नियम ${digits.format(rule.number)}, ${rule.title}`}
        accessibilityHint={expanded ? 'विवरण बंद करें' : 'विवरण खोलें'}
        accessibilityState={{ expanded }}
        aria-expanded={expanded}
        onPress={onToggle}
        style={({ pressed }) => [styles.summary, {
          backgroundColor: expanded ? colors.heroBackground : mint ? colors.sageTint : colors.surface,
          opacity: pressed ? 0.8 : 1,
        }]}
      >
        <View style={[styles.number, { backgroundColor: expanded ? colors.heroAccent : mint ? colors.surface : colors.tint, borderColor: expanded ? colors.heroAccent : colors.divider }]}>
          <AppText size={15} bold color={expanded ? colors.heroOnAccent : colors.primary}>{digits.format(rule.number)}</AppText>
        </View>
        <View style={styles.copy}>
          <AppText size={17} bold color={titleColor}>{rule.title}</AppText>
          {category ? <AppText size={12} color={expanded ? colors.heroMuted : colors.muted}>{category}</AppText> : null}
        </View>
        <View style={[styles.chevron, { backgroundColor: expanded ? colors.heroAccent : 'transparent', borderColor: expanded ? colors.heroAccent : colors.divider }]}>
          <Animated.View style={chevronStyle}><ChevronDown size={19} color={expanded ? colors.heroOnAccent : colors.muted} /></Animated.View>
        </View>
      </Pressable>
      {expanded ? <Animated.View entering={FadeIn.duration(180).reduceMotion(ReduceMotion.System)} exiting={FadeOut.duration(100).reduceMotion(ReduceMotion.System)} style={styles.detail}>
        <AppText size={13} color={colors.muted} selectable>इस नियम की प्रमाणित विस्तृत व्याख्या अभी उपलब्ध नहीं है।</AppText>
        <View style={[styles.actions, { borderTopColor: colors.divider }]}>
          <Pressable accessibilityRole="button" accessibilityLabel={`नियम ${digits.format(rule.number)} का पठन दृश्य खोलें`} onPress={onOpen} style={({ pressed }) => [styles.readerLink, { opacity: pressed ? 0.65 : 1 }]}>
            <AppText size={13} bold color={colors.primary}>पठन दृश्य खोलें</AppText>
            <ArrowUpRight size={18} color={colors.primary} />
          </Pressable>
          <BookmarkAction id={rule.id} title={`नियम ${digits.format(rule.number)}`} />
        </View>
      </Animated.View> : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderRadius: 19, overflow: 'hidden' },
  summary: { minHeight: 114, paddingHorizontal: 14, paddingVertical: 18, flexDirection: 'row', alignItems: 'center', gap: 12 },
  number: { minWidth: 40, minHeight: 40, borderRadius: 24, paddingHorizontal: 8, paddingVertical: 2, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  copy: { flex: 1, minWidth: 0, gap: 4 },
  chevron: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  detail: { paddingTop: 16, paddingHorizontal: 16, paddingBottom: 8, gap: 12 },
  actions: { borderTopWidth: StyleSheet.hairlineWidth, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingTop: 5 },
  readerLink: { minHeight: 44, flexShrink: 1, flexDirection: 'row', gap: 6, alignItems: 'center', paddingVertical: 5 },
});
