import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { CalendarDays, ChevronRight, Landmark, MapPin, Menu, Moon, Search, X, type LucideIcon } from 'lucide-react-native';
import { AnimatedSegmentedControl, AppHeader, AppText, BottomNav, Card, IconButton, Screen, SearchField, SectionHeading } from '../src/components/ui';
import { DailyPanchang } from '../src/components/daily-panchang';
import { dateKey, MonthCalendar } from '../src/components/month-calendar';
import { events, panchangSnapshot } from '../src/content/data';
import { useAppStore } from '../src/store';
import { useThemeColors } from '../src/theme';
import { showActionToast } from '../src/feedback';
import { AdBanner } from '../src/components/ad-banner';

const hindiDigits = new Intl.NumberFormat('hi-IN-u-nu-deva', { useGrouping: false });
const panchangViews = [
  { value: 'monthly', label: 'मासिक' },
  { value: 'amavasya', label: 'अमावस्या' },
  { value: 'melas', label: 'पर्व व मेले' },
];
type PanchangEvent = (typeof events)[number];

function eventIcon(event: PanchangEvent): LucideIcon {
  if (event.kind === 'अमावस्या') return Moon;
  if (event.kind === 'मेला') return Landmark;
  return CalendarDays;
}

function EventCard({ event, index, onPress }: { event: PanchangEvent; index: number; onPress: () => void }) {
  const colors = useThemeColors();
  const toneIndex = index % 4;
  const solid = toneIndex === 0;
  const background = [colors.primary, colors.accentTint, colors.surface, colors.sageTint][toneIndex];
  const titleColor = solid ? colors.onPrimary : colors.ink;
  const detailColor = solid ? colors.onPrimary : colors.muted;
  const labelColor = solid ? colors.onPrimary : colors.primary;
  const iconBackground = solid ? colors.accentTint : toneIndex === 1 ? colors.surface : colors.sageTint;
  const Icon = eventIcon(event);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${event.title}, ${event.dateLabel} — विवरण देखें`}
      onPress={onPress}
      style={({ pressed }) => [{ opacity: pressed ? 0.86 : 1, transform: [{ scale: pressed ? 0.99 : 1 }] }]}
    >
      <View
        style={[
          styles.eventCard,
          { backgroundColor: background, borderColor: colors.divider, borderWidth: solid ? 0 : 1 },
        ]}
      >
        <View style={styles.eventCopy}>
          <AppText size={11} bold color={labelColor}>{event.kind} • {event.dateLabel}</AppText>
          <AppText size={17} serif bold color={titleColor}>{event.title}</AppText>
          <AppText size={13} color={detailColor}>{event.detail}</AppText>
        </View>
        <View
          style={[
            styles.eventIcon,
            { backgroundColor: iconBackground, borderColor: colors.divider, borderWidth: toneIndex === 1 ? 1 : 0 },
          ]}
        >
          <Icon size={21} color={colors.primary} />
        </View>
      </View>
    </Pressable>
  );
}

export default function PanchangScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const city = useAppStore((state) => state.city);
  const { date: dateParam } = useLocalSearchParams<{ date?: string }>();
  const requestedDate = typeof dateParam === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateParam) &&
    dateKey(new Date(`${dateParam}T12:00:00`)) === dateParam ? dateParam : panchangSnapshot.date;
  const [date, setDate] = useState(requestedDate);
  useEffect(() => setDate(requestedDate), [requestedDate]);
  const [view, setView] = useState('monthly');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const filteredEvents = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase('hi-IN');
    if (!needle) return events;
    return events.filter((event) => `${event.title} ${event.kind} ${event.dateLabel} ${event.place} ${event.detail}`.toLocaleLowerCase('hi-IN').includes(needle));
  }, [query]);
  const amavasyaEvents = useMemo(
    () => filteredEvents.filter((event) => event.kind === 'अमावस्या' || event.title.includes('अमावस्या')),
    [filteredEvents],
  );
  const returnToAvailableDate = () => {
    setDate(panchangSnapshot.date);
    showActionToast('उपलब्ध पंचांग चुना', panchangSnapshot.dateLabel, 'info');
  };
  const toggleSearch = () => {
    const next = !searchOpen;
    setSearchOpen(next);
    if (!next) setQuery('');
    showActionToast(next ? 'पर्व खोजें' : 'खोज बंद हुई', next ? 'पर्व, मेला या स्थान लिखें।' : undefined, 'info');
  };

  return (
    <Screen
      contentStyle={styles.content}
      footer={<BottomNav />}
      mastheadTone="forest"
      masthead={
        <AppHeader
          variant="masthead"
          tone="forest"
          title="बिश्नोई पंचांग"
          subtitle="अमावस्या, पूर्णिमा एवं धार्मिक पर्व"
          back={false}
          right={
            <View style={styles.headerActions}>
              <IconButton
                icon={searchOpen ? X : Search}
                label={searchOpen ? 'खोज बंद करें' : 'पर्व खोजें'}
                tone="forestAction"
                onPress={toggleSearch}
              />
              <IconButton icon={Menu} label="सम्पूर्ण मेन्यू" tone="forestLight" onPress={() => router.push('/menu')} />
            </View>
          }
          meta={
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`शहर बदलें, ${city}`}
              onPress={() => router.push('/settings')}
              style={({ pressed }) => [styles.cityPill, { backgroundColor: colors.sage, opacity: pressed ? 0.75 : 1 }]}
            >
              <MapPin size={13} color={colors.forestOnAccent} />
              <AppText size={12} bold color={colors.forestOnAccent}>{city}</AppText>
            </Pressable>
          }
          feature={
            <View style={styles.samvatBlock}>
              <AppText size={11} color={colors.forestMuted} style={styles.right}>विक्रम संवत्</AppText>
              <AppText size={22} serif bold color={colors.forestText} style={styles.right}>{hindiDigits.format(Number(panchangSnapshot.samvat))}</AppText>
            </View>
          }
          toolbar={
            <AnimatedSegmentedControl label="पंचांग दृश्य" tone="forest" value={view} onChange={setView} options={panchangViews} />
          }
        />
      }
    >
      {searchOpen ? (
        <SearchField
          value={query}
          onChangeText={setQuery}
          placeholder="पर्व, मेला या स्थान खोजें…"
          accessibilityLabel="पर्व, मेला या स्थान खोजें"
          autoFocus
          onSubmitEditing={() => showActionToast(query.trim() ? `${hindiDigits.format(filteredEvents.length)} पर्व मिले` : 'कोई पर्व या स्थान लिखें', undefined, 'info')}
        />
      ) : null}

      {view === 'monthly' ? (
        <>
          <MonthCalendar value={date} onChange={setDate} />
          <DailyPanchang date={date} onReset={returnToAvailableDate} />
        </>
      ) : null}

      {view === 'amavasya' ? (
        <>
          <Card tone="tint" style={styles.introCard}>
            <AppText size={16} bold>प्रमुख अमावस्या व्रत तिथियां</AppText>
            <AppText size={13} color={colors.muted}>प्रत्येक अमावस्या को उपवास, प्रातः हवन एवं विष्णु नाम जप विशेष फलदायी है।</AppText>
          </Card>
          {amavasyaEvents.length ? (
            <Card style={styles.amavasyaList}>
              {amavasyaEvents.map((event, index) => (
                <Pressable
                  key={event.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${event.title}, ${event.dateLabel} — विवरण देखें`}
                  onPress={() => router.push(`/melas/${event.id}`)}
                  style={({ pressed }) => [styles.amavasyaRow, index > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.divider }, { opacity: pressed ? 0.78 : 1 }]}
                >
                  <View style={styles.eventCopy}>
                    <AppText size={15} bold>{event.title}</AppText>
                    <AppText size={12} color={colors.muted}>{event.dateLabel}{event.place ? ` · ${event.place}` : ` · ${city}`}</AppText>
                    <AppText size={12} color={colors.muted}>{event.detail}</AppText>
                  </View>
                  <ChevronRight size={18} color={colors.primary} />
                </Pressable>
              ))}
            </Card>
          ) : (
            <Card style={styles.empty}>
              <AppText size={15} bold>कोई अमावस्या तिथि नहीं मिली</AppText>
              <AppText size={13} color={colors.muted}>खोज बदलें या दूसरा नाम लिखें।</AppText>
            </Card>
          )}
        </>
      ) : (
        <>
          <SectionHeading title="आगामी पर्व एवं तिथियां" />
          {filteredEvents.length ? (
            filteredEvents.map((event, index) => (
              <EventCard key={event.id} event={event} index={index} onPress={() => router.push(`/melas/${event.id}`)} />
            ))
          ) : (
            <Card style={styles.empty}>
              <AppText size={15} bold>कोई पर्व नहीं मिला</AppText>
              <AppText size={13} color={colors.muted}>दूसरा नाम, महीना या स्थान खोजें।</AppText>
            </Card>
          )}
        </>
      )}
      <AdBanner placement="panchang" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 14, gap: 16 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cityPill: { minHeight: 44, borderRadius: 22, flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12, marginTop: 2 },
  samvatBlock: { alignItems: 'flex-end', flexShrink: 0, gap: 1 },
  right: { textAlign: 'right' },
  introCard: { gap: 5 },
  amavasyaList: { padding: 0, gap: 0, overflow: 'hidden' },
  amavasyaRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, minHeight: 64 },
  eventCard: { borderRadius: 18, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 },
  eventCopy: { flex: 1, minWidth: 0, gap: 3 },
  eventIcon: { width: 44, height: 44, flexShrink: 0, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  empty: { minHeight: 120, alignItems: 'center', justifyContent: 'center' },
});
