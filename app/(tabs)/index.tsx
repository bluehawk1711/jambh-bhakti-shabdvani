import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Bell, BookOpen, Bookmark, CalendarDays, ChevronRight, Flame, Heart, Landmark, ListChecks, MapPin, Moon, Search, Sparkles, TreePine, UserRound } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppText, Card, IconButton, Screen, SectionHeading } from '../../src/components/ui';
import { DuneSilhouette, SymbolicDhamArt } from '../../src/components/art';
import { dhams, events, panchangSnapshot, rules, sabads } from '../../src/content/data';
import { useAppStore } from '../../src/store';
import { useThemeColors } from '../../src/theme';

const shortcuts = [
  { title: 'आरती', path: '/bhakti?category=aarti', icon: Flame },
  { title: 'साखी', path: '/bhakti?category=sakhi', icon: BookOpen },
  { title: 'भजन', path: '/bhajan', icon: Heart },
  { title: 'मंत्र', path: '/bhakti?category=mantra', icon: Sparkles },
  { title: 'कथाएँ', path: '/katha', icon: BookOpen },
  { title: 'जीवनी', path: '/biography', icon: UserRound },
  { title: 'धाम', path: '/dham', icon: Landmark },
  { title: 'मेले', path: '/melas', icon: CalendarDays },
];

export default function HomeScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const city = useAppStore((state) => state.city);
  const japCount = useAppStore((state) => state.japCount);
  const [todayRule, setTodayRule] = useState(22);
  const [todaySabad, setTodaySabad] = useState(5);
  const reminder = useAppStore((state) => state.reminders['paush-amavasya'] ?? false);
  const setReminder = useAppStore((state) => state.setReminder);
  const sabad = sabads[todaySabad - 1];
  const rule = rules[todayRule - 1];

  const toggleReminder = () => {
    const next = !reminder;
    setReminder('paush-amavasya', next);
    Alert.alert(next ? 'याद रखने की पसंद सहेजी गई' : 'याद रखने की पसंद हटाई गई', 'डेमो में सूचना शेड्यूल नहीं होती।');
  };

  return (
    <Screen contentStyle={{ paddingTop: 4, gap: 18 }}>
      <View style={styles.topBar}>
        <View style={{ flex: 1 }}>
          <AppText size={22} bold>जम्भ भक्ति</AppText>
          <AppText size={13} color={colors.muted}>निवण प्रणाम</AppText>
        </View>
        <Pressable onPress={() => router.push('/settings')} accessibilityRole="button" accessibilityLabel={`शहर ${city} बदलें`} style={[styles.cityPill, { backgroundColor: colors.tint }]}>
          <MapPin size={15} color={colors.primary} /><AppText size={13} bold color={colors.primary}>{city}</AppText>
        </Pressable>
        <IconButton icon={Search} label="खोजें" onPress={() => router.push('/search')} />
        <IconButton icon={Bell} label="सूचनाएँ और सेटिंग्स" onPress={() => router.push('/settings')} />
      </View>

      <Pressable onPress={() => router.push('/panchang')} accessibilityRole="button" accessibilityLabel="पूरा नमूना पंचांग खोलें">
        <LinearGradient colors={['#0B2E26', '#153D31', '#284638']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.tithiHero}>
          <View pointerEvents="none" style={styles.dunes}><DuneSilhouette /></View>
          <View style={styles.heroTop}>
            <AppText size={14} bold color="#F5C767">आज की तिथि</AppText>
            <View style={styles.sampleTag}><AppText size={12} bold color="#F5C767">नमूना · 27 दिसंबर 2026</AppText></View>
          </View>
          <AppText size={15} color="#F2EDE2">{panchangSnapshot.paksha}</AppText>
          <AppText size={42} serif bold color="#FFFFFF" style={{ lineHeight: 58 }}>चतुर्थी</AppText>
          <AppText size={14} bold color="#F5C767">शाम 5:15 तक, फिर पंचमी</AppText>
          <View style={styles.heroFooter}>
            <AppText size={13} color="#FFFFFF">रविवार, 27 दिसंबर 2026</AppText>
            <AppText size={12} color="#D8E0D7">विक्रम संवत 2083 · {city}</AppText>
          </View>
          <TreePine size={78} color="#6E8A70" strokeWidth={1.1} style={styles.heroTree} />
          <Moon size={28} color="#F5C767" fill="#F5C767" style={styles.heroMoon} />
        </LinearGradient>
        <View style={[styles.panchangFacts, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
          <View style={styles.fact}><AppText size={12} color={colors.amberText}>सूर्योदय</AppText><AppText size={15} bold>{panchangSnapshot.sunrise}</AppText></View>
          <View style={styles.fact}><AppText size={12} color={colors.amberText}>सूर्यास्त</AppText><AppText size={15} bold>{panchangSnapshot.sunset}</AppText></View>
          <View style={styles.fact}><AppText size={12} color={colors.amberText}>नक्षत्र</AppText><AppText size={15} bold>{panchangSnapshot.nakshatra}</AppText></View>
        </View>
        <View style={[styles.panchangLink, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
          <AppText size={13} color={colors.muted}>राहुकाल {panchangSnapshot.rahukaal}</AppText>
          <AppText size={14} bold color={colors.primary}>पूरा पंचांग  ›</AppText>
        </View>
      </Pressable>

      <Card>
        <View style={styles.splitLine}>
          <View style={{ flex: 1, gap: 2 }}>
            <AppText size={19} bold>पौष अमावस्या व्रत</AppText>
            <AppText size={13} color={colors.muted}>शुरू: 6 जनवरी, रात 11:14</AppText>
            <AppText size={13} color={colors.muted}>समाप्ति: 8 जनवरी, रात 1:55</AppText>
          </View>
          <View style={[styles.daysBadge, { backgroundColor: colors.primary }]}><AppText size={25} serif bold color={colors.onPrimary}>10</AppText><AppText size={12} color={colors.onPrimary}>दिन बाकी</AppText></View>
        </View>
        <Pressable accessibilityRole="button" onPress={toggleReminder} style={[styles.reminderButton, { backgroundColor: colors.tint, borderColor: colors.divider }]}>
          <Bell size={17} color={colors.primary} /><AppText size={14} bold color={colors.primary}>{reminder ? 'याद दिलाएँ ✓' : 'मुझे याद दिलाएँ'}</AppText>
        </Pressable>
        <AppText size={11} color={colors.muted}>समय नमूना है · आयोजकों और पंचांग से पुष्टि करें</AppText>
      </Card>

      <Card tone="tint" style={{ padding: 18 }}>
        <View style={styles.splitLine}>
          <AppText size={13} bold color={colors.primary}>आज का सबद</AppText>
          <AppText size={12} color={colors.muted}>सबद {todaySabad} / 120</AppText>
        </View>
        <AppText size={22} serif bold>{sabad.title}</AppText>
        <AppText size={14} color={colors.muted}>गुरु जम्भेश्वर भगवान की वाणी</AppText>
        <View style={styles.splitLine}>
          <Pressable onPress={() => router.push(`/shabdvani/${todaySabad}`)} accessibilityRole="button"><AppText size={14} bold color={colors.primary}>पूरा सबद पढ़ें  →</AppText></Pressable>
          <View style={{ flexDirection: 'row', gap: 14 }}>
            <Pressable onPress={() => setTodaySabad((n) => (n === 1 ? 120 : n - 1))} accessibilityRole="button"><AppText size={13} color={colors.muted}>पिछला</AppText></Pressable>
            <Pressable onPress={() => setTodaySabad((n) => (n === 120 ? 1 : n + 1))} accessibilityRole="button"><AppText size={13} color={colors.muted}>अगला</AppText></Pressable>
          </View>
        </View>
      </Card>

      <SectionHeading title="जाम्भोजी का सब कुछ" />
      <View style={styles.featureTiles}>
        <Pressable onPress={() => router.push('/(tabs)/shabdvani')} style={[styles.featureTile, { backgroundColor: colors.primary }]}>
          <BookOpen size={20} color="#F5C767" /><AppText size={12} color="#F5C767">120 सबद</AppText><AppText size={19} bold color="#FFFFFF">शब्दवाणी</AppText><AppText size={12} color="#DDE4DF">पढ़ें और सहेजें</AppText>
        </Pressable>
        <Pressable onPress={() => router.push('/(tabs)/niyam')} style={[styles.featureTile, { backgroundColor: colors.surface, borderColor: colors.divider, borderWidth: 1 }]}>
          <ListChecks size={20} color={colors.primary} /><AppText size={12} color={colors.muted}>29 नियम</AppText><AppText size={19} bold>उनतीस नियम</AppText><AppText size={12} color={colors.muted}>सूची और संदर्भ</AppText>
        </Pressable>
      </View>
      <View style={styles.shortcutGrid}>
        {shortcuts.map(({ title, path, icon: Icon }) => (
          <Pressable key={title} accessibilityRole="button" onPress={() => router.push(path as never)} style={[styles.shortcut, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
            <Icon size={20} color={colors.primary} /><AppText size={13} bold>{title}</AppText>
          </Pressable>
        ))}
      </View>

      <Pressable onPress={() => router.push('/(tabs)/jap')} accessibilityRole="button">
        <Card tone="forest" style={styles.japCard}>
          <View style={[styles.japRing, { borderColor: '#52765E' }]}><AppText size={20} serif bold color="#FFFFFF">{japCount}</AppText></View>
          <View style={{ flex: 1 }}><AppText size={17} bold color="#F5C767">विष्णु जप</AppText><AppText size={13} color="#FFFFFF">{japCount} / 108 · आज की माला</AppText></View>
          <View style={[styles.japButton, { backgroundColor: colors.gold }]}><AppText size={14} bold color={colors.forest}>जप करें</AppText></View>
        </Card>
      </Pressable>

      <Card>
        <View style={styles.splitLine}><AppText size={13} color={colors.muted}>आज का नियम</AppText><AppText size={12} color={colors.muted}>29 में से {todayRule}</AppText></View>
        <Pressable onPress={() => router.push(`/niyam/${todayRule}`)} accessibilityRole="button"><AppText size={19} serif bold>{todayRule}. {rule?.title}</AppText></Pressable>
        <View style={[styles.splitLine, { borderTopColor: colors.divider, borderTopWidth: 1, paddingTop: 8 }]}>
          <Pressable onPress={() => setTodayRule((n) => (n === 1 ? 29 : n - 1))} accessibilityRole="button"><AppText size={13} color={colors.primary}>‹ पिछला</AppText></Pressable>
          <Pressable onPress={() => router.push('/(tabs)/niyam')} accessibilityRole="button"><AppText size={13} bold color={colors.primary}>सभी नियम</AppText></Pressable>
          <Pressable onPress={() => setTodayRule((n) => (n === 29 ? 1 : n + 1))} accessibilityRole="button"><AppText size={13} color={colors.primary}>अगला ›</AppText></Pressable>
        </View>
      </Card>

      <SectionHeading title="आने वाले मेले और दिवस" action="सभी देखें" onAction={() => router.push('/(tabs)/melas')} />
      {events.slice(0, 3).map((event) => (
        <Pressable key={event.id} onPress={() => router.push(`/melas/${event.id}`)} accessibilityRole="button">
          <Card style={styles.eventCard}>
            <View style={[styles.dateBadge, { backgroundColor: colors.tint }]}><AppText size={17} serif bold color={colors.primary}>{event.dateLabel.split(' ')[0]}</AppText><AppText size={11} color={colors.muted}>{event.dateLabel.split(' ').slice(1).join(' ')}</AppText></View>
            <View style={{ flex: 1 }}><AppText size={15} bold>{event.title}</AppText><AppText size={12} color={colors.muted}>{event.place}</AppText></View>
            <ChevronRight size={18} color={colors.muted} />
          </Card>
        </Pressable>
      ))}
      <AppText size={11} color={colors.muted}>मेला और तिथि नमूने हैं। जाने से पहले आयोजक समिति से पुष्टि करें।</AppText>

      <SectionHeading title="धाम दर्शन" action="सभी देखें" onAction={() => router.push('/dham')} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingRight: 3 }}>
        {dhams.slice(0, 4).map((dham) => (
          <Pressable key={dham.id} onPress={() => router.push(`/dham/${dham.id}`)} accessibilityRole="button" style={[styles.dhamTile, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
            <SymbolicDhamArt height={92} />
            <View style={{ padding: 11, gap: 2 }}><AppText size={14} bold>{dham.name}</AppText><AppText size={12} color={colors.muted}>{dham.subtitle}</AppText></View>
          </Pressable>
        ))}
      </ScrollView>
      <AppText size={11} color={colors.muted}>चित्र प्रतीकात्मक हैं। स्थल विवरण संपादकीय पुष्टि के बाद जोड़ा जाएगा।</AppText>

      <Card>
        <View style={styles.splitLine}><AppText size={20} serif bold>जीवन यात्रा</AppText><Pressable onPress={() => router.push('/biography')} accessibilityRole="button"><AppText size={13} bold color={colors.primary}>पूरी जीवनी</AppText></Pressable></View>
        <View style={styles.timelineRow}><View style={[styles.timelineDot, { backgroundColor: colors.accent }]} /><View><AppText size={13} bold color={colors.amberText}>1508 · विक्रम संवत</AppText><AppText size={15} bold>अवतार</AppText></View></View>
        <View style={styles.timelineRow}><View style={[styles.timelineDot, { backgroundColor: colors.accent }]} /><View><AppText size={13} bold color={colors.amberText}>1542 · विक्रम संवत</AppText><AppText size={15} bold>पंथ की स्थापना</AppText></View></View>
        <View style={styles.timelineRow}><View style={[styles.timelineDot, { backgroundColor: colors.accent }]} /><View><AppText size={13} bold color={colors.amberText}>1593 · विक्रम संवत</AppText><AppText size={15} bold>निर्वाण</AppText></View></View>
        <AppText size={12} color={colors.muted}>परंपरा के अनुसार</AppText>
      </Card>

      <Pressable onPress={() => router.push('/saved')} accessibilityRole="button" style={styles.savedLink}><Bookmark size={17} color={colors.primary} /><AppText size={14} bold color={colors.primary}>सहेजे हुए पाठ देखें</AppText><ChevronRight size={18} color={colors.primary} /></Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  cityPill: { height: 40, borderRadius: 22, paddingHorizontal: 11, flexDirection: 'row', alignItems: 'center', gap: 5 },
  tithiHero: { overflow: 'hidden', minHeight: 218, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 18, gap: 6 },
  heroTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 3 },
  sampleTag: { borderWidth: 1, borderColor: '#997B43', borderRadius: 14, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: '#163D31CC' },
  heroFooter: { borderTopWidth: 1, borderTopColor: '#FFFFFF2B', marginTop: 3, paddingTop: 6, gap: 1 },
  heroTree: { position: 'absolute', right: 9, bottom: 20, opacity: 0.35 },
  heroMoon: { position: 'absolute', right: 72, top: 62, opacity: 0.72 },
  dunes: { position: 'absolute', right: 0, bottom: 0, width: '100%', height: 96 },
  panchangFacts: { flexDirection: 'row', justifyContent: 'space-around', gap: 8, paddingHorizontal: 12, paddingVertical: 11, borderWidth: 1, borderTopWidth: 0 },
  fact: { flex: 1, gap: 2 },
  panchangLink: { minHeight: 42, borderWidth: 1, borderTopWidth: 0, borderBottomLeftRadius: 18, borderBottomRightRadius: 18, paddingHorizontal: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  splitLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  daysBadge: { width: 64, height: 66, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  reminderButton: { minHeight: 44, borderWidth: 1, borderRadius: 12, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center' },
  featureTiles: { flexDirection: 'row', gap: 10 },
  featureTile: { flex: 1, minHeight: 150, borderRadius: 17, padding: 15, gap: 4, justifyContent: 'center' },
  shortcutGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  shortcut: { width: '22.5%', minHeight: 68, borderRadius: 13, borderWidth: 1, alignItems: 'center', justifyContent: 'center', gap: 3, paddingHorizontal: 3 },
  japCard: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  japRing: { width: 54, height: 54, borderWidth: 3, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  japButton: { borderRadius: 12, paddingVertical: 9, paddingHorizontal: 11 },
  eventCard: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 11 },
  dateBadge: { minWidth: 56, minHeight: 56, borderRadius: 14, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  dhamTile: { width: 176, borderWidth: 1, borderRadius: 16, overflow: 'hidden' },
  timelineRow: { flexDirection: 'row', gap: 11, alignItems: 'flex-start' },
  timelineDot: { width: 9, height: 9, borderRadius: 5, marginTop: 7 },
  savedLink: { minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
});
