import { useState } from 'react';
import { Image, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { ArrowRight, Bell, BookOpen, CalendarDays, ChevronRight, Flame, Heart, Landmark, ListChecks, MapPin, Menu, Search, Sparkles, UserRound } from 'lucide-react-native';
import { AppHeader, AppText, Card, IconButton, InlineAction, Screen, SectionHeading } from '../../src/components/ui';
import { BhajanAppLink } from '../../src/components/bhajan-app-link';
import { DhamIllustration } from '../../src/components/dham-illustration';
import { dhams, events, panchangSnapshot, rules, sabads } from '../../src/content/data';
import { useAppStore } from '../../src/store';
import { useThemeColors } from '../../src/theme';
import { PanchangBanner } from '../../src/components/panchang-banner';
import { PanchangWeek } from '../../src/components/panchang-week';
import { AdBanner } from '../../src/components/ad-banner';
import { dateTitle } from '../../src/components/month-calendar';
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
const menuRoute = '/menu' as Href;
const samvatLabel = new Intl.NumberFormat('hi-IN-u-nu-deva', { useGrouping: false }).format(Number(panchangSnapshot.samvat));

const journey = [
  { year: '1508', title: 'अवतार', detail: 'भादो वदी 8, पीपासर' },
  { year: '1542', title: 'पंथ स्थापना', detail: 'कार्तिक वदी 8, समराथल' },
  { year: '1593', title: 'निर्वाण', detail: 'मिगसर वदी 9, लालासर' },
];

export default function HomeScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const { width, fontScale } = useWindowDimensions();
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
    showActionToast(next ? 'याद रखने की पसंद सहेजी गई' : 'याद रखने की पसंद हटाई गई', 'वास्तविक सूचना शेड्यूल नहीं होती।');
  };

  return (
    <Screen contentStyle={{ paddingTop: 16, gap: 16 }} masthead={
      <AppHeader title="जय गुरु जम्भेश्वर भगवान" subtitle="जाम्भाणी वाणी एवं बिश्नोई संस्कृति" back={false} variant="masthead"
        brandSubtitle={`निवण प्रणाम · ${dateTitle(panchangSnapshot.date)}`}
        right={<View style={styles.headerControls}>
          <IconButton icon={Search} label="खोजें" onPress={() => router.push('/search')} tone="masthead" />
          <IconButton icon={Bell} label="सूचना इतिहास" onPress={() => router.push('/notifications')} tone="masthead" />
          <IconButton icon={Menu} label="सम्पूर्ण मेन्यू" onPress={() => router.push(menuRoute)} tone="mastheadAction" />
        </View>}
        meta={<Pressable accessibilityRole="button" onPress={() => router.push('/(tabs)/shabdvani')} style={({ pressed }) => [styles.welcomeAction, { backgroundColor: colors.heroAccent, opacity: pressed ? 0.76 : 1 }]}>
          <BookOpen size={16} color={colors.heroOnAccent} /><AppText size={13} bold color={colors.heroOnAccent}>शब्दवाणी पढ़ें</AppText>
        </Pressable>}
        feature={<Image source={require('../../assets/images/home-landscape.png')} style={[styles.welcomeImage, { borderColor: colors.heroAccent, width: fontScale > 1.3 ? 64 : width <= 340 ? 90 : 104 }]} accessible={false} />}
      />
    }>
      <View style={styles.calendarPreview}>
        <View style={styles.splitLine}>
          <AppText size={17} serif bold style={styles.ruleTitleCopy}>पंचांग · संवत {samvatLabel}</AppText>
          <Pressable onPress={() => router.push('/settings')} accessibilityRole="button" accessibilityLabel={`पसंदीदा शहर ${city} बदलें`} style={({ pressed }) => [styles.cityPill, { backgroundColor: colors.tint, borderColor: colors.divider, opacity: pressed ? 0.65 : 1 }]}>
            <MapPin size={14} color={colors.primary} /><AppText size={12} bold color={colors.primary} style={styles.cityLabel}>{city}</AppText>
          </Pressable>
        </View>
        <PanchangWeek />
      </View>
      <PanchangBanner />

      <SectionHeading title="मुख्य अनुभाग" action="सभी" onAction={() => router.push(menuRoute)} />
      <View style={styles.featureTiles}>
        <Pressable accessibilityRole="button" accessibilityLabel="शब्दवाणी खोलें" onPress={() => router.push('/(tabs)/shabdvani')} style={({ pressed }) => [styles.featureTile, { backgroundColor: colors.heroBackground, opacity: pressed ? 0.82 : 1 }]}>
          <View style={styles.featureTileTop}><BookOpen size={20} color={colors.heroAccent} /><AppText size={12} bold color={colors.heroAccent}>१२० सबद</AppText></View>
          <AppText size={18} serif bold color={colors.heroText}>शब्दवाणी</AppText>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="उनतीस नियम खोलें" onPress={() => router.push('/(tabs)/niyam')} style={({ pressed }) => [styles.featureTile, { backgroundColor: colors.forest, opacity: pressed ? 0.82 : 1 }]}>
          <View style={styles.featureTileTop}><ListChecks size={20} color={colors.heroAccent} /><AppText size={12} bold color={colors.heroAccent}>२९ नियम</AppText></View>
          <AppText size={18} serif bold color={colors.heroText}>बिश्नोई नियम</AppText>
        </Pressable>
      </View>
      <View style={styles.shortcutGrid}>
        {shortcuts.map(({ title, path, icon: Icon }) => (
          <Pressable key={title} accessibilityRole="button" accessibilityLabel={`${title} खोलें`} onPress={() => router.push(path as never)} style={({ pressed }) => [styles.shortcut, { backgroundColor: colors.surface, borderColor: colors.divider, opacity: pressed ? 0.72 : 1 }]}>
            <View style={[styles.shortcutIcon, { backgroundColor: colors.tint }]}><Icon size={20} color={colors.primary} /></View><AppText size={14} bold style={styles.shortcutLabel}>{title}</AppText>
          </Pressable>
        ))}
      </View>
      <BhajanAppLink />

      <Card style={styles.vratCard}>
        <View style={styles.vratTop}>
          <View style={styles.vratCopy}>
            <AppText size={20} serif bold>पौष अमावस्या व्रत</AppText>
            <AppText size={12} color={colors.muted}>शुरू: 6 जनवरी, रात 11:14</AppText>
            <AppText size={12} color={colors.muted}>समाप्ति: 8 जनवरी, रात 1:55</AppText>
          </View>
          <View style={[styles.vratDate, { backgroundColor: colors.tint }]}><CalendarDays size={16} color={colors.primary} /><AppText size={18} serif bold color={colors.primary}>6–8</AppText><AppText size={10} color={colors.muted}>जनवरी</AppText></View>
        </View>
        <Pressable accessibilityRole="button" accessibilityState={{ selected: reminder }} accessibilityLabel={reminder ? 'याद रखने की पसंद हटाएँ' : 'याद रखने की पसंद सहेजें'} onPress={toggleReminder} style={({ pressed }) => [styles.reminderButton, { backgroundColor: reminder ? colors.accentTint : colors.tint, borderColor: reminder ? colors.primary : colors.divider, opacity: pressed ? 0.72 : 1 }]}>
          <Bell size={17} color={colors.primary} /><AppText size={13} bold color={colors.primary}>{reminder ? 'याद रखने की पसंद सहेजी गई' : 'मुझे याद दिलाएँ'}</AppText>
        </Pressable>
      </Card>

      <Card tone="tint" style={styles.sabadCard}>
        <View style={styles.splitLine}>
          <AppText size={13} bold color={colors.primary}>सबद {todaySabad} / 120</AppText>
        </View>
        <AppText size={22} serif bold>{sabad.title}</AppText>
        <View style={styles.sabadActions}>
          <Pressable accessibilityRole="button" accessibilityLabel={`सबद ${todaySabad} खोलें`} onPress={() => router.push(`/shabdvani/${todaySabad}`)} style={({ pressed }) => [styles.sabadPrimary, { backgroundColor: colors.primary, opacity: pressed ? 0.76 : 1 }]}>
            <AppText size={14} bold color={colors.onPrimary}>सबद खोलें</AppText><ArrowRight size={17} color={colors.onPrimary} />
          </Pressable>
          <Pressable accessibilityRole="button" onPress={() => {
            const next = todaySabad === 120 ? 1 : todaySabad + 1;
            setTodaySabad(next);
            showActionToast('सबद बदला', `सबद ${next}`, 'info');
          }} style={({ pressed }) => [styles.sabadSecondary, { backgroundColor: colors.surface, borderColor: colors.divider, opacity: pressed ? 0.72 : 1 }]}>
            <AppText size={14} bold color={colors.primary}>अगला</AppText><ChevronRight size={16} color={colors.primary} />
          </Pressable>
        </View>
      </Card>

      <Pressable onPress={() => router.push('/(tabs)/jap')} accessibilityRole="button" accessibilityLabel="विष्णु जप खोलें" style={({ pressed }) => ({ opacity: pressed ? 0.78 : 1 })}>
        <Card tone="forest" style={styles.japCard}>
          <View style={[styles.japRing, { borderColor: colors.forestMuted }]}><AppText size={20} serif bold color={colors.forestText}>{japCount}</AppText></View>
          <View style={{ flex: 1, minWidth: 0 }}><AppText size={17} bold color={colors.forestText}>विष्णु जप</AppText><AppText size={12} color={colors.forestMuted}>{japCount} / 108 · पूरी माला: {malaCount}</AppText></View>
          <View style={[styles.japButton, { backgroundColor: colors.heroAccent }]}><AppText size={13} bold color={colors.heroOnAccent}>जप करें</AppText></View>
        </Card>
      </Pressable>

      <Card>
        <View style={styles.splitLine}><View style={styles.sabadEyebrow}><ListChecks size={16} color={colors.primary} /><AppText size={13} bold color={colors.primary}>आज का नियम</AppText></View><AppText size={12} color={colors.muted}>29 में से {todayRule}</AppText></View>
        <Pressable onPress={() => router.push(`/niyam/${todayRule}`)} accessibilityRole="button" accessibilityLabel={`नियम ${todayRule} खोलें`} style={({ pressed }) => [styles.ruleTitle, { opacity: pressed ? 0.7 : 1 }]}><AppText size={19} serif bold style={styles.ruleTitleCopy}>{todayRule}. {rule?.title}</AppText><ChevronRight size={18} color={colors.primary} /></Pressable>
        <View style={[styles.ruleNav, { borderTopColor: colors.divider }]}>
          <Pressable onPress={() => {
            const next = todayRule === 1 ? 29 : todayRule - 1;
            setTodayRule(next);
            showActionToast('आज का नियम बदला', `नियम ${next}`, 'info');
          }} accessibilityRole="button" accessibilityLabel="पिछला नियम" style={({ pressed }) => [styles.ruleNavButton, { borderColor: colors.divider, opacity: pressed ? 0.65 : 1 }]}><AppText size={13} color={colors.primary}>‹ पिछला</AppText></Pressable>
          <Pressable onPress={() => router.push('/(tabs)/niyam')} accessibilityRole="button" accessibilityLabel="सभी नियम देखें" style={({ pressed }) => [styles.ruleNavMiddle, { backgroundColor: colors.accentTint, borderColor: colors.divider, opacity: pressed ? 0.65 : 1 }]}><AppText size={13} bold color={colors.primary}>सभी नियम</AppText><ChevronRight size={14} color={colors.primary} /></Pressable>
          <Pressable onPress={() => {
            const next = todayRule === 29 ? 1 : todayRule + 1;
            setTodayRule(next);
            showActionToast('आज का नियम बदला', `नियम ${next}`, 'info');
          }} accessibilityRole="button" accessibilityLabel="अगला नियम" style={({ pressed }) => [styles.ruleNavButton, { borderColor: colors.divider, opacity: pressed ? 0.65 : 1 }]}><AppText size={13} color={colors.primary}>अगला ›</AppText></Pressable>
        </View>
      </Card>

      <SectionHeading title="आने वाले मेले और दिवस" action="सभी देखें" onAction={() => router.push('/(tabs)/melas')} />
      <Card style={styles.eventList}>
        {events.slice(1, 5).map((event, index, list) => {
          const [day, month] = event.dateLabel.split(' ');
          return (
            <Pressable key={event.id} onPress={() => router.push(`/melas/${event.id}`)} accessibilityRole="button" accessibilityLabel={`${event.title} का विवरण खोलें`} style={({ pressed }) => [styles.eventRow, index < list.length - 1 && { borderBottomColor: colors.divider, borderBottomWidth: StyleSheet.hairlineWidth }, pressed && { backgroundColor: colors.tint }]}>
              <View style={[styles.dateBadge, { backgroundColor: colors.accentTint }]}><AppText size={16} serif bold color={colors.primary}>{day}</AppText><AppText size={10} color={colors.muted}>{month}</AppText></View>
              <View style={styles.eventCopy}><AppText size={15} bold>{event.title}</AppText>{event.place ? <AppText size={12} color={colors.muted}>{event.place}</AppText> : null}</View>
              <ChevronRight size={17} color={colors.muted} />
            </Pressable>
          );
        })}
      </Card>

      <SectionHeading title="धाम दर्शन" action="सभी देखें" onAction={() => router.push('/dham')} />
      <View style={styles.dhamGrid}>
        {dhams.slice(0, 2).map((dham) => (
          <Pressable key={dham.id} onPress={() => router.push(`/dham/${dham.id}`)} accessibilityRole="button" accessibilityLabel={`${dham.name} खोलें`} style={({ pressed }) => [styles.dhamTile, { backgroundColor: colors.surface, borderColor: colors.divider, opacity: pressed ? 0.76 : 1 }]}>
            <DhamIllustration id={dham.id} height={Math.round((Math.min(width, 430) - 44) * 0.375)} />
            <View style={styles.dhamCopy}><View style={styles.dhamTitle}><AppText size={14} bold style={styles.dhamName}>{dham.name}</AppText><ChevronRight size={16} color={colors.primary} /></View><AppText size={12} color={colors.muted}>{dham.subtitle}{dham.place ? ` · ${dham.place}` : ''}</AppText></View>
          </Pressable>
        ))}
      </View>

      <Card>
        <View style={styles.splitLine}><AppText size={20} serif bold>जीवन यात्रा</AppText><InlineAction label="पूरी जीवनी" onPress={() => router.push('/biography')} /></View>
        <View style={[styles.timeline, { borderLeftColor: colors.divider }]}>
          {journey.map((item) => (
            <View key={item.year} style={styles.timelineEntry}>
              <View style={[styles.timelineDot, { backgroundColor: colors.primary, borderColor: colors.surface }]} />
              <AppText size={12} color={colors.amberText}>{item.year} (विक्रम संवत)</AppText>
              <AppText size={15} bold>{item.title}</AppText>
              <AppText size={13} color={colors.muted}>{item.detail}</AppText>
            </View>
          ))}
        </View>
        <AppText size={12} color={colors.muted}>सभी वर्ष विक्रम संवत में</AppText>
      </Card>
      <AdBanner placement="home" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerControls: { flexDirection: 'row', gap: 4 },
  welcomeAction: { minHeight: 44, borderRadius: 24, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 7 },
  welcomeImage: { height: 124, borderRadius: 16, borderWidth: StyleSheet.hairlineWidth, flexShrink: 0 },
  calendarPreview: { gap: 6 },
  cityPill: { minHeight: 44, maxWidth: 180, flexShrink: 1, borderRadius: 22, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 6, flexDirection: 'row', alignItems: 'center', gap: 4 },
  cityLabel: { flexShrink: 1, minWidth: 0, textAlign: 'center' },
  splitLine: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 },
  vratCard: { padding: 16, gap: 14 },
  vratTop: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  vratCopy: { flex: 1, minWidth: 0, gap: 2 },
  vratDate: { width: 76, minHeight: 76, borderRadius: 16, alignItems: 'center', justifyContent: 'center', padding: 5 },
  reminderButton: { minHeight: 44, borderWidth: 1, borderRadius: 13, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 6 },
  sabadCard: { padding: 18, gap: 15 },
  sabadEyebrow: { flexDirection: 'row', alignItems: 'center', gap: 6, minWidth: 0, flexShrink: 1 },
  sabadActions: { flexDirection: 'row', gap: 8 },
  sabadPrimary: { flex: 1, minHeight: 44, borderRadius: 12, flexDirection: 'row', gap: 7, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12 },
  sabadSecondary: { minWidth: 72, minHeight: 44, borderWidth: 1, borderRadius: 12, flexDirection: 'row', gap: 2, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10 },
  featureTiles: { flexDirection: 'row', gap: 12 },
  featureTile: { flex: 1, minWidth: 0, minHeight: 96, borderRadius: 15, padding: 13, justifyContent: 'space-between', gap: 8 },
  featureTileTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 6 },
  shortcutGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  shortcut: { width: '48%', minHeight: 68, borderRadius: 13, borderWidth: 1, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 9, paddingVertical: 8 },
  shortcutIcon: { width: 38, height: 38, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  shortcutLabel: { flex: 1, minWidth: 0 },
  japCard: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 14 },
  japRing: { width: 54, height: 54, borderWidth: 3, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  japButton: { minHeight: 44, borderRadius: 12, paddingVertical: 8, paddingHorizontal: 10, justifyContent: 'center' },
  ruleTitle: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 8 },
  ruleTitleCopy: { flex: 1, minWidth: 0 },
  ruleNav: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 10, flexDirection: 'row', alignItems: 'center', gap: 6 },
  ruleNavButton: { flex: 1, minWidth: 0, minHeight: 44, borderWidth: 1, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 2 },
  ruleNavMiddle: { flex: 1, minWidth: 0, minHeight: 44, borderWidth: 1, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 2, paddingHorizontal: 4 },
  eventList: { padding: 0, gap: 0, overflow: 'hidden', borderRadius: 18 },
  eventRow: { minHeight: 68, paddingHorizontal: 12, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', gap: 11 },
  eventCopy: { flex: 1, minWidth: 0, gap: 1 },
  dateBadge: { minWidth: 56, minHeight: 56, borderRadius: 14, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  dhamGrid: { flexDirection: 'row', gap: 12 },
  dhamTile: { flex: 1, minWidth: 0, borderWidth: 1, borderRadius: 16, overflow: 'hidden' },
  dhamCopy: { padding: 11, gap: 2 },
  dhamTitle: { flexDirection: 'row', alignItems: 'flex-start', gap: 3 },
  dhamName: { flex: 1, minWidth: 0 },
  timeline: { borderLeftWidth: 2, paddingLeft: 16, marginLeft: 3, gap: 10 },
  timelineEntry: { position: 'relative', gap: 1, paddingBottom: 2 },
  timelineDot: { position: 'absolute', left: -23, top: 8, width: 10, height: 10, borderRadius: 5, borderWidth: 2 },
});
