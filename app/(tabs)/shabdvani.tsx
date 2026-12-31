import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight, BookOpen, Bookmark, ChevronRight, Hash } from 'lucide-react-native';
import { BottomSheet } from 'panelui-native/components/bottom-sheet';
import { AnimatedSegmentedControl, AppHeader, AppText, Card, Screen, SearchField, SheetHeading } from '../../src/components/ui';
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

      <Pressable onPress={() => openSabad(1)} accessibilityRole="button" accessibilityLabel="सबद 1 पर जारी रखें" style={({ pressed }) => ({ opacity: pressed ? 0.78 : 1 })}>
        <Card tone="tint" style={styles.resume}>
          <View style={[styles.resumeIcon, { backgroundColor: colors.surface }]}><BookOpen size={21} color={colors.primary} /></View>
          <View style={styles.resumeCopy}>
            <AppText size={12} bold color={colors.primary}>पहला सबद</AppText>
            <AppText size={16} bold>{catalogue[0].title}</AppText>
          </View>
          <ArrowRight size={20} color={colors.primary} />
        </Card>
      </Pressable>

      <AnimatedSegmentedControl
        label="सबद फ़िल्टर"
        value={savedOnly ? 'saved' : 'all'}
        onChange={(value) => setSavedOnly(value === 'saved')}
        options={[
          { value: 'all', label: 'सभी सबद (120)' },
          { value: 'saved', label: `सहेजे हुए (${bookmarks.filter((id) => id.startsWith('sabad-')).length})`, icon: Bookmark },
        ]}
      />
      <BottomSheet open={pickerOpen} onOpenChange={setPickerOpen}>
        <BottomSheet.Trigger>
          <Pressable accessibilityRole="button" accessibilityLabel="सबद नंबर से खोलें" style={[styles.numberTrigger, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
            <View style={[styles.triggerIcon, { backgroundColor: colors.tint }]}><Hash size={17} color={colors.primary} /></View>
            <View style={styles.triggerCopy}>
              <AppText size={14} bold>नंबर से खोलें</AppText>
              <AppText size={12} color={colors.muted}>1 से 120 तक कोई सबद चुनें</AppText>
            </View>
            <ChevronRight size={19} color={colors.muted} />
          </Pressable>
        </BottomSheet.Trigger>
        <BottomSheet.Content size="full" className="bg-background" showClose={false} closeLabel="चयन के बाहर टैप करके बंद करें">
          <SheetHeading title="नंबर से खोलें" description="शब्दवाणी के 120 सबदों में से चुनें" onClose={() => setPickerOpen(false)} />
          <BottomSheet.Body contentContainerStyle={styles.sheetBody}>
            <AnimatedSegmentedControl
              label="सबद संख्या के समूह"
              value={String(range)}
              onChange={(value) => setRange(Number(value))}
              options={ranges.map((start) => ({ value: String(start), label: `${start + 1} से ${start + 40}` }))}
            />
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

      <View style={styles.list}>
        {visible.length ? visible.map((item) => (
          <Pressable key={item.id} onPress={() => openSabad(item.number)} accessibilityRole="button" accessibilityLabel={`सबद ${item.number}, ${item.title}`} style={({ pressed }) => [styles.sabadRow, { backgroundColor: colors.surface, borderColor: colors.divider, opacity: pressed ? 0.72 : 1 }]}>
            <BookOpen size={20} color={colors.primary} />
            <View style={styles.rowCopy}><AppText size={15} bold>{item.title}</AppText>{item.available ? <AppText size={12} color={colors.muted}>सबद {item.number}</AppText> : null}</View>
            <ChevronRight size={17} color={colors.muted} />
          </Pressable>
        )) : (
          <Card style={styles.empty}>
            <AppText size={16} bold>{savedOnly ? 'अभी कोई सबद सहेजा नहीं गया' : 'कोई परिणाम नहीं मिला'}</AppText>
            <AppText size={13} color={colors.muted}>दूसरा शब्द या सबद नंबर खोजें।</AppText>
          </Card>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: 12 },
  savedButton: { minHeight: 44, borderRadius: 12, paddingHorizontal: 8, flexDirection: 'row', alignItems: 'center', gap: 5 },
  resume: { minHeight: 78, flexDirection: 'row', alignItems: 'center', gap: 11, padding: 14, borderRadius: 18 },
  resumeIcon: { width: 42, height: 42, flexShrink: 0, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  resumeCopy: { flex: 1, minWidth: 0, gap: 3 },
  numberTrigger: { minHeight: 58, borderRadius: 15, borderWidth: 1, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', gap: 10 },
  triggerIcon: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  triggerCopy: { flex: 1, gap: 1 },
  sheetBody: { paddingHorizontal: 16, paddingBottom: 32, gap: 16 },
  numberGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  numberCell: { width: '18%', minHeight: 44, borderWidth: 1, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  list: { gap: 0 },
  sabadRow: { minHeight: 58, paddingHorizontal: 10, paddingVertical: 9, flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: StyleSheet.hairlineWidth },
  rowCopy: { flex: 1, minWidth: 0, gap: 1 },
  empty: { padding: 22, alignItems: 'center', gap: 5 },
});
