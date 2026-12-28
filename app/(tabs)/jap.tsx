import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import Svg, { Circle } from 'react-native-svg';
import Animated, { ReduceMotion, useAnimatedProps, useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { Dialog } from 'panelui-native/components/dialog';
import { Button } from 'panelui-native/components/button';
import { AnimatedSegmentedControl, AppText, Card, Screen } from '../../src/components/ui';
import { useAppStore } from '../../src/store';
import { useThemeColors } from '../../src/theme';
import { showActionToast } from '../../src/feedback';

const ringSize = 236;
const ringRadius = 103;
const ringCircumference = 2 * Math.PI * ringRadius;
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default function JapScreen() {
  const colors = useThemeColors();
  const count = useAppStore((state) => state.japCount);
  const malas = useAppStore((state) => state.malaCount);
  const goal = useAppStore((state) => state.japGoal);
  const addJap = useAppStore((state) => state.addJap);
  const subtractJap = useAppStore((state) => state.subtractJap);
  const resetJap = useAppStore((state) => state.resetJap);
  const setGoal = useAppStore((state) => state.setJapGoal);
  const [feedback, setFeedback] = useState('');
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const progress = count / 108;
  const previousCount = useRef(count);
  const animatedProgress = useSharedValue(progress);
  const countScale = useSharedValue(1);
  const ringProps = useAnimatedProps(() => ({
    strokeDashoffset: ringCircumference * (1 - animatedProgress.value),
  }));
  const countAnimation = useAnimatedStyle(() => ({ transform: [{ scale: countScale.value }] }));

  useEffect(() => {
    animatedProgress.value = withSpring(Math.min(1, Math.max(0, progress)), {
      damping: 22,
      stiffness: 190,
      mass: 0.7,
      reduceMotion: ReduceMotion.System,
    });
    if (previousCount.current !== count) {
      countScale.value = withSequence(
        ReduceMotion.System,
        withTiming(1.075, { duration: 85, reduceMotion: ReduceMotion.System }),
        withSpring(1, { damping: 17, stiffness: 260, reduceMotion: ReduceMotion.System }),
      );
      previousCount.current = count;
    }
  }, [animatedProgress, count, countScale, progress]);

  const increment = () => {
    void Haptics.selectionAsync();
    const completed = addJap();
    if (completed) {
      setFeedback(malas + 1 >= goal ? 'आज का लक्ष्य पूरा हुआ। शांति से आगे बढ़ें।' : 'एक माला पूरी हुई। शांति से आगे बढ़ें।');
      setTimeout(() => setFeedback(''), 1800);
      showActionToast('एक माला पूरी हुई', `${malas + 1} / ${goal} माला`, 'success');
    } else {
      showActionToast('जप गिना गया', `${count + 1} / 108`, 'info');
    }
  };

  const decrement = () => {
    subtractJap();
    if (count === 0) showActionToast('गिनती शून्य है', 'इससे कम नहीं किया जा सकता।', 'info');
    else showActionToast('एक जप हटाया', `${count - 1} / 108`, 'info');
  };

  const resetCount = () => {
    resetJap();
    setResetDialogOpen(false);
    showActionToast('आज की माला की गिनती रीसेट हुई', 'पूरी हुई मालाएँ बरकरार हैं।');
  };

  return (
    <Screen scroll={false} contentStyle={styles.content}>
      <View style={[styles.practiceSurface, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
        <View style={styles.header}>
          <AppText size={20} bold>विष्णु जप</AppText>
          <View style={[styles.quietTag, { backgroundColor: colors.tint, borderColor: colors.divider }]}><AppText size={11} bold color={colors.primary}>हल्का स्पर्श · शांत मोड</AppText></View>
        </View>
        <View style={styles.practice}>
          <AppText size={26} serif bold color={colors.primary}>विष्णु विष्णु</AppText>
          <Pressable accessibilityRole="button" accessibilityLabel={`जप गिनती बढ़ाएँ, अभी ${count} में से 108`} onPress={increment} style={styles.ringPress}>
            <Svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`}>
              <Circle cx={ringSize / 2} cy={ringSize / 2} r={ringRadius} fill="none" stroke={colors.sage} strokeWidth={10} strokeDasharray={`${4} ${9}`} />
              <AnimatedCircle
                cx={ringSize / 2}
                cy={ringSize / 2}
                r={ringRadius}
                fill="none"
                stroke={colors.gold}
                strokeWidth={10}
                strokeLinecap="round"
                strokeDasharray={`${ringCircumference} ${ringCircumference}`}
                strokeDashoffset={ringCircumference}
                animatedProps={ringProps}
                rotation="-90"
                origin={`${ringSize / 2}, ${ringSize / 2}`}
              />
            </Svg>
            <Animated.View style={[styles.countText, countAnimation]}>
              <AppText size={46} serif>{count}</AppText>
              <AppText size={17} bold color={colors.muted}>/ 108</AppText>
            </Animated.View>
          </Pressable>
          <AppText size={13} color={colors.muted}>{feedback || 'गोले को कहीं भी छुएँ'}</AppText>
          <View style={styles.controls}>
            <Pressable accessibilityRole="button" onPress={decrement} style={[styles.outlineButton, { backgroundColor: colors.tint, borderColor: colors.divider }]}><AppText size={13} color={colors.primary}>एक घटाएँ</AppText></Pressable>
            <Pressable accessibilityRole="button" onPress={() => setResetDialogOpen(true)} style={[styles.outlineButton, { backgroundColor: colors.tint, borderColor: colors.divider }]}><AppText size={13} color={colors.primary}>फिर से शुरू</AppText></Pressable>
          </View>
        </View>

        <Card tone="tint" style={styles.goalCard}>
          <View style={styles.goalTop}><AppText size={16} bold>आज की माला</AppText><AppText size={19} serif bold>{malas} / {goal}</AppText></View>
          <View style={[styles.progressTrack, { backgroundColor: colors.tint }]}><View style={[styles.progressFill, { width: `${Math.min(100, (malas / goal) * 100)}%`, backgroundColor: colors.accent }]} /></View>
          <View style={styles.goalBottom}>
            <AppText size={12} color={colors.muted}>रोज़ का लक्ष्य</AppText>
            <View style={styles.goalControl}>
              <AnimatedSegmentedControl
                label="दैनिक माला लक्ष्य"
                value={String(goal)}
                onChange={(value) => setGoal(Number(value) as 1 | 5 | 11)}
                options={[1, 5, 11].map((value) => ({ value: String(value), label: String(value) }))}
              />
            </View>
          </View>
        </Card>
        <AppText size={10} color={colors.muted} style={{ textAlign: 'center' }}>गिनती इस डिवाइस पर सहेजी जाती है। ध्वनि बंद है।</AppText>
      </View>

      <Dialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
        <Dialog.Content className="bg-popover border-border" contentClassName="gap-3">
          <Dialog.Title>गिनती फिर से शुरू करें?</Dialog.Title>
          <Dialog.Description>आज की माला की गिनती शून्य हो जाएगी।</Dialog.Description>
          <Dialog.Footer className="gap-2">
            <Dialog.Close><Button variant="outline">रहने दें</Button></Dialog.Close>
            <Dialog.Close><Button variant="destructive" onPress={resetCount}>रीसेट करें</Button></Dialog.Close>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 10, paddingTop: 4, paddingBottom: 10, gap: 0, flex: 1 },
  practiceSurface: { flex: 1, borderWidth: 1, borderRadius: 22, padding: 14, justifyContent: 'space-between', gap: 8 },
  header: { minHeight: 39, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  quietTag: { borderWidth: 1, borderRadius: 16, paddingVertical: 5, paddingHorizontal: 9 },
  practice: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10 },
  ringPress: { width: ringSize, height: ringSize, alignItems: 'center', justifyContent: 'center' },
  countText: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  controls: { flexDirection: 'row', gap: 10, marginTop: 1 },
  outlineButton: { minHeight: 42, minWidth: 93, borderWidth: 1, borderRadius: 22, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 13 },
  goalCard: { borderRadius: 16, padding: 13, gap: 10 },
  goalTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  progressTrack: { height: 9, borderRadius: 10, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 10 },
  goalBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  goalControl: { width: 150 },
});
