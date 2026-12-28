import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight, Bookmark, ChevronRight, Search } from 'lucide-react-native';
import { BottomSheet } from 'panelui-native/components/bottom-sheet';
import { AppHeader, AppText, Card, Screen, SearchField } from '../../src/components/ui';
import { sabads } from '../../src/content/data';
import { useAppStore } from '../../src/store';
import { bundledContentQuery } from '../../src/repository';
import { useThemeColors } from '../../src/theme';

const ranges = [0, 40, 80];

export default function ShabdvaniScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const [query, setQuery] = useState('');
  const [range, setRange] = useState(0);
  const [savedOnly, setSavedOnly] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const bookmarks = useAppStore((state) => state.bookmarks);
  const { data } = useQuery(bundledContentQuery);
  const catalogue = data?.sabads ?? sabads;
  const visible = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase('hi-IN');
    return catalogue.filter((item) => {
      const matchesText = !needle || String(item.number).includes(needle) || item.title.toLocaleLowerCase('hi-IN').includes(needle);
      const matchesSaved = !savedOnly || bookmarks.includes(item.id);
      return matchesText && matchesSaved;
    });
  }, [bookmarks, catalogue, query, savedOnly]);

  const openSabad = (number: number) => {
    setPickerOpen(false);
    router.push(`/shabdvani/${number}`);
  };

  return (
    <Screen contentStyle={styles.content}>
      <AppHeader title="शब्दवाणी" subtitle="गुरु जम्भेश्वर भगवान के 120 सबद" back={false} right={(
        <Pressable onPress={() => router.push('/saved')} accessibilityRole="button" accessibilityLabel="सहेजे हुए पाठ" style={[styles.savedButton, { backgroundColor: colors.tint }]}>
          <Bookmark size={16} color={colors.primary} />
          <AppText size={12} bold color={colors.primary}>सहेजे हुए</AppText>
        </Pressable>
      )} />
      <SearchField value={query} onChangeText={setQuery} placeholder="सबद नंबर (1–120) या शब्द खोजें…" accessibilityLabel="सबद संख्या या नाम खोजें" />

      <Pressable onPress={() => openSabad(1)} accessibilityRole="button" accessibilityLabel="सबद 1 पर जारी रखें">
        <Card tone="forest" style={styles.resume}>
          <View style={styles.resumeCopy}>
            <AppText size={12} color="#F5C767">जहाँ छोड़ा था</AppText>
            <AppText size={16} bold color="#FFFFFF">सबद 1 · गुरु चीन्हों गुरु चीन्ह् पुरोहित</AppText>
          </View>
          <ArrowRight size={20} color="#F5C767" />
        </Card>
      </Pressable>

      <View style={[styles.segment, { backgroundColor: colors.tint }]} accessibilityRole="tablist" accessibilityLabel="सबद फ़िल्टर">
        <Pressable onPress={() => setSavedOnly(false)} accessibilityRole="tab" accessibilityState={{ selected: !savedOnly }} style={[styles.segmentItem, !savedOnly && { backgroundColor: colors.surface }]}>
          <AppText size={13} bold={!savedOnly} color={!savedOnly ? colors.primary : colors.muted}>सभी सबद (120)</AppText>
        </Pressable>
        <Pressable onPress={() => setSavedOnly(true)} accessibilityRole="tab" accessibilityState={{ selected: savedOnly }} style={[styles.segmentItem, savedOnly && { backgroundColor: colors.surface }]}>
          <Bookmark size={14} color={savedOnly ? colors.primary : colors.muted} />
          <AppText size={13} bold={savedOnly} color={savedOnly ? colors.primary : colors.muted}>सहेजे हुए ({bookmarks.filter((id) => id.startsWith('sabad-')).length})</AppText>
        </Pressable>
      </View>

      <BottomSheet open={pickerOpen} onOpenChange={setPickerOpen}>
        <BottomSheet.Trigger>
          <Pressable accessibilityRole="button" accessibilityLabel="सबद नंबर से खोलें" style={[styles.numberTrigger, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
            <View style={[styles.triggerIcon, { backgroundColor: colors.tint }]}><Search size={17} color={colors.primary} /></View>
            <View style={styles.triggerCopy}>
              <AppText size={14} bold>नंबर से खोलें</AppText>
              <AppText size={12} color={colors.muted}>1 से 120 तक कोई सबद चुनें</AppText>
            </View>
            <ChevronRight size={19} color={colors.muted} />
          </Pressable>
        </BottomSheet.Trigger>
        <BottomSheet.Content size="full" className="bg-background">
          <BottomSheet.Header title="नंबर से खोलें" description="शब्दवाणी के 120 सबदों में से चुनें" />
          <BottomSheet.Body contentContainerStyle={styles.sheetBody}>
            <View style={styles.rangeRow}>
              {ranges.map((start) => {
                const selected = range === start;
                return (
                  <Pressable key={start} onPress={() => setRange(start)} accessibilityRole="button" accessibilityState={{ selected }} style={[styles.rangeButton, { backgroundColor: selected ? colors.primary : colors.surface, borderColor: selected ? colors.primary : colors.divider }]}>
                    <AppText size={12} bold={selected} color={selected ? colors.onPrimary : colors.ink}>{start + 1} से {start + 40}</AppText>
                  </Pressable>
                );
              })}
            </View>
            <View style={styles.numberGrid}>
              {Array.from({ length: 40 }, (_, index) => {
                const number = range + index + 1;
                return (
                  <Pressable key={number} accessibilityRole="button" accessibilityLabel={`सबद ${number} खोलें`} onPress={() => openSabad(number)} style={[styles.numberCell, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
                    <AppText size={14}>{number}</AppText>
                  </Pressable>
                );
              })}
            </View>
          </BottomSheet.Body>
        </BottomSheet.Content>
      </BottomSheet>

      <Card style={styles.list}>
        {visible.length ? visible.map((item) => (
          <Pressable key={item.id} onPress={() => openSabad(item.number)} accessibilityRole="button" accessibilityLabel={`सबद ${item.number}, ${item.title}`} style={[styles.sabadRow, { borderBottomColor: colors.divider }]}>
            <View style={[styles.numberBadge, { backgroundColor: colors.tint }]}><AppText size={13} bold color={colors.primary}>{item.number}</AppText></View>
            <AppText size={14} style={styles.sabadTitle}>{item.title}</AppText>
            <ChevronRight size={17} color={colors.muted} />
          </Pressable>
        )) : (
          <View style={styles.empty}>
            <AppText size={16} bold>{savedOnly ? 'अभी कोई सबद सहेजा नहीं गया' : 'कोई परिणाम नहीं मिला'}</AppText>
            <AppText size={13} color={colors.muted}>दूसरा शब्द या सबद नंबर खोजें।</AppText>
          </View>
        )}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 12, paddingTop: 3, paddingBottom: 20, gap: 12 },
  savedButton: { minHeight: 38, borderRadius: 20, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', gap: 5 },
  resume: { minHeight: 78, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, borderRadius: 17 },
  resumeCopy: { flex: 1, gap: 3 },
  segment: { borderRadius: 15, padding: 4, flexDirection: 'row', gap: 4 },
  segmentItem: { flex: 1, minHeight: 41, borderRadius: 12, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 5 },
  numberTrigger: { minHeight: 58, borderRadius: 15, borderWidth: 1, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', gap: 10 },
  triggerIcon: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  triggerCopy: { flex: 1, gap: 1 },
  rangeRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 7 },
  sheetBody: { paddingHorizontal: 16, paddingBottom: 32, gap: 16 },
  rangeButton: { flex: 1, minHeight: 40, borderRadius: 20, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  numberGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  numberCell: { width: '18%', minHeight: 44, borderWidth: 1, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  list: { padding: 0, overflow: 'hidden', gap: 0, borderRadius: 15 },
  sabadRow: { minHeight: 46, paddingHorizontal: 10, paddingVertical: 5, flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: StyleSheet.hairlineWidth },
  numberBadge: { width: 30, height: 30, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  sabadTitle: { flex: 1 },
  empty: { padding: 22, alignItems: 'center', gap: 5 },
});
