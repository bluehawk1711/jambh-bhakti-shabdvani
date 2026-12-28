import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { AppHeader, AppText, Card, IconButton, Screen, SectionHeading } from '../../src/components/ui';
import { events, panchangSnapshot } from '../../src/content/data';
import { useThemeColors } from '../../src/theme';
import { showActionToast } from '../../src/feedback';

const weekDays = ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'];
const monthNames = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
const pad = (value: number) => String(value).padStart(2, '0');

export default function MelasScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const [month, setMonth] = useState({ year: 2026, month: 11 });
  const [selected, setSelected] = useState('2026-12-27');
  const daysInMonth = new Date(month.year, month.month + 1, 0).getDate();
  const offset = new Date(month.year, month.month, 1).getDay();
  const cells = useMemo(() => Array.from({ length: 42 }, (_, index) => {
    const day = index - offset + 1;
    return day < 1 || day > daysInMonth ? null : day;
  }), [daysInMonth, month.month, month.year, offset]);
  const selectedEvent = events.find((event) => event.date === selected);
  const selectedDate = new Date(`${selected}T12:00:00`);
  const moveMonth = (step: number) => {
    const next = new Date(month.year, month.month + step, 1);
    setMonth({ year: next.getFullYear(), month: next.getMonth() });
    showActionToast('कैलेंडर महीना बदला', `${monthNames[next.getMonth()]} ${next.getFullYear()}`, 'info');
  };
  const selectPanchangDate = () => {
    setMonth({ year: 2026, month: 11 });
    setSelected('2026-12-27');
    showActionToast('पंचांग की तारीख चुनी', '27 दिसंबर 2026 · बीकानेर', 'info');
  };

  return (
    <Screen contentStyle={{ gap: 14 }}>
      <AppHeader title="मेले और तिथि" back={false} right={<Pressable accessibilityRole="button" accessibilityLabel="उपलब्ध पंचांग की तारीख पर जाएँ" onPress={selectPanchangDate} style={[styles.today, { backgroundColor: colors.tint }]}><AppText size={13} bold color={colors.primary}>पंचांग</AppText></Pressable>} />
      <Card style={{ padding: 12, gap: 10 }}>
        <View style={styles.monthBar}>
          <IconButton icon={ChevronLeft} label="पिछला महीना" onPress={() => moveMonth(-1)} />
          <AppText size={20} bold>{monthNames[month.month]} {month.year}</AppText>
          <IconButton icon={ChevronRight} label="अगला महीना" onPress={() => moveMonth(1)} />
        </View>
        <View style={styles.calendarGrid}>
          {weekDays.map((day) => <View key={day} style={styles.calendarCell}><AppText size={12} color={colors.muted}>{day}</AppText></View>)}
          {cells.map((day, index) => {
            if (day === null) return <View key={`empty-${index}`} style={styles.calendarCell} />;
            const iso = `${month.year}-${pad(month.month + 1)}-${pad(day)}`;
            const event = events.find((item) => item.date === iso);
            const hasPanchang = iso === panchangSnapshot.date;
            const isSelected = selected === iso;
            return (
              <Pressable key={iso} accessibilityRole="button" accessibilityLabel={`${day} ${monthNames[month.month]} ${event ? `, ${event.title}` : ''}`} accessibilityState={{ selected: isSelected }} onPress={() => {
                setSelected(iso);
                showActionToast('तारीख चुनी गई', event?.title ?? (hasPanchang ? 'इस तारीख का पंचांग उपलब्ध है।' : 'इस तारीख का अतिरिक्त डेटा उपलब्ध नहीं है।'), 'info');
              }} style={[styles.calendarCell, hasPanchang && !isSelected && { borderWidth: 1, borderColor: colors.accent, borderRadius: 11 }, isSelected && { backgroundColor: colors.primary, borderRadius: 11 }]}>
                <AppText size={13} bold={isSelected} color={isSelected ? colors.onPrimary : colors.ink}>{day}</AppText>
                <AppText size={9} color={isSelected ? colors.onPrimary : event ? colors.amberText : colors.muted} numberOfLines={1}>{hasPanchang ? 'चतुर्थी' : event ? 'मेला' : ''}</AppText>
                {event ? <View style={[styles.dot, { backgroundColor: isSelected ? '#F5C767' : colors.accent }]} /> : null}
              </Pressable>
            );
          })}
        </View>
        <View style={[styles.legend, { borderTopColor: colors.divider }]}>
          <View style={styles.legendItem}><View style={[styles.dot, { backgroundColor: colors.primary }]} /><AppText size={11} color={colors.muted}>चयनित</AppText></View>
          <View style={styles.legendItem}><View style={[styles.dot, { backgroundColor: colors.accent }]} /><AppText size={11} color={colors.muted}>पंचांग</AppText></View>
          <View style={styles.legendItem}><View style={[styles.dot, { backgroundColor: colors.sage }]} /><AppText size={11} color={colors.muted}>मेला</AppText></View>
          <AppText size={11} color={colors.muted}>तिथि डेटा सीमित</AppText>
        </View>
      </Card>
      <Card tone="tint">
        <AppText size={16} bold>{selectedEvent?.title ?? (selected === panchangSnapshot.date ? `${selectedDate.getDate()} दिसंबर · ${panchangSnapshot.paksha}, ${panchangSnapshot.tithi}` : `${selectedDate.getDate()} ${monthNames[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`)}</AppText>
        <AppText size={13} color={colors.muted}>{selectedEvent?.detail ?? (selected === panchangSnapshot.date ? 'पौष कृष्ण पक्ष · बीकानेर' : 'इस तारीख का पंचांग और मेला विवरण उपलब्ध नहीं है।')}</AppText>
      </Card>
      <SectionHeading title="आने वाले सभी मेले" />
      {events.map((event) => (
        <Pressable key={event.id} onPress={() => router.push(`/melas/${event.id}`)} accessibilityRole="button">
          <Card style={styles.eventCard}>
            <View style={[styles.eventDate, { backgroundColor: colors.tint }]}><AppText size={16} serif bold color={colors.primary}>{event.dateLabel.split(' ')[0]}</AppText><AppText size={10} color={colors.muted}>{event.dateLabel.split(' ').slice(1).join(' ')}</AppText></View>
            <View style={{ flex: 1, minWidth: 0 }}><AppText size={15} bold>{event.title}</AppText>{event.place ? <AppText size={12} color={colors.muted}>{event.place}</AppText> : null}</View>
            <ChevronRight size={18} color={colors.muted} />
          </Card>
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  today: { paddingHorizontal: 12, paddingVertical: 9, borderRadius: 18 },
  monthBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  calendarCell: { width: '14.2857%', minHeight: 48, paddingVertical: 2, alignItems: 'center', justifyContent: 'center', gap: 0 },
  dot: { width: 4, height: 4, borderRadius: 3 },
  legend: { borderTopWidth: 1, flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap', paddingTop: 8 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  eventCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10 },
  eventDate: { minWidth: 62, height: 58, borderRadius: 13, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 },
});
