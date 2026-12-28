import { useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Bell, BookOpen, CalendarDays, Flame, Heart, Landmark, ListChecks, MapPin, Search, Sparkles, UserRound } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppText, Card, IconButton, Screen, SectionHeading } from '../../src/components/ui';
import { DhamIllustration } from '../../src/components/dham-illustration';
import { dhams, events, panchangSnapshot, rules, sabads } from '../../src/content/data';
import { useAppStore } from '../../src/store';
import { useThemeColors } from '../../src/theme';
import { MoonPhaseBadge } from '../../src/components/moon-phase-badge';
import { showActionToast } from '../../src/feedback';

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

const journey = [
  { year: '1508', title: 'अवतार', detail: 'भादो वदी 8, पीपासर' },
  { year: '1542', title: 'पंथ स्थापना', detail: 'कार्तिक वदी 8, समराथल' },
  { year: '1593', title: 'निर्वाण', detail: 'मिगसर वदी 9, लालासर' },
];

function daysFromSampleDate(date: string) {
  const toUtcDay = (value: string) => {
    const [year, month, day] = value.split('-').map(Number);
    return Date.UTC(year, month - 1, day);
  };
  return Math.round((toUtcDay(date) - toUtcDay(panchangSnapshot.date)) / 86_400_000);
}

export default function HomeScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const city = useAppStore((state) => state.city);
  const japCount = useAppStore((state) => state.japCount);
  const malaCount = useAppStore((state) => state.malaCount);
  const [todayRule, setTodayRule] = useState(22);
  const [todaySabad, setTodaySabad] = useState(5);
  const reminder = useAppStore((state) => state.reminders['paush-amavasya'] ?? false);
  const setReminder = useAppStore((state) => state.setReminder);
  const sabad = sabads[todaySabad - 1];
  const rule = rules[todayRule - 1];

  const toggleReminder = () => {
    const next = !reminder;
    setReminder('paush-amavasya', next);
    showActionToast(next ? 'याद रखने की पसंद सहेजी गई' : 'याद रखने की पसंद हटाई गई', 'डेमो में वास्तविक सूचना शेड्यूल नहीं होती।');
  };

  return (
    <Screen contentStyle={{ paddingTop: 4, gap: 18 }}>
      <View style={styles.topBar}>
        <View style={{ flex: 1 }}>
          <AppText size={22} bold>जम्भ भक्ति</AppText>
          <AppText size={13} color={colors.muted}>निवण प्रणाम</AppText>
        </View>
        <Pressable onPress={() => router.push('/settings')} accessibilityRole="button" accessibilityLabel={`शहर ${city} बदलें`} style={[styles.cityPill, { backgroundColor: colors.tint }]}>
          <MapPin size={15} color={colors.primary} /><AppText size={12} bold color={colors.primary} style={styles.cityLabel}>{city}</AppText>
        </Pressable>
        <IconButton icon={Search} label="खोजें" onPress={() => router.push('/search')} />
        <IconButton icon={Bell} label="सूचना इतिहास" onPress={() => router.push('/notifications')} />
      </View>

      <Pressable onPress={() => router.push('/panchang')} accessibilityRole="button" accessibilityLabel="पूरा नमूना पंचांग खोलें">
        <View style={styles.tithiHero}>
          <Image
            pointerEvents="none"
            source={require('../../assets/images/tithi-hero-reference.png')}
            resizeMode="cover"
            style={[StyleSheet.absoluteFill, styles.tithiHeroImage]}
          />
          <LinearGradient
            pointerEvents="none"
            colors={['#0B2E26', 'rgba(11, 46, 38, 0.85)', 'rgba(11, 46, 38, 0)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.heroTop}>
            <AppText size={14} bold color="#F5C767">आज की तिथि</AppText>
            <View style={styles.sampleTag}><AppText size={12} bold color="#F5C767">नमूना · 27 दिसंबर 2026</AppText></View>
          </View>
          <View style={styles.heroMain}>
            <View style={styles.tithiCopy}>
              <AppText size={15} color="#F2EDE2">{panchangSnapshot.paksha}</AppText>
              <AppText size={42} serif bold color="#FFFFFF">{panchangSnapshot.tithi}</AppText>
              <AppText size={14} bold color="#F5C767">{panchangSnapshot.tithiUntil} तक, फिर {panchangSnapshot.nextTithi}</AppText>
            </View>
            <MoonPhaseBadge paksha={panchangSnapshot.paksha} tithi={panchangSnapshot.tithi} />
          </View>
          <View style={styles.heroFooter}>
            <AppText size={13} color="#FFFFFF">रविवार, 27 दिसंबर 2026</AppText>
            <AppText size={12} color="#D8E0D7">विक्रम संवत 2083 · {city}</AppText>
          </View>
        </View>
        <View style={[styles.panchangFacts, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
          <View style={styles.fact}><AppText size={12} color={colors.amberText}>सूर्योदय</AppText><AppText size={15} bold>{panchangSnapshot.sunrise}</AppText></View>
          <View style={styles.fact}><AppText size={12} color={colors.amberText}>सूर्यास्त</AppText><AppText size={15} bold>{panchangSnapshot.sunset}</AppText></View>
          <View style={styles.fact}><AppText size={12} color={colors.amberText}>नक्षत्र</AppText><AppText size={15} bold>{panchangSnapshot.nakshatra}</AppText></View>
        </View>
        <View style={[styles.panchangLink, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
          <AppText size={13} color={colors.muted} style={styles.panchangLinkText}>राहुकाल {panchangSnapshot.rahukaal}</AppText>
          <AppText size={14} bold color={colors.primary} style={[styles.panchangLinkText, styles.panchangLinkAction]}>पूरा पंचांग  ›</AppText>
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
      </Card>

      <Card tone="tint" style={{ padding: 18 }}>
        <View style={styles.splitLine}>
          <AppText size={13} bold color={colors.primary}>आज का सबद</AppText>
          <AppText size={12} color={colors.muted}>सबद {todaySabad} / 120</AppText>
        </View>
        <AppText size={22} serif bold>{sabad.title}</AppText>
        <AppText size={14} color={colors.muted}>गुरु जम्भेश्वर भगवान की वाणी</AppText>
        <View style={styles.sabadActions}>
          <Pressable accessibilityRole="button" onPress={() => router.push(`/shabdvani/${todaySabad}`)} style={[styles.sabadPrimary, { backgroundColor: colors.primary }]}>
            <AppText size={14} bold color={colors.onPrimary}>पूरा सबद पढ़ें</AppText>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={() => {
            const next = todaySabad === 120 ? 1 : todaySabad + 1;
            setTodaySabad(next);
            showActionToast('आज का सबद बदला', `सबद ${next}`, 'info');
          }} style={[styles.sabadSecondary, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
            <AppText size={14} bold color={colors.primary}>अगला</AppText>
          </Pressable>
        </View>
      </Card>

      <SectionHeading title="जाम्भोजी का सब कुछ" />
      <View style={styles.featureTiles}>
        <Pressable onPress={() => router.push('/(tabs)/shabdvani')} style={[styles.featureTile, { backgroundColor: colors.forest }] }>
          <View style={styles.featureTileTop}><BookOpen size={23} color={colors.gold} /><AppText size={12} bold color={colors.gold}>120</AppText></View>
          <View style={styles.featureTileCopy}><AppText size={19} bold color="#FFFFFF">शब्दवाणी</AppText><AppText size={12} color="#DDE4DF">मूल पाठ एवं भावार्थ</AppText></View>
        </Pressable>
        <Pressable onPress={() => router.push('/(tabs)/niyam')} style={[styles.featureTile, { backgroundColor: colors.surface, borderColor: colors.divider, borderWidth: 1 }]}>
          <View style={styles.featureTileTop}><ListChecks size={23} color={colors.primary} /><AppText size={12} bold color={colors.primary}>29</AppText></View>
          <View style={styles.featureTileCopy}><AppText size={19} bold>उनतीस नियम</AppText><AppText size={12} color={colors.muted}>अर्थ के साथ</AppText></View>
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
          <View style={{ flex: 1, minWidth: 0 }}><AppText size={17} bold color={colors.gold}>विष्णु जप</AppText><AppText size={13} color="#FFFFFF">{japCount} / 108 · पूरी माला: {malaCount}</AppText></View>
          <View style={[styles.japButton, { backgroundColor: colors.gold }]}><AppText size={14} bold color={colors.forest}>जप करें</AppText></View>
        </Card>
      </Pressable>

      <Card>
        <View style={styles.splitLine}><AppText size={13} color={colors.muted}>आज का नियम</AppText><AppText size={12} color={colors.muted}>29 में से {todayRule}</AppText></View>
        <Pressable onPress={() => router.push(`/niyam/${todayRule}`)} accessibilityRole="button"><AppText size={19} serif bold>{todayRule}. {rule?.title}</AppText></Pressable>
        <View style={[styles.splitLine, { borderTopColor: colors.divider, borderTopWidth: 1, paddingTop: 8 }]}>
          <Pressable onPress={() => {
            const next = todayRule === 1 ? 29 : todayRule - 1;
            setTodayRule(next);
            showActionToast('आज का नियम बदला', `नियम ${next}`, 'info');
          }} accessibilityRole="button"><AppText size={13} color={colors.primary}>‹ पिछला</AppText></Pressable>
          <Pressable onPress={() => router.push('/(tabs)/niyam')} accessibilityRole="button"><AppText size={13} bold color={colors.primary}>सभी नियम</AppText></Pressable>
          <Pressable onPress={() => {
            const next = todayRule === 29 ? 1 : todayRule + 1;
            setTodayRule(next);
            showActionToast('आज का नियम बदला', `नियम ${next}`, 'info');
          }} accessibilityRole="button"><AppText size={13} color={colors.primary}>अगला ›</AppText></Pressable>
        </View>
      </Card>

      <SectionHeading title="आने वाले मेले और दिवस" action="सभी देखें" onAction={() => router.push('/(tabs)/melas')} />
      {events.slice(1, 5).map((event) => {
        const [day, month] = event.dateLabel.split(' ');
        return (
        <Pressable key={event.id} onPress={() => router.push(`/melas/${event.id}`)} accessibilityRole="button">
          <Card style={styles.eventCard}>
            <View style={[styles.dateBadge, { backgroundColor: colors.tint }]}><AppText size={17} serif bold color={colors.primary}>{day}</AppText><AppText size={11} color={colors.muted}>{month}</AppText></View>
            <View style={styles.eventCopy}><AppText size={15} bold>{event.title}</AppText><AppText size={12} color={colors.muted}>{event.place}</AppText></View>
            <AppText size={11} bold color={colors.amberText} style={styles.eventCountdown}>{daysFromSampleDate(event.date)} दिन बाद</AppText>
          </Card>
        </Pressable>
        );
      })}

      <SectionHeading title="धाम दर्शन" action="सभी देखें" onAction={() => router.push('/dham')} />
      <View style={styles.dhamGrid}>
        {dhams.slice(0, 2).map((dham) => (
          <Pressable key={dham.id} onPress={() => router.push(`/dham/${dham.id}`)} accessibilityRole="button" style={[styles.dhamTile, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
            <DhamIllustration id={dham.id} height={126} />
            <View style={{ padding: 11, gap: 2 }}><AppText size={14} bold>{dham.name}</AppText><AppText size={12} color={colors.muted}>{dham.subtitle}</AppText></View>
          </Pressable>
        ))}
      </View>

      <Card>
        <View style={styles.splitLine}><AppText size={20} serif bold>जीवन यात्रा</AppText><Pressable onPress={() => router.push('/biography')} accessibilityRole="button"><AppText size={13} bold color={colors.primary}>पूरी जीवनी</AppText></Pressable></View>
        <View style={[styles.timeline, { borderLeftColor: colors.divider }]}>
          {journey.map((item) => (
            <View key={item.year} style={styles.timelineEntry}>
              <AppText size={12} color={colors.amberText}>{item.year} (विक्रम संवत)</AppText>
              <AppText size={15} bold>{item.title}</AppText>
              <AppText size={13} color={colors.muted}>{item.detail}</AppText>
            </View>
          ))}
        </View>
        <AppText size={12} color={colors.muted}>सभी वर्ष विक्रम संवत में</AppText>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: { width: '100%', minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: 4 },
  cityPill: { minHeight: 40, maxWidth: 108, flexShrink: 1, borderRadius: 22, paddingHorizontal: 9, paddingVertical: 6, flexDirection: 'row', alignItems: 'center', gap: 4 },
  cityLabel: { flexShrink: 1, minWidth: 0, textAlign: 'center' },
  tithiHero: { overflow: 'hidden', minHeight: 218, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 18, gap: 6, justifyContent: 'flex-start', backgroundColor: '#0B2E26' },
  tithiHeroImage: { opacity: 0.55 },
  heroTop: { minWidth: 0, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 6, marginBottom: 3 },
  heroMain: { minHeight: 132, minWidth: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 7 },
  tithiCopy: { flex: 1, minWidth: 0, gap: 1 },
  sampleTag: { maxWidth: '100%', flexShrink: 1, borderWidth: 1, borderColor: '#997B43', borderRadius: 14, paddingHorizontal: 8, paddingVertical: 4, backgroundColor: '#163D31CC' },
  heroFooter: { borderTopWidth: 1, borderTopColor: '#FFFFFF2B', marginTop: 3, paddingTop: 6, gap: 1 },
  panchangFacts: { flexDirection: 'row', justifyContent: 'space-around', gap: 8, paddingHorizontal: 12, paddingVertical: 11, borderWidth: 1, borderTopWidth: 0 },
  fact: { flex: 1, minWidth: 0, gap: 2 },
  panchangLink: { minHeight: 42, borderWidth: 1, borderTopWidth: 0, borderBottomLeftRadius: 18, borderBottomRightRadius: 18, paddingHorizontal: 14, paddingVertical: 6, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 4 },
  panchangLinkText: { flexShrink: 1, minWidth: 0 },
  panchangLinkAction: { textAlign: 'right' },
  splitLine: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 },
  daysBadge: { width: 68, minHeight: 66, borderRadius: 14, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4, paddingVertical: 6 },
  reminderButton: { minHeight: 44, borderWidth: 1, borderRadius: 12, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center' },
  sabadActions: { flexDirection: 'row', gap: 8 },
  sabadPrimary: { flex: 1, minHeight: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12 },
  sabadSecondary: { minWidth: 70, minHeight: 44, borderWidth: 1, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 14 },
  featureTiles: { flexDirection: 'row', gap: 12 },
  featureTile: { flex: 1, minHeight: 120, borderRadius: 16, padding: 16, justifyContent: 'space-between' },
  featureTileTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  featureTileCopy: { gap: 2 },
  shortcutGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  shortcut: { width: '22%', minHeight: 68, borderRadius: 13, borderWidth: 1, alignItems: 'center', justifyContent: 'center', gap: 3, paddingHorizontal: 3 },
  japCard: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  japRing: { width: 54, height: 54, borderWidth: 3, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  japButton: { borderRadius: 12, paddingVertical: 9, paddingHorizontal: 11 },
  eventCard: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 11 },
  eventCopy: { flex: 1, minWidth: 0, gap: 2 },
  eventCountdown: { maxWidth: 65, flexShrink: 1, textAlign: 'right' },
  dateBadge: { minWidth: 56, minHeight: 56, borderRadius: 14, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  dhamGrid: { flexDirection: 'row', gap: 12 },
  dhamTile: { flex: 1, borderWidth: 1, borderRadius: 16, overflow: 'hidden' },
  timeline: { borderLeftWidth: 2, paddingLeft: 16, marginLeft: 3, gap: 10 },
  timelineEntry: { gap: 1 },
});
