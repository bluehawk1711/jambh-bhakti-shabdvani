import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { CalendarDays, ChevronRight } from 'lucide-react-native';
import { AppHeader, AppText, Card, Screen, SectionHeading } from '../../src/components/ui';
import { MonthCalendar, dateTitle } from '../../src/components/month-calendar';
import { events, panchangSnapshot } from '../../src/content/data';
import { useThemeColors } from '../../src/theme';

export default function MelasScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const [selected, setSelected] = useState(panchangSnapshot.date);
  const selectedEvent = events.find((event) => event.date === selected);
  const selectedIsPanchang = selected === panchangSnapshot.date;

  return (
    <Screen contentStyle={styles.content}>
      <AppHeader title="मेले और तिथियाँ" subtitle="दर्ज तिथियाँ और आयोजन" back={false} right={(
        <Pressable accessibilityRole="button" accessibilityLabel="पंचांग खोलें" onPress={() => router.push('/panchang')} style={[styles.panchangButton, { backgroundColor: colors.tint }]}>
          <CalendarDays size={16} color={colors.primary} /><AppText size={12} bold color={colors.primary}>पंचांग</AppText>
        </Pressable>
      )} />
      <MonthCalendar value={selected} onChange={setSelected} />
      <AppText size={11} bold color={colors.primary}>चुनी हुई तारीख</AppText>
      <Pressable accessibilityRole="button" accessibilityLabel={selectedEvent ? `${selectedEvent.title} का विवरण खोलें` : selectedIsPanchang ? 'इस तारीख का पंचांग खोलें' : `${dateTitle(selected)} की जानकारी`} disabled={!selectedEvent && !selectedIsPanchang} onPress={() => selectedEvent ? router.push(`/melas/${selectedEvent.id}`) : router.push('/panchang')}>
        <Card tone={selectedEvent || selectedIsPanchang ? 'tint' : 'surface'} style={styles.selectedCard}>
          <View style={[styles.selectedIcon, { backgroundColor: colors.background }]}><CalendarDays size={20} color={colors.primary} /></View>
          <View style={styles.selectedCopy}>
            <AppText size={11} color={colors.muted}>{dateTitle(selected)}</AppText>
            <AppText size={16} bold>{selectedEvent?.title ?? (selectedIsPanchang ? `${panchangSnapshot.paksha} · ${panchangSnapshot.tithi}` : 'इस तारीख की जानकारी उपलब्ध नहीं')}</AppText>
            <AppText size={12} color={colors.muted}>{selectedEvent?.detail ?? (selectedIsPanchang ? `सूर्योदय ${panchangSnapshot.sunrise} · सूर्यास्त ${panchangSnapshot.sunset}` : 'कैलेंडर में दर्ज आयोजन चुनें या पंचांग देखें।')}</AppText>
          </View>
          {selectedEvent || selectedIsPanchang ? <ChevronRight size={18} color={colors.primary} /> : null}
        </Card>
      </Pressable>

      <SectionHeading title="दर्ज मेले और दिवस" />
      <Card style={styles.eventList}>
      {events.map((event, index) => (
        <Pressable key={event.id} onPress={() => router.push(`/melas/${event.id}`)} accessibilityRole="button" accessibilityLabel={`${event.title}, ${event.dateLabel}`} style={[styles.eventCard, index > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.divider }]}>
            <View style={[styles.eventDate, { backgroundColor: colors.tint }]}>
              <AppText size={16} serif bold color={colors.primary}>{event.dateLabel.split(' ')[0]}</AppText>
              <AppText size={10} color={colors.muted}>{event.dateLabel.split(' ').slice(1).join(' ')}</AppText>
            </View>
            <View style={styles.eventCopy}><AppText size={15} bold>{event.title}</AppText><AppText size={12} color={colors.muted}>{event.place || 'तिथि विवरण'}</AppText></View>
            <ChevronRight size={18} color={colors.muted} />
        </Pressable>
      ))}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: 12 },
  panchangButton: { minHeight: 40, borderRadius: 20, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 11 },
  selectedCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, borderRadius: 20 },
  selectedIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  selectedCopy: { flex: 1, minWidth: 0, gap: 2 },
  eventList: { padding: 0, gap: 0, overflow: 'hidden', borderRadius: 20 },
  eventCard: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 12, minHeight: 76 },
  eventDate: { minWidth: 62, minHeight: 58, borderRadius: 13, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  eventCopy: { flex: 1, minWidth: 0, gap: 2 },
});
