import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { BottomSheet } from 'panelui-native/components/bottom-sheet';
import Animated, { interpolateColor, ReduceMotion, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { AppText, Card, IconButton, SheetHeading } from './ui';
import { events, panchangSnapshot } from '../content/data';
import { useThemeColors } from '../theme';
import { showActionToast } from '../feedback';

export const calendarMonths = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
const weekDays = ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'];
export const dateKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
export const dateTitle = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export function MonthCalendar({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const colors = useThemeColors();
  const [visible, setVisible] = useState(new Date(`${value}T12:00:00`));
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerYear, setPickerYear] = useState(visible.getFullYear());
  useEffect(() => setVisible(new Date(`${value}T12:00:00`)), [value]);
  const year = visible.getFullYear();
  const month = visible.getMonth();
  const offset = new Date(year, month, 1).getDay();
  const count = new Date(year, month + 1, 0).getDate();
  const cells = Array.from({ length: Math.ceil((offset + count) / 7) * 7 }, (_, index) => index - offset + 1);
  const move = (amount: number) => {
    const next = new Date(year, month + amount, 1);
    setVisible(next);
    showActionToast('महीना बदला', `${calendarMonths[next.getMonth()]} ${next.getFullYear()}`, 'info');
  };
  return (
    <Card style={styles.calendar}>
      <View style={styles.heading}>
        <Pressable accessibilityRole="button" accessibilityLabel="महीना और वर्ष चुनें" onPress={() => { setPickerYear(year); setPickerOpen(true); }} style={styles.headingCopy}>
          <AppText size={11} bold color={colors.primary}>महीना और वर्ष  ↗</AppText>
          <AppText size={23} serif bold>{calendarMonths[month]} {year}</AppText>
        </Pressable>
        <View style={styles.headingNavigation}>
          <IconButton icon={ChevronLeft} label="पिछला महीना" onPress={() => move(-1)} />
          <IconButton icon={ChevronRight} label="अगला महीना" onPress={() => move(1)} />
        </View>
      </View>
      <View style={[styles.week, { borderBottomColor: colors.divider }]}>{weekDays.map((day, i) => <View key={day} style={styles.weekDay}><AppText size={11} bold color={i === 0 ? colors.primary : colors.muted}>{day}</AppText></View>)}</View>
      <View style={styles.grid}>{cells.map((day, index) => {
        if (day < 1 || day > count) return <View key={`empty-${index}`} style={styles.slot} />;
        const iso = dateKey(new Date(year, month, day));
        const event = events.find(item => item.date === iso);
        return <DayCell key={iso} day={day} label={`${dateTitle(iso)}${event ? `। ${event.title}` : ''}`} selected={value === iso} sunday={index % 7 === 0} marked={Boolean(event) || iso === panchangSnapshot.date} onPress={() => {
          onChange(iso);
          showActionToast('तारीख चुनी', dateTitle(iso), 'info');
        }} />;
      })}</View>
      <View style={[styles.navigation, { borderColor: colors.divider }]}>
        <AppText size={11} color={colors.muted}>चुनी तारीख</AppText>
        <AppText size={12} bold color={colors.primary}>{dateTitle(value)}</AppText>
      </View>
      <BottomSheet open={pickerOpen} onOpenChange={setPickerOpen}>
        <BottomSheet.Content size="full" className="bg-background" showClose={false} closeLabel="चयन के बाहर टैप करके बंद करें">
          <SheetHeading title="महीना चुनें" description="वर्ष बदलें और कोई महीना चुनें" onClose={() => setPickerOpen(false)} />
          <BottomSheet.Body contentContainerStyle={styles.sheet}>
            <View style={styles.heading}><IconButton icon={ChevronLeft} label="पिछला वर्ष" onPress={() => setPickerYear(v => v - 1)} /><AppText size={24} bold>{pickerYear}</AppText><IconButton icon={ChevronRight} label="अगला वर्ष" onPress={() => setPickerYear(v => v + 1)} /></View>
            <View style={styles.months}>{calendarMonths.map((title, index) => <Pressable key={title} accessibilityRole="button" accessibilityLabel={`${title} ${pickerYear}`} accessibilityState={{ selected: index === month && pickerYear === year }} onPress={() => {
              setVisible(new Date(pickerYear, index, 1)); setPickerOpen(false); showActionToast('महीना चुना', `${title} ${pickerYear}`, 'info');
            }} style={[styles.month, { backgroundColor: index === month && pickerYear === year ? colors.accentTint : colors.surface, borderColor: colors.divider }]}><AppText size={14} color={colors.primary}>{title}</AppText></Pressable>)}</View>
          </BottomSheet.Body>
        </BottomSheet.Content>
      </BottomSheet>
    </Card>
  );
}

function DayCell({ day, label, selected, sunday, marked, onPress }: { day: number; label: string; selected: boolean; sunday: boolean; marked: boolean; onPress: () => void }) {
  const colors = useThemeColors();
  const progress = useSharedValue(selected ? 1 : 0);
  useEffect(() => { progress.value = withTiming(selected ? 1 : 0, { duration: 170, reduceMotion: ReduceMotion.System }); }, [progress, selected]);
  const motion = useAnimatedStyle(() => ({ backgroundColor: interpolateColor(progress.value, [0, 1], [sunday ? colors.tint : colors.background, colors.primary]) }));
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ selected }} onPress={onPress} hitSlop={3} style={styles.slot}>
    <Animated.View style={[styles.day, motion]}><AppText size={14} bold={selected} maxFontSizeMultiplier={1.3} color={selected ? colors.onPrimary : sunday ? colors.primary : colors.ink}>{day}</AppText><View style={[styles.dayMark, { width: selected ? 14 : 4, backgroundColor: selected ? colors.onPrimary : marked ? colors.primary : 'transparent' }]} /></Animated.View>
  </Pressable>;
}

const styles = StyleSheet.create({
  calendar: { padding: 14, borderRadius: 20, gap: 12 },
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  headingCopy: { flex: 1, minWidth: 0, minHeight: 52, justifyContent: 'center' },
  headingNavigation: { flexDirection: 'row', gap: 5 },
  week: { flexDirection: 'row', borderBottomWidth: StyleSheet.hairlineWidth, paddingVertical: 8 },
  weekDay: { width: '14.2857%', alignItems: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 4 },
  slot: { width: '14.2857%', paddingHorizontal: 2, minHeight: 46 },
  day: { minHeight: 44, paddingVertical: 4, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  dayMark: { height: 3, borderRadius: 2 },
  navigation: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4 },
  sheet: { padding: 20, gap: 18 },
  months: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  month: { width: '30%', minHeight: 54, borderRadius: 14, padding: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});
