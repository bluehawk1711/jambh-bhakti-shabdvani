import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { BookOpen, CalendarDays, ChevronRight, CircleDot, CircleHelp, Flower2, Heart, Landmark, ListChecks, Moon, ScrollText, Settings2, Sparkles, UserRound } from 'lucide-react-native';
import { AppHeader, AppText, Card, Screen } from '../src/components/ui';
import { BhajanAppLink } from '../src/components/bhajan-app-link';
import { useThemeColors } from '../src/theme';

const sections = [
  {
    title: 'जाम्भाणी साहित्य',
    items: [
      { title: 'शब्दवाणी', subtitle: '१२० सबद', icon: BookOpen, route: '/(tabs)/shabdvani' },
      { title: 'जाम्भाणी साखी संग्रह', subtitle: 'दैनिक अमृत वाणी', icon: ScrollText, route: '/bhakti?category=sakhi' },
      { title: 'भजन, आरती एवं मंत्र', subtitle: 'भक्ति पाठ संग्रह', icon: Heart, route: '/bhakti' },
      { title: 'धार्मिक कथाएँ', subtitle: 'परंपरा एवं इतिहास', icon: Sparkles, route: '/katha' },
    ],
  },
  {
    title: 'धर्म एवं इतिहास',
    items: [
      { title: 'बिश्नोई धर्म के २९ नियम', subtitle: 'संक्षिप्त परिचय एवं अर्थ', icon: ListChecks, route: '/(tabs)/niyam' },
      { title: 'विष्णु जप', subtitle: 'जप माला और प्रगति', icon: CircleDot, route: '/(tabs)/jap' },
      { title: 'गुरु जम्भेश्वर जीवन एवं इतिहास', subtitle: 'जीवनी और प्रमुख पड़ाव', icon: UserRound, route: '/biography' },
    ],
  },
  {
    title: 'पंचांग, मेले एवं स्थान',
    items: [
      { title: 'पंचांग एवं तिथि', subtitle: 'उपलब्ध तिथि विवरण', icon: CalendarDays, route: '/panchang' },
      { title: 'धार्मिक मेले एवं पर्व', subtitle: 'दर्ज आयोजन और तिथियाँ', icon: Flower2, route: '/(tabs)/melas' },
      { title: 'पवित्र धाम एवं मंदिर', subtitle: 'स्थान विवरण', icon: Landmark, route: '/dham' },
      { title: 'चंद्र कला संग्रह', subtitle: 'आठ शैक्षिक चंद्र रूप', icon: Moon, route: '/moon-gallery' },
    ],
  },
  {
    title: 'आपका ऐप',
    items: [
      { title: 'सेटिंग्स', subtitle: 'रूप, अक्षर आकार और शहर', icon: Settings2, route: '/settings' },
      { title: 'सहेजे हुए पाठ', subtitle: 'आपके बुकमार्क', icon: BookOpen, route: '/saved' },
      { title: 'सूचना इतिहास', subtitle: 'याद रखने की पसंद', icon: CircleHelp, route: '/notifications' },
    ],
  },
];

export default function MenuScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  return <Screen contentStyle={styles.content}>
    <AppHeader title="सम्पूर्ण मेन्यू" subtitle="साहित्य, धर्म, धाम और भक्ति सेवाएँ" />
    {sections.map((section) => <View key={section.title} style={styles.section}>
      <AppText size={18} bold>{section.title}</AppText>
      <Card style={styles.rows}>
        {section.items.map(({ title, subtitle, icon: Icon, route }, index) => <Pressable key={title} accessibilityRole="button" accessibilityLabel={`${title} खोलें`} onPress={() => router.push(route as never)} style={({ pressed }) => [styles.row, index > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.divider }, pressed && { backgroundColor: colors.tint }]}>
          <View style={[styles.icon, { backgroundColor: colors.tint }]}><Icon size={18} color={colors.primary} /></View>
          <View style={styles.rowText}><AppText size={14} bold>{title}</AppText><AppText size={11} color={colors.muted}>{subtitle}</AppText></View>
          <ChevronRight size={18} color={colors.primary} />
        </Pressable>)}
      </Card>
    </View>)}
    <BhajanAppLink />
  </Screen>;
}

const styles = StyleSheet.create({
  content: { gap: 18 },
  section: { gap: 9 },
  rows: { padding: 0, gap: 0, overflow: 'hidden', borderRadius: 19 },
  row: { minHeight: 67, flexDirection: 'row', alignItems: 'center', gap: 11, paddingHorizontal: 12, paddingVertical: 9 },
  icon: { width: 38, height: 38, flexShrink: 0, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  rowText: { flex: 1, minWidth: 0 },
});
