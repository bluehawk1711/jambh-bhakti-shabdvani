import { useCanGoBack, useRouter } from 'expo-router';
import { ArrowRight, Check, Languages, Moon, Smartphone, Sun } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';
import { ActionButton, AnimatedSegmentedControl, AppHeader, AppText, Card, Screen } from '../src/components/ui';
import { showActionToast } from '../src/feedback';
import { useAppStore, type Appearance } from '../src/store';
import { useThemeColors } from '../src/theme';

const appearanceChoices: Array<{ value: Appearance; label: string; detail: string; icon: typeof Sun }> = [
  { value: 'system', label: 'सिस्टम', detail: 'फ़ोन की पसंद', icon: Smartphone },
  { value: 'light', label: 'दिन', detail: 'हल्का रूप', icon: Sun },
  { value: 'dark', label: 'रात', detail: 'गहरा रूप', icon: Moon },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const canGoBack = useCanGoBack();
  const colors = useThemeColors();
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);
  const appearance = useAppStore((state) => state.appearance);
  const setAppearance = useAppStore((state) => state.setAppearance);
  const setOnboardingComplete = useAppStore((state) => state.setOnboardingComplete);

  const finish = () => {
    setOnboardingComplete(true);
    showActionToast('आपकी पसंद सहेजी गई', 'शब्दवाणी में आपका स्वागत है।');
    if (canGoBack) router.back();
    else router.replace('/(tabs)');
  };

  return (
    <Screen contentStyle={styles.content}>
      <AppHeader title="शुरुआती पसंद" back={canGoBack} />
      <View style={styles.intro}>
        <View style={[styles.welcomeIcon, { backgroundColor: colors.tint }]}>
          <Languages size={25} color={colors.primary} />
        </View>
        <AppText size={27} serif bold style={styles.center}>जम्भ भक्ति में आपका स्वागत है</AppText>
        <AppText size={14} color={colors.muted} style={styles.center}>
          हिन्दी की पुष्टि करें और स्क्रीन का रूप चुनें। आप इन्हें बाद में सेटिंग्स में बदल सकते हैं।
        </AppText>
      </View>

      <Card style={styles.preferenceCard}>
        <View style={styles.sectionTitle}>
          <Languages size={19} color={colors.primary} />
          <AppText size={17} bold>भाषा की पुष्टि</AppText>
        </View>
        <Pressable
          accessibilityRole="radio"
          accessibilityLabel="हिन्दी भाषा चुनें"
          accessibilityState={{ selected: language === 'hi' }}
          onPress={() => {
            setLanguage('hi');
            if (language !== 'hi') showActionToast('भाषा चुनी गई', 'हिन्दी', 'info');
          }}
          style={[styles.languageOption, { backgroundColor: colors.tint, borderColor: language === 'hi' ? colors.primary : colors.divider }]}
        >
          <View style={{ flex: 1 }}>
            <AppText size={15} bold>हिन्दी</AppText>
            <AppText size={12} color={colors.muted}>अभी उपलब्ध ऐप भाषा</AppText>
          </View>
          {language === 'hi' ? <Check size={20} color={colors.primary} /> : null}
        </Pressable>
        <AppText size={12} color={colors.muted}>
          ऐप के मेनू और नियंत्रण हिन्दी में हैं। प्रमाणित मूल पाठ अपनी दी हुई भाषा और लिपि में ही दिखेगा।
        </AppText>
      </Card>

      <Card style={styles.preferenceCard}>
        <View style={styles.sectionTitle}>
          {appearance === 'dark' ? <Moon size={19} color={colors.primary} /> : <Sun size={19} color={colors.primary} />}
          <AppText size={17} bold>थीम</AppText>
        </View>
        <AnimatedSegmentedControl
          label="ऐप थीम चुनें"
          value={appearance}
          onChange={(value) => setAppearance(value as Appearance)}
          options={appearanceChoices.map((choice) => ({ value: choice.value, label: choice.label, icon: choice.icon }))}
        />
        <View style={[styles.preview, { backgroundColor: colors.tint, borderColor: colors.divider }]}>
          <View style={[styles.previewDot, { backgroundColor: colors.primary }]} />
          <View style={{ flex: 1 }}>
            <AppText size={14} bold>{appearanceChoices.find((choice) => choice.value === appearance)?.detail}</AppText>
            <AppText size={12} color={colors.muted}>पसंद इसी डिवाइस पर सहेजी जाएगी।</AppText>
          </View>
          <View style={[styles.previewSwatch, { backgroundColor: colors.background, borderColor: colors.divider }]} />
          <View style={[styles.previewSwatch, { backgroundColor: colors.surface, borderColor: colors.divider }]} />
        </View>
      </Card>

      <ActionButton title="पसंद सहेजें और शुरू करें" icon={ArrowRight} onPress={finish} />
      <AppText size={11} color={colors.muted} style={styles.center}>
        भाषा और थीम को कभी भी सेटिंग्स से बदला जा सकता है।
      </AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 18, paddingTop: 10, paddingBottom: 28, gap: 16 },
  intro: { alignItems: 'center', gap: 8, paddingTop: 6, paddingBottom: 2 },
  welcomeIcon: { width: 56, height: 56, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginBottom: 3 },
  center: { textAlign: 'center' },
  preferenceCard: { padding: 15, gap: 11 },
  sectionTitle: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  languageOption: { minHeight: 58, borderWidth: 1.5, borderRadius: 14, paddingHorizontal: 13, paddingVertical: 8, flexDirection: 'row', alignItems: 'center' },
  preview: { minHeight: 58, borderWidth: 1, borderRadius: 13, padding: 10, flexDirection: 'row', alignItems: 'center', gap: 8 },
  previewDot: { width: 9, height: 9, borderRadius: 5 },
  previewSwatch: { width: 22, height: 22, borderRadius: 7, borderWidth: 1 },
});
