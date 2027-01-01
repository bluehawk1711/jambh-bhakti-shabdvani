import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import Svg, { Circle } from 'react-native-svg';
import Animated, { ReduceMotion, useAnimatedProps, useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { Dialog } from 'panelui-native/components/dialog';
import { Button } from 'panelui-native/components/button';
import { Switch } from 'panelui-native/components/switch';
import { useRouter } from 'expo-router';
import { BadgeCheck, Bell, Languages, Minus, Plus, Vibrate } from 'lucide-react-native';
import { AnimatedSegmentedControl, AppHeader, AppText, Card, IconButton, Screen } from '../../src/components/ui';
import { useAppStore } from '../../src/store';
import { useThemeColors } from '../../src/theme';
import { showActionToast } from '../../src/feedback';
import { AdBanner } from '../../src/components/ad-banner';

const hindiDigits = new Intl.NumberFormat('hi-IN-u-nu-deva', { useGrouping: false });
const ringSize = 224;
const ringRadius = 98;
const ringCircumference = 2 * Math.PI * ringRadius;
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default function JapScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const count = useAppStore((state) => state.japCount);
  const malas = useAppStore((state) => state.malaCount);
  const goal = useAppStore((state) => state.japGoal);
  const haptics = useAppStore((state) => state.haptics);
  const addJap = useAppStore((state) => state.addJap);
  const subtractJap = useAppStore((state) => state.subtractJap);
  const resetJap = useAppStore((state) => state.resetJap);
  const setGoal = useAppStore((state) => state.setJapGoal);
  const setHaptics = useAppStore((state) => state.setHaptics);
  const [feedback, setFeedback] = useState('');
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const progress = count / 108;
  const goalProgress = Math.min(100, Math.round((malas / goal) * 100));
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
    if (haptics) void Haptics.selectionAsync();
    const completed = addJap();
    if (completed) {
      setFeedback(malas + 1 >= goal ? 'आज का लक्ष्य पूरा हुआ। शांति से आगे बढ़ें।' : 'एक माला पूरी हुई। शांति से आगे बढ़ें।');
      setTimeout(() => setFeedback(''), 3200);
      showActionToast('एक माला पूरी हुई', `${hindiDigits.format(malas + 1)} / ${hindiDigits.format(goal)} माला`, 'success');
    } else {
      showActionToast('जप गिना गया', `${hindiDigits.format(count + 1)} / १०८`, 'info');
    }
  };

  const decrement = () => {
    subtractJap();
    if (count === 0) showActionToast('गिनती शून्य है', 'इससे कम नहीं किया जा सकता।', 'info');
    else showActionToast('एक जप हटाया', `${hindiDigits.format(count - 1)} / १०८`, 'info');
  };

  const resetCount = () => {
    resetJap();
    setResetDialogOpen(false);
    showActionToast('आज की माला की गिनती रीसेट हुई', 'पूरी हुई मालाएँ बरकरार हैं।');
  };

  const toggleHaptics = () => {
    const next = !haptics;
    setHaptics(next);
    if (next) void Haptics.selectionAsync();
    showActionToast(next ? 'स्पर्श कंपन चालू' : 'स्पर्श कंपन बंद', 'जप पर कंपन की पसंद सहेजी गई।', 'info');
  };

  return (
    <Screen
      contentStyle={styles.content}
      masthead={
        <AppHeader
          title="विष्णु विष्णु जप"
          subtitle="१०८ मनकों की पावन माला"
          back={false}
          variant="masthead"
          right={
            <View style={styles.headerActions}>
              <IconButton icon={Bell} label="सूचना इतिहास" tone="masthead" onPress={() => router.push('/notifications')} />
              <IconButton icon={Languages} label="भाषा और पढ़ने की पसंद" tone="mastheadAction" onPress={() => router.push('/settings')} />
            </View>
          }
          feature={
            <View style={styles.headerStat}>
              <AppText size={11} color={colors.heroText} style={styles.right}>आज पूर्ण</AppText>
              <AppText size={16} serif bold color={colors.heroText} style={styles.right}>{hindiDigits.format(malas)} / {hindiDigits.format(goal)} माला</AppText>
            </View>
          }
          toolbar={
            <View style={styles.goalToolbar}>
              <AnimatedSegmentedControl
                label="दैनिक माला लक्ष्य"
                tone="masthead"
                value={String(goal)}
                onChange={(value) => setGoal(Number(value) as 1 | 5 | 11)}
                options={[1, 5, 11].map((value) => ({ value: String(value), label: `${hindiDigits.format(value)} माला` }))}
              />
              <View style={[styles.goalTrack, { backgroundColor: colors.heroSurface }]} accessibilityRole="progressbar" accessibilityLabel="दैनिक माला प्रगति">
                <View style={[styles.goalFill, { width: `${goalProgress}%`, backgroundColor: colors.heroAccent }]} />
              </View>
            </View>
          }
        />
      }
    >
      {feedback ? (
        <View style={[styles.banner, { backgroundColor: colors.sage }]}>
          <BadgeCheck size={20} color={colors.forestOnAccent} />
          <AppText size={13} bold color={colors.forestOnAccent} style={styles.bannerText}>{feedback}</AppText>
        </View>
      ) : null}

      <Card style={styles.ringCard}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`जप गिनती बढ़ाएँ, अभी ${hindiDigits.format(count)} में से १०८`}
          onPress={increment}
          style={({ pressed }) => [styles.ringPress, { backgroundColor: colors.accentTint, borderColor: colors.divider, opacity: pressed ? 0.86 : 1 }]}
        >
          <Svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`}>
            <Circle cx={ringSize / 2} cy={ringSize / 2} r={ringRadius} fill="none" stroke={colors.divider} strokeWidth={12} />
            <AnimatedCircle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={ringRadius}
              fill="none"
              stroke={colors.primary}
              strokeWidth={12}
              strokeLinecap="round"
              strokeDasharray={`${ringCircumference} ${ringCircumference}`}
              strokeDashoffset={ringCircumference}
              animatedProps={ringProps}
              rotation="-90"
              origin={`${ringSize / 2}, ${ringSize / 2}`}
            />
          </Svg>
          <Animated.View style={[styles.ringCenter, countAnimation]}>
            <AppText size={12} bold color={colors.primary} style={styles.center}>विष्णु विष्णु</AppText>
            <AppText size={44} serif color={colors.ink} style={styles.center}>{hindiDigits.format(count)}</AppText>
            <AppText size={12} color={colors.muted} style={styles.center}>/ १०८ मनके</AppText>
          </Animated.View>
        </Pressable>
        <AppText size={12} color={colors.muted} style={styles.center}>माला छूकर या नीचे के बटन से एक जप गिनें</AppText>
        <View style={styles.controls}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="एक जप कम करें"
            onPress={decrement}
            style={({ pressed }) => [styles.sideButton, { backgroundColor: colors.tint, borderColor: colors.divider, opacity: pressed ? 0.75 : 1 }]}
          >
            <Minus size={17} color={colors.ink} />
            <AppText size={14} bold>१</AppText>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="एक जप जोड़ें"
            onPress={increment}
            style={({ pressed }) => [styles.mainButton, { backgroundColor: colors.primary, opacity: pressed ? 0.82 : 1 }]}
          >
            <Plus size={19} color={colors.onPrimary} />
            <AppText size={15} bold color={colors.onPrimary}>जप (+१)</AppText>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="वर्तमान माला रीसेट करें"
            onPress={() => setResetDialogOpen(true)}
            style={({ pressed }) => [styles.sideButton, { backgroundColor: colors.tint, borderColor: colors.divider, opacity: pressed ? 0.75 : 1 }]}
          >
            <AppText size={14} bold color={colors.ink}>रीसेट</AppText>
          </Pressable>
        </View>
      </Card>

      <Card style={[styles.summaryCard, { backgroundColor: colors.accentTint }]}>
        <Pressable
          accessibilityRole="switch"
          accessibilityLabel="स्पर्श कंपन चालू या बंद करें"
          accessibilityState={{ checked: haptics }}
          onPress={toggleHaptics}
          style={styles.hapticsRow}
        >
          <View style={[styles.hapticsIcon, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
            <Vibrate size={19} color={colors.primary} />
          </View>
          <View style={styles.hapticsCopy}>
            <AppText size={14} bold>स्पर्श कंपन</AppText>
            <AppText size={12} color={colors.muted}>प्रत्येक जप पर हल्का कंपन</AppText>
          </View>
          <Switch value={haptics} size="sm" interactive={false} accessibilityLabel="स्पर्श कंपन" />
        </Pressable>
        <View style={[styles.summaryRow, { borderTopColor: colors.divider }]}>
          <AppText size={13} color={colors.muted} style={styles.summaryLabel}>आज की पूर्ण माला</AppText>
          <AppText size={15} bold color={colors.primary}>{hindiDigits.format(malas)} माला</AppText>
        </View>
      </Card>

      <AdBanner placement="jap" />
      <AppText size={11} color={colors.muted} style={styles.center}>गिनती इस डिवाइस पर सहेजी जाती है। ध्वनि बंद है।</AppText>

      <Dialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
        <Dialog.Content className="bg-popover border-border" contentClassName="gap-3" closeLabel="रीसेट पुष्टि बंद करें">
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
  content: { paddingTop: 16, gap: 16 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerStat: { alignItems: 'flex-end', flexShrink: 0 },
  right: { textAlign: 'right' },
  center: { textAlign: 'center' },
  goalToolbar: { gap: 10 },
  goalTrack: { height: 8, borderRadius: 6, overflow: 'hidden' },
  goalFill: { height: '100%', borderRadius: 6 },
  banner: { minHeight: 48, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 8 },
  bannerText: { flex: 1, minWidth: 0 },
  ringCard: { alignItems: 'center', gap: 12, padding: 18, borderRadius: 22 },
  ringPress: { width: ringSize, height: ringSize, borderRadius: ringSize / 2, borderWidth: 1, alignItems: 'center', justifyContent: 'center', maxWidth: '100%' },
  ringCenter: { position: 'absolute', alignItems: 'center', justifyContent: 'center', gap: 1 },
  controls: { width: '100%', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  sideButton: { minHeight: 48, borderRadius: 24, borderWidth: 1, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, flexShrink: 0 },
  mainButton: { flexGrow: 1, minWidth: 124, minHeight: 48, borderRadius: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingHorizontal: 14 },
  summaryCard: { gap: 12, borderRadius: 20, padding: 15 },
  hapticsRow: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 48 },
  hapticsIcon: { width: 40, height: 40, borderRadius: 20, borderWidth: 1, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  hapticsCopy: { flex: 1, minWidth: 0, gap: 1 },
  summaryRow: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  summaryLabel: { flex: 1, minWidth: 0 },
});
