import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Bookmark, ChevronRight, Moon, Smartphone, Sun } from 'lucide-react-native';
import { Switch } from 'panelui-native/components/switch';
import { AnimatedSegmentedControl, AppHeader, AppText, BottomNav, Card, Chip, Divider, Screen, SectionHeading } from '../src/components/ui';
import { useAppStore, type Appearance, type FontSize } from '../src/store';
import { useThemeColors } from '../src/theme';
import { ModeToggle } from '../components/ui/mode-toggle';
import { showActionToast } from '../src/feedback';
import { AdBanner } from '../src/components/ad-banner';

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
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);
  const reminders = useAppStore((state) => state.reminders);
  const setReminder = useAppStore((state) => state.setReminder);
  const toggleReminderPreference = (id: string, title: string, enabled: boolean) => {
    setReminder(id, !enabled);
    showActionToast(enabled ? 'याद रखने की पसंद हटाई' : 'याद रखने की पसंद सहेजी', title);
  };

  return <Screen
    footer={<BottomNav />}
    contentStyle={styles.content}
    masthead={
      <AppHeader
        variant="masthead"
        title="सेटिंग्स"
        subtitle="रूप, भाषा और याद रखने की पसंद"
      />
    }
  >

    <SectionHeading title="भाषा" />
    <Card style={styles.group}>
      <AppText size={12} color={colors.muted}>ऐप की भाषा चुनें। स्रोत पाठ अपनी मूल भाषा में रहेंगे।</AppText>
      <View style={styles.chips}>
        {(['hi', 'en'] as const).map((item) => (
          <Chip
            key={item}
            label={item === 'hi' ? 'हिन्दी' : 'English'}
            selected={language === item}
            onPress={() => {
              if (language === item) return;
              setLanguage(item);
              showActionToast('भाषा बदली गई', item === 'en' ? 'English' : 'हिन्दी', 'info');
            }}
          />
        ))}
      </View>
    </Card>

    <SectionHeading title="रूप और पाठ" />
    <Card style={styles.group}>
      <View style={styles.modeRow}>
        <View style={styles.flexCopy}><AppText size={16} bold>स्क्रीन का रूप</AppText></View>
        <ModeToggle />
      </View>
      <AnimatedSegmentedControl label="स्क्रीन का रूप चुनें" value={appearance} onChange={(value) => setAppearance(value as Appearance)} options={[
        { value: 'system', label: 'सिस्टम', icon: Smartphone }, { value: 'light', label: 'दिन', icon: Sun }, { value: 'dark', label: 'रात', icon: Moon },
      ]} />
      <Divider />
      <View style={styles.textSize}>
        <AppText size={16} bold>पाठ का आकार</AppText>
        <View style={styles.chips}>{(['small', 'medium', 'large'] as FontSize[]).map((item) => <Chip key={item} label={item === 'small' ? 'छोटा' : item === 'medium' ? 'मध्यम' : 'बड़ा'} selected={fontSize === item} onPress={() => setFontSize(item)} />)}</View>
      </View>
    </Card>

    <SectionHeading title="स्थान" />
    <Card style={styles.group}>
      <AppText size={15} bold>आपका शहर</AppText>
      <AppText size={12} color={colors.muted}>यह पसंद इस डिवाइस पर सहेजी जाती है। उपलब्ध पंचांग में बीकानेर के दर्ज समय ही हैं।</AppText>
      <View style={styles.chips}>{cities.map((item) => <Chip key={item} label={item} selected={city === item} onPress={() => setCity(item)} />)}</View>
    </Card>

    <SectionHeading title="याद रखने की पसंद" />
    <Card style={styles.group}>
      <AppText size={12} color={colors.muted}>ये विकल्प केवल इस डिवाइस पर सहेजे जाते हैं। अभी फ़ोन पर वास्तविक सूचनाएँ नहीं भेजी जातीं।</AppText>
      <View>
        {reminderRows.map((item, index) => {
          const enabled = reminders[item.id] ?? false;
          return <Pressable key={item.id} onPress={() => toggleReminderPreference(item.id, item.title, enabled)} accessibilityRole="switch" accessibilityLabel={item.title} accessibilityState={{ checked: enabled }} aria-checked={enabled} style={[styles.reminderRow, index > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.divider }]}>
            <View style={styles.flexCopy}><AppText size={14} bold>{item.title}</AppText><AppText size={11} color={colors.muted}>{item.when}</AppText></View>
            <Switch value={enabled} size="sm" interactive={false} accessibilityLabel={item.title} />
          </Pressable>;
        })}
      </View>
    </Card>

    <SectionHeading title="आपकी लाइब्रेरी" />
    <Card style={styles.links}>
      <Pressable accessibilityRole="button" accessibilityLabel="सहेजे हुए पाठ देखें" onPress={() => router.push('/saved')} style={styles.linkRow}>
        <Bookmark size={20} color={colors.primary} /><View style={styles.flexCopy}><AppText size={15} bold>सहेजे हुए पाठ</AppText></View><ChevronRight size={18} color={colors.muted} />
      </Pressable>
    </Card>
    <AdBanner placement="settings" />
  </Screen>;
}

const styles = StyleSheet.create({
  content: { paddingTop: 16, gap: 14 },
  group: { gap: 14, borderRadius: 20 },
  flexCopy: { flex: 1, minWidth: 0 },
  modeRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  textSize: { gap: 12 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  reminderRow: { minHeight: 58, paddingVertical: 6, flexDirection: 'row', alignItems: 'center', gap: 12 },
  links: { paddingVertical: 4, gap: 0, borderRadius: 20 },
  linkRow: { minHeight: 65, flexDirection: 'row', alignItems: 'center', gap: 13, paddingVertical: 8 },
});
