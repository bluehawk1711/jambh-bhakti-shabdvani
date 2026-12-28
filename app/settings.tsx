import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Languages, Moon, Smartphone, Sun } from 'lucide-react-native';
import { Switch } from 'panelui-native/components/switch';
import { ActionButton, AnimatedSegmentedControl, AppHeader, AppText, BottomNav, Card, Chip, Screen } from '../src/components/ui';
import { useAppStore, type Appearance, type FontSize } from '../src/store';
import { useThemeColors } from '../src/theme';
import { ModeToggle } from '../components/ui/mode-toggle';
import { showActionToast } from '../src/feedback';

const cities = ['बीकानेर', 'जोधपुर', 'नागौर', 'फलौदी', 'नई दिल्ली'];
const reminderRows = [
  { id: 'paush-amavasya', title: 'अमावस्या व्रत', when: 'एक दिन पहले' },
  { id: 'melas', title: 'मेले और दिवस', when: 'सात दिन पहले' },
  { id: 'daily-sabad', title: 'आज का सबद', when: 'रोज़ सुबह' },
  { id: 'daily-rule', title: 'आज का नियम', when: 'रोज़ सुबह' },
  { id: 'evening-aarti', title: 'संध्या और आरती', when: 'रोज़ सूर्यास्त पर' },
];

export default function SettingsScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const city = useAppStore((state) => state.city);
  const setCity = useAppStore((state) => state.setCity);
  const appearance = useAppStore((state) => state.appearance);
  const setAppearance = useAppStore((state) => state.setAppearance);
  const fontSize = useAppStore((state) => state.fontSize);
  const setFontSize = useAppStore((state) => state.setFontSize);
  const reminders = useAppStore((state) => state.reminders);
  const setReminder = useAppStore((state) => state.setReminder);
  const [info, setInfo] = useState(false);
  const toggleReminderPreference = (id: string, title: string, enabled: boolean) => {
    setReminder(id, !enabled);
    showActionToast(enabled ? 'याद दिलाने की पसंद हटाई' : 'याद दिलाने की पसंद सहेजी', title);
  };
  return (
    <Screen footer={<BottomNav />} contentStyle={{ gap: 16 }}>
      <AppHeader title="सूचनाएँ और शहर" right={<Pressable onPress={() => setInfo((value) => {
        const next = !value;
        showActionToast(next ? 'जानकारी दिखाई गई' : 'जानकारी छिपाई गई', undefined, 'info');
        return next;
      })} style={styles.help}><AppText size={13} bold color={colors.primary}>जानकारी</AppText></Pressable>} />
      <AppText size={17} bold>तय करें कि ऐप कब याद दिलाए</AppText>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {reminderRows.map((item) => {
          const enabled = reminders[item.id] ?? false;
          return <Pressable key={item.id} onPress={() => toggleReminderPreference(item.id, item.title, enabled)} accessibilityRole="switch" accessibilityLabel={item.title} accessibilityState={{ checked: enabled }} style={[styles.reminderRow, { borderBottomColor: colors.divider }]}>
            <View style={{ flex: 1 }}><AppText size={15} bold>{item.title}</AppText><AppText size={12} color={colors.muted}>{item.when}</AppText></View>
            <Switch value={enabled} size="sm" interactive={false} accessibilityLabel={item.title} />
          </Pressable>;
        })}
      </Card>
      {info ? <>
        <Card tone="tint">
          <AppText size={15} bold color={colors.primary}>सूचना अनुमति: बंद</AppText>
          <AppText size={13} color={colors.muted}>नमूना ऐप में अनुमति नहीं माँगी जाती और अलर्ट शेड्यूल नहीं होते। याद रखने की पसंद केवल इस डिवाइस पर रहती है।</AppText>
        </Card>
        <Card>
          <AppText size={13} color={colors.muted}>भविष्य API लोडिंग स्थिति · नमूना</AppText>
          <View style={[styles.skeleton, { backgroundColor: colors.divider, width: '35%' }]} />
          <View style={[styles.skeleton, { backgroundColor: colors.tint, width: '100%' }]} />
          <View style={[styles.skeleton, { backgroundColor: colors.tint, width: '72%' }]} />
        </Card>
      </> : null}
      <AppText size={17} bold>आपका शहर</AppText>
      <AppText size={12} color={colors.muted}>भविष्य की वास्तविक सूर्योदय, सूर्यास्त और राहुकाल गणना शहर-आधारित होगी।</AppText>
      <View style={styles.cityRow}>{cities.map((item) => <Chip key={item} label={item} selected={city === item} onPress={() => setCity(item)} />)}</View>
      <Card>
        <View style={styles.modeRow}>
          <View style={{ flex: 1 }}><AppText size={17} bold>स्क्रीन का रूप</AppText><AppText size={12} color={colors.muted}>नीचे विकल्प चुनें; ऊपर बटन दिन/रात बदलता है</AppText></View>
          <ModeToggle />
        </View>
        <AnimatedSegmentedControl
          label="स्क्रीन का रूप चुनें"
          value={appearance}
          onChange={(value) => setAppearance(value as Appearance)}
          options={[
            { value: 'system', label: 'सिस्टम', icon: Smartphone },
            { value: 'light', label: 'दिन', icon: Sun },
            { value: 'dark', label: 'रात', icon: Moon },
          ]}
        />
        <View style={[styles.themePreview, { backgroundColor: colors.tint, borderColor: colors.divider }]}>
          <View style={[styles.previewPage, { backgroundColor: colors.background, borderColor: colors.divider }]}>
            <View style={[styles.previewCard, { backgroundColor: colors.surface, borderColor: colors.divider }]} />
            <View style={[styles.previewAccent, { backgroundColor: colors.primary }]} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText size={13} bold>{appearance === 'system' ? 'फ़ोन के साथ बदलेगा' : appearance === 'light' ? 'दिन का रूप चुना' : 'रात का रूप चुना'}</AppText>
            <AppText size={11} color={colors.muted}>पसंद इसी डिवाइस पर सहेजी जाती है।</AppText>
          </View>
        </View>
        <View style={[styles.rule, { backgroundColor: colors.divider }]} />
        <View style={styles.optionRow}><AppText size={13} color={colors.muted}>पाठ आकार</AppText>{(['small', 'medium', 'large'] as FontSize[]).map((item) => <Chip key={item} label={item === 'small' ? 'छोटा' : item === 'medium' ? 'मध्यम' : 'बड़ा'} selected={fontSize === item} onPress={() => setFontSize(item)} />)}</View>
      </Card>
      <Card tone="tint"><AppText size={16} bold color={colors.primary}>ऑफ़लाइन पठन उपलब्ध</AppText><AppText size={13} color={colors.muted}>शब्दवाणी, 29 नियम, भक्ति सूची और नमूना पंचांग बिना इंटरनेट के खुलते हैं।</AppText></Card>
      <ActionButton title="भाषा और शुरुआती पसंद बदलें" icon={Languages} secondary onPress={() => router.push('/onboarding')} />
      <Pressable onPress={() => router.push('/saved')}><Card><AppText size={15} bold>सहेजे हुए पाठ देखें</AppText><AppText size={13} color={colors.muted}>बुकमार्क और पठन पसंद इस डिवाइस पर रखे जाते हैं।</AppText></Card></Pressable>
      <AppText size={11} color={colors.muted}>Jambh Bhakti Shabdvani · नमूना डेटा · API उपलब्ध होने पर स्रोत जानकारी जोड़ी जाएगी।</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  help: { minHeight: 40, paddingHorizontal: 8, justifyContent: 'center' },
  reminderRow: { minHeight: 58, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth },
  cityRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  optionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 5, flexWrap: 'wrap' },
  modeRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  themePreview: { minHeight: 58, borderWidth: 1, borderRadius: 13, padding: 10, flexDirection: 'row', alignItems: 'center', gap: 10 },
  previewPage: { width: 46, height: 36, borderWidth: 1, borderRadius: 8, padding: 5, gap: 4 },
  previewCard: { flex: 1, borderWidth: 1, borderRadius: 4 },
  previewAccent: { width: 18, height: 4, borderRadius: 3 },
  rule: { height: 1 },
  skeleton: { height: 14, borderRadius: 8 },
});
