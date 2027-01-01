import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight, BookOpen, CalendarDays, ChevronDown, ChevronRight, ChevronUp, CircleDot, CircleHelp, Heart, Landmark, ListChecks, Moon, ScrollText, Search, Settings2, Sparkles, UserRound, X } from 'lucide-react-native';
import { AppHeader, AppText, Card, IconButton, Screen, SearchField } from '../src/components/ui';
import { BhajanAppLink } from '../src/components/bhajan-app-link';
import { useThemeColors } from '../src/theme';
import { showActionToast } from '../src/feedback';
import { AdBanner } from '../src/components/ad-banner';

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
    title: 'पंचांग, मेले एवं भक्ति संग्रह',
    items: [
      { title: 'पंचांग एवं तिथि', subtitle: 'उपलब्ध तिथि विवरण', icon: CalendarDays, route: '/panchang' },
      { title: 'धार्मिक मेले एवं पर्व', subtitle: 'दर्ज आयोजन और तिथियाँ', icon: Sparkles, route: '/(tabs)/melas' },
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
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const needle = query.trim().toLocaleLowerCase('hi-IN');
  const visibleSections = useMemo(
    () => sections
      .map((section) => ({
        ...section,
        items: needle
          ? section.items.filter((item) => `${item.title} ${item.subtitle}`.toLocaleLowerCase('hi-IN').includes(needle))
          : section.items,
      }))
      .filter((section) => section.items.length > 0),
    [needle],
  );
  const closeMenu = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/(tabs)');
  };
  const toggleSearch = () => {
    const next = !searchOpen;
    setSearchOpen(next);
    if (!next && query) setQuery('');
    showActionToast(next ? 'मेन्यू खोजें' : 'खोज बंद हुई', next ? 'सेवा या विभाग लिखें।' : undefined, 'info');
  };
  const toggleSection = (title: string) => {
    const isCollapsed = Boolean(collapsed[title]);
    setCollapsed((state) => ({ ...state, [title]: !isCollapsed }));
    showActionToast(title, isCollapsed ? 'खोला गया' : 'बंद किया गया', 'info');
  };
  const sectionHeaderColors = [colors.accentTint, colors.tint, colors.sageTint, colors.tint];

  return (
    <Screen
      contentStyle={styles.content}
      masthead={
        <AppHeader
          title="सम्पूर्ण मेन्यू"
          subtitle="साहित्य, धर्म, धाम एवं भक्ति सेवाएं"
          variant="masthead"
          back={false}
          right={
            <View style={styles.headerActions}>
              <IconButton icon={searchOpen ? X : Search} label={searchOpen ? 'खोज बंद करें' : 'मेन्यू खोजें'} tone="masthead" onPress={toggleSearch} />
              <IconButton icon={X} label="मेन्यू बंद करें" tone="mastheadSurface" onPress={closeMenu} />
            </View>
          }
          feature={
            <View style={[styles.badge, { backgroundColor: colors.heroAccent }]}>
              <AppText size={12} bold color={colors.heroOnAccent}>डिजिटल धाम</AppText>
            </View>
          }
        />
      }
    >
      {searchOpen ? (
        <SearchField
          value={query}
          onChangeText={setQuery}
          placeholder="सेवा या विभाग खोजें…"
          accessibilityLabel="सेवा या विभाग खोजें"
          autoFocus
          onSubmitEditing={() => showActionToast(needle ? `${visibleSections.length} विभाग मिले` : 'कोई सेवा या विभाग लिखें', undefined, 'info')}
        />
      ) : null}

      <View style={styles.quickRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="जाम्भाणी साखी संग्रह खोलें"
          onPress={() => router.push('/bhakti?category=sakhi')}
          style={({ pressed }) => [styles.quickTile, { backgroundColor: colors.primary, opacity: pressed ? 0.86 : 1 }]}
        >
          <View style={styles.quickCopy}>
            <AppText size={16} bold color={colors.onPrimary}>साखियाँ</AppText>
            <AppText size={11} color={colors.onPrimary}>जाम्भाणी साखी</AppText>
          </View>
          <View style={[styles.quickIcon, { backgroundColor: colors.heroAccent }]}>
            <BookOpen size={19} color={colors.primary} />
          </View>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="बिश्नोई धर्म इतिहास खोलें"
          onPress={() => router.push('/biography')}
          style={({ pressed }) => [styles.quickTile, { backgroundColor: colors.forest, opacity: pressed ? 0.86 : 1 }]}
        >
          <View style={styles.quickCopy}>
            <AppText size={16} bold color={colors.forestText}>इतिहास</AppText>
            <AppText size={11} color={colors.forestMuted}>बिश्नोई विरासत</AppText>
          </View>
          <View style={[styles.quickIcon, { backgroundColor: colors.sage }]}>
            <Landmark size={19} color={colors.forestOnAccent} />
          </View>
        </Pressable>
      </View>

      {visibleSections.map((section) => {
        const sectionIndex = sections.findIndex((item) => item.title === section.title);
        const open = needle ? true : !collapsed[section.title];
        return (
          <View key={section.title} style={[styles.section, { borderColor: colors.divider, backgroundColor: colors.surface }]}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${section.title} विभाग ${open ? 'बंद करें' : 'खोलें'}`}
              accessibilityState={{ expanded: open }}
              disabled={Boolean(needle)}
              onPress={() => toggleSection(section.title)}
              style={({ pressed }) => [styles.sectionHeader, { backgroundColor: sectionHeaderColors[sectionIndex % sectionHeaderColors.length], opacity: pressed ? 0.82 : 1 }]}
            >
              <AppText size={16} bold style={styles.sectionTitle}>{section.title}</AppText>
              {needle ? null : open
                ? <ChevronUp size={19} color={colors.primary} />
                : <ChevronDown size={19} color={colors.primary} />}
            </Pressable>
            {open ? section.items.map(({ title, subtitle, icon: Icon, route }, index) => (
              <Pressable
                key={title}
                accessibilityRole="button"
                accessibilityLabel={`${title} खोलें`}
                onPress={() => router.push(route as never)}
                style={({ pressed }) => [styles.row, index > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.divider }, pressed && { backgroundColor: colors.tint }]}
              >
                <View style={[styles.rowIcon, { backgroundColor: colors.tint }]}><Icon size={17} color={colors.primary} /></View>
                <View style={styles.rowText}>
                  <AppText size={14} bold>{title}</AppText>
                  <AppText size={11} color={colors.muted}>{subtitle}</AppText>
                </View>
                <ChevronRight size={17} color={colors.muted} />
              </Pressable>
            )) : null}
          </View>
        );
      })}

      {!visibleSections.length ? (
        <Card style={styles.empty}>
          <AppText size={16} bold>कोई विभाग नहीं मिला</AppText>
          <AppText size={13} color={colors.muted}>दूसरा शब्द लिखें या खोज साफ़ करें।</AppText>
        </Card>
      ) : null}

      <BhajanAppLink />
      <AdBanner placement="menu" />
      <AppText size={11} color={colors.muted} style={styles.center}>सभी सेवाएँ ऑफ़लाइन उपलब्ध हैं।</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16, gap: 16 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  badge: { borderRadius: 16, paddingHorizontal: 12, paddingVertical: 4, flexShrink: 0 },
  quickRow: { flexDirection: 'row', alignItems: 'stretch', gap: 12 },
  quickTile: { flex: 1, minWidth: 0, minHeight: 86, borderRadius: 16, padding: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  quickCopy: { flex: 1, minWidth: 0, gap: 2 },
  quickIcon: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  section: { borderRadius: 18, borderWidth: 1, overflow: 'hidden' },
  sectionHeader: { minHeight: 54, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  sectionTitle: { flex: 1, minWidth: 0 },
  row: { minHeight: 58, paddingHorizontal: 12, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', gap: 10 },
  rowIcon: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  rowText: { flex: 1, minWidth: 0, gap: 1 },
  empty: { alignItems: 'center', justifyContent: 'center', minHeight: 120, gap: 4 },
  center: { textAlign: 'center' },
});
