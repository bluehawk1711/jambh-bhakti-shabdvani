import { useCallback, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useCanGoBack, useRouter } from 'expo-router';
import { ArrowLeft, ArrowRight, Check, Moon, Smartphone, Sun } from 'lucide-react-native';
import { BlurView } from 'expo-blur';
import Animated, { interpolate, runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { ActionButton, AppText, Card, Screen } from '../src/components/ui';
import { OnboardingHeader } from '../src/components/onboarding-header';
import { showActionToast } from '../src/feedback';
import { useAppStore, type Appearance, type FontSize } from '../src/store';
import { deepLinkTargetHref } from '../src/links/deep-links';
import { takePendingDeepLink } from '../src/links/pending-deep-link';
import { useThemeColors } from '../src/theme';
import { useReducedMotion } from 'react-native-reanimated';

const languageChoices = [
  { code: 'hi', title: 'हिन्दी', native: 'अ', detail: 'सरल एवं स्पष्ट हिंदी में सम्पूर्ण वाणी', available: true },
  { code: 'mwr', title: 'राजस्थानी / मारवाड़ी', native: 'म', detail: 'पारंपरिक मारवाड़ी भावार्थ और मूल वाणी', available: false },
  { code: 'en', title: 'English', native: 'En', detail: 'Clean English interface & philosophy', available: true },
] as const;

const appearanceChoices: Array<{ value: Appearance; label: string; detail: string; icon: typeof Sun }> = [
  { value: 'system', label: 'फ़ोन की पसंद', detail: 'डिवाइस थीम के साथ बदलेगा', icon: Smartphone },
  { value: 'light', label: 'हल्का रूप', detail: 'दिन में पढ़ने के लिए', icon: Sun },
  { value: 'dark', label: 'गहरा रूप', detail: 'कम रोशनी में पढ़ने के लिए', icon: Moon },
];

const fontChoices: Array<{ value: FontSize; label: string; sample: string }> = [
  { value: 'small', label: 'छोटा', sample: 'अ' },
  { value: 'medium', label: 'सामान्य', sample: 'अ' },
  { value: 'large', label: 'बड़ा', sample: 'अ' },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const canGoBack = useCanGoBack();
  const colors = useThemeColors();
  const reducedMotion = useReducedMotion();
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);
  const appearance = useAppStore((state) => state.appearance);
  const setAppearance = useAppStore((state) => state.setAppearance);
  const fontSize = useAppStore((state) => state.fontSize);
  const setFontSize = useAppStore((state) => state.setFontSize);
  const setOnboardingComplete = useAppStore((state) => state.setOnboardingComplete);
  const [step, setStep] = useState<1 | 2>(1);
  const [transitioning, setTransitioning] = useState(false);
  const transitionProgress = useSharedValue(0);
  const direction = useSharedValue(1);
  const slideStyle = useAnimatedStyle(() => ({ transform: [{ translateX: direction.value * -18 * transitionProgress.value }] }));
  const pendingAction = useRef<(() => void) | null>(null);
  const overlayStyle = useAnimatedStyle(() => ({ opacity: interpolate(transitionProgress.value, [0, 1], [0, 1]) }));

  const finishCoveredTransition = useCallback(() => {
    pendingAction.current?.();
    pendingAction.current = null;
    direction.value *= -1;
    transitionProgress.value = withTiming(0, { duration: 190 }, (finished) => {
      if (finished) runOnJS(setTransitioning)(false);
    });
  }, [direction, transitionProgress]);

  const transition = (action: () => void, stepDirection = 1) => {
    if (reducedMotion) {
      action();
      return;
    }
    direction.value = stepDirection;
    pendingAction.current = action;
    setTransitioning(true);
    transitionProgress.value = withTiming(1, { duration: 145 }, (finished) => {
      if (finished) runOnJS(finishCoveredTransition)();
    });
  };

  const finish = () => transition(() => {
    setOnboardingComplete(true);
    showActionToast('आपकी पसंद सहेजी गई', 'शब्दवाणी में आपका स्वागत है।');
    const pendingDeepLink = takePendingDeepLink();
    if (pendingDeepLink) {
      router.replace(deepLinkTargetHref(pendingDeepLink));
      return;
    }
    if (canGoBack) router.back();
    else router.replace('/(tabs)');
  });

  const chooseLanguage = (code: 'hi' | 'en') => {
    setLanguage(code);
    showActionToast('भाषा चुनी गई', code === 'en' ? 'English' : 'हिन्दी', 'info');
  };

  return <>
    <Animated.View style={[styles.body, slideStyle]}>
    <Screen contentStyle={styles.content}>
      {step === 1 ? <>
        <OnboardingHeader step={1} title="अपनी भाषा चुनें" subtitle="आप बाद में सेटिंग्स मेन्यू से कभी भी भाषा बदल सकते हैं।" />
        <View style={styles.sectionHeading}><AppText size={17} bold>पसंदीदा भाषा</AppText><AppText size={12} color={colors.muted}>३ विकल्प</AppText></View>
        <View style={styles.languageList} accessibilityRole="radiogroup" accessibilityLabel="भाषा विकल्प">
          {languageChoices.map((choice) => {
            const selected = choice.code === language;
            return <Pressable
              key={choice.code}
              disabled={!choice.available || transitioning}
              accessibilityRole="radio"
              accessibilityLabel={`${choice.title}${choice.available ? '' : ', जल्द आ रहा है'}`}
              accessibilityState={{ checked: selected, disabled: !choice.available }}
              aria-checked={selected}
              onPress={() => {
                if (choice.code === 'hi' || choice.code === 'en') chooseLanguage(choice.code);
              }}
              style={({ pressed }) => [styles.languageOption, {
                backgroundColor: selected ? colors.accentTint : colors.surface,
                borderColor: selected ? colors.primary : colors.divider,
                opacity: pressed ? 0.8 : 1,
              }]}
            >
              <View style={[styles.languageMark, { backgroundColor: selected ? colors.primary : colors.tint }]}>
                <AppText size={choice.code === 'en' ? 13 : 17} bold color={selected ? colors.onPrimary : colors.primary}>{choice.native}</AppText>
              </View>
              <View style={styles.optionCopy}>
                <AppText size={16} bold>{choice.title}</AppText>
                <AppText size={12} color={colors.muted}>{choice.detail}</AppText>
                {!choice.available ? <View style={[styles.comingSoon, { backgroundColor: colors.tint }]}><AppText size={11} bold color={colors.primary}>जल्द आ रहा है</AppText></View> : null}
              </View>
              {choice.available ? <View style={[styles.selectedMark, { borderColor: selected ? colors.primary : colors.muted }]}>{selected ? <Check size={15} color={colors.primary} /> : null}</View> : null}
            </Pressable>;
          })}
        </View>
        <View style={styles.languageSpacer} />
        <ActionButton title="आगे बढ़ें (Continue)" icon={ArrowRight} disabled={transitioning} onPress={() => transition(() => setStep(2))} />
        <AppText size={11} color={colors.muted} style={styles.center}>ऑफ़लाइन उपयोग के लिए भाषा प्राथमिकता डिवाइस पर सहेजी जाएगी।</AppText>
      </> : <>
        <OnboardingHeader step={2} title="अपना रूप चुनें" subtitle="थीम और अक्षर आकार चुनें। इन्हें बाद में सेटिंग्स से बदला जा सकता है।" />
        <Pressable accessibilityRole="button" accessibilityLabel="पिछला चरण: भाषा" disabled={transitioning} onPress={() => transition(() => setStep(1), -1)} style={styles.backStep}>
          <ArrowLeft size={16} color={colors.primary} /><AppText size={13} bold color={colors.primary}>भाषा</AppText>
        </Pressable>

        <Card style={styles.preferenceCard}>
          <View style={styles.sectionHeading}><AppText size={18} bold>थीम</AppText><AppText size={12} color={colors.muted}>रूप चुनें</AppText></View>
          <View style={styles.appearanceOptions} accessibilityRole="radiogroup" accessibilityLabel="ऐप थीम चुनें">
            {appearanceChoices.map(({ value, label, detail, icon: Icon }) => {
              const selected = appearance === value;
              return <Pressable key={value} disabled={transitioning} accessibilityRole="radio" accessibilityLabel={`${label}, ${detail}`} accessibilityState={{ checked: selected }} aria-checked={selected} onPress={() => {
                if (selected) return;
                setAppearance(value);
                showActionToast('थीम बदली गई', label, 'info');
              }} style={({ pressed }) => [styles.appearanceOption, { backgroundColor: selected ? colors.accentTint : colors.surface, borderColor: selected ? colors.primary : colors.divider, opacity: pressed ? 0.8 : 1 }]}>
                <View style={[styles.appearanceIcon, { backgroundColor: selected ? colors.primary : colors.tint }]}><Icon size={20} color={selected ? colors.onPrimary : colors.primary} /></View>
                <View style={styles.optionCopy}><AppText size={15} bold>{label}</AppText><AppText size={12} color={colors.muted}>{detail}</AppText></View>
                <View style={[styles.radio, { borderColor: selected ? colors.primary : colors.muted }]}>{selected ? <View style={[styles.radioDot, { backgroundColor: colors.primary }]} /> : null}</View>
              </Pressable>;
            })}
          </View>
        </Card>

        <Card style={styles.preferenceCard}>
          <View style={styles.sectionHeading}><AppText size={18} bold>अक्षर का आकार</AppText><AppText size={12} color={colors.muted}>पढ़ने में सहज</AppText></View>
          <View style={styles.fontOptions} accessibilityRole="radiogroup" accessibilityLabel="अक्षर का आकार चुनें">
            {fontChoices.map(({ value, label, sample }) => {
              const selected = fontSize === value;
              return <Pressable key={value} disabled={transitioning} accessibilityRole="radio" accessibilityLabel={label} accessibilityState={{ checked: selected }} aria-checked={selected} onPress={() => {
                if (selected) return;
                setFontSize(value);
                showActionToast('अक्षर का आकार बदला', label, 'info');
              }} style={({ pressed }) => [styles.fontOption, { backgroundColor: selected ? colors.accentTint : colors.surface, borderColor: selected ? colors.primary : colors.divider, opacity: pressed ? 0.8 : 1 }]}>
                <AppText size={value === 'small' ? 18 : value === 'large' ? 28 : 23} bold color={selected ? colors.primary : colors.ink}>{sample}</AppText>
                <AppText size={12} bold={selected} color={selected ? colors.primary : colors.muted}>{label}</AppText>
              </Pressable>;
            })}
          </View>
        </Card>
        <ActionButton title="आगे बढ़ें और शुरू करें" icon={ArrowRight} disabled={transitioning} onPress={finish} />
        <AppText size={11} color={colors.muted} style={styles.center}>आपकी पसंद इसी डिवाइस पर सहेजी जाएगी।</AppText>
      </>}
    </Screen>
    </Animated.View>
    {transitioning ? <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.transitionOverlay, overlayStyle]}>
      <BlurView intensity={32} tint={appearance === 'dark' ? 'dark' : 'light'} style={StyleSheet.absoluteFill} />
      <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.background, opacity: 0.14 }]} />
    </Animated.View> : null}
  </>;
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 16, paddingTop: 6, paddingBottom: 48, gap: 12 },
  sectionHeading: { minHeight: 32, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, paddingHorizontal: 2 },
  center: { textAlign: 'center' },
  languageList: { gap: 10 },
  languageOption: { minHeight: 76, borderWidth: 1, borderRadius: 17, paddingHorizontal: 13, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 11 },
  languageMark: { width: 42, height: 42, flexShrink: 0, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  optionCopy: { flex: 1, minWidth: 0, gap: 1 },
  selectedMark: { width: 22, height: 22, flexShrink: 0, borderWidth: 1.5, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  comingSoon: { alignSelf: 'flex-start', marginTop: 3, borderRadius: 6, paddingHorizontal: 7 },
  body: { flex: 1 },
  languageSpacer: { minHeight: 6, flexGrow: 1 },
  backStep: { minHeight: 44, alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 6 },
  preferenceCard: { padding: 13, gap: 10, borderRadius: 19 },
  appearanceOptions: { gap: 7 },
  appearanceOption: { minHeight: 58, borderWidth: 1.5, borderRadius: 15, paddingHorizontal: 9, paddingVertical: 7, flexDirection: 'row', alignItems: 'center', gap: 8 },
  appearanceIcon: { width: 36, height: 36, flexShrink: 0, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  radio: { width: 21, height: 21, flexShrink: 0, borderRadius: 11, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  radioDot: { width: 11, height: 11, borderRadius: 6 },
  fontOptions: { flexDirection: 'row', gap: 6 },
  fontOption: { flex: 1, minWidth: 0, minHeight: 60, borderWidth: 1.5, borderRadius: 14, alignItems: 'center', justifyContent: 'center', gap: 2, paddingHorizontal: 4, paddingVertical: 5 },
  transitionOverlay: { zIndex: 20 },
});
