import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight, Bookmark, ChevronRight } from 'lucide-react-native';
import { AppHeader, AppText, Card, Chip, IconButton, ItemRow, Screen, SearchField, SectionHeading } from '../../src/components/ui';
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
  const bookmarks = useAppStore((state) => state.bookmarks);
  const { data } = useQuery(bundledContentQuery);
  const catalogue = data?.sabads ?? sabads;
  const visible = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase('hi-IN');
    return catalogue.filter((item) => {
      const matchesText = !needle || String(item.number).includes(needle) || item.title.toLocaleLowerCase('hi-IN').includes(needle);
      const matchesRange = item.number > range && item.number <= range + 40;
      const matchesSaved = !savedOnly || bookmarks.includes(item.id);
      return matchesText && matchesRange && matchesSaved;
    });
  }, [bookmarks, catalogue, query, range, savedOnly]);

  return (
    <Screen contentStyle={{ gap: 15 }}>
      <AppHeader title="शब्दवाणी" subtitle="गुरु जम्भेश्वर भगवान के 120 सबद" back={false} right={<IconButton icon={Bookmark} label="सहेजे हुए पाठ" onPress={() => router.push('/saved')} />} />
      <SearchField value={query} onChangeText={setQuery} placeholder="सबद नंबर (1–120) या शब्द खोजें…" accessibilityLabel="सबद संख्या या नाम खोजें" />
      <Pressable onPress={() => router.push('/shabdvani/1')} accessibilityRole="button">
        <Card tone="forest" style={styles.resume}>
          <View style={{ flex: 1 }}><AppText size={12} color="#F5C767">जहाँ छोड़ा था</AppText><AppText size={17} bold color="#FFFFFF">सबद 1 · गुरु चीन्हों गुरु चीन्ह् पुरोहित</AppText></View>
          <ArrowRight size={22} color="#F5C767" />
        </Card>
      </Pressable>
      <View style={[styles.segment, { backgroundColor: colors.tint }]}>
        <Pressable onPress={() => setSavedOnly(false)} style={[styles.segmentItem, !savedOnly && { backgroundColor: colors.surface }]}>
          <AppText size={14} bold={!savedOnly} color={!savedOnly ? colors.primary : colors.muted}>सभी सबद (120)</AppText>
        </Pressable>
        <Pressable onPress={() => setSavedOnly(true)} style={[styles.segmentItem, savedOnly && { backgroundColor: colors.surface }]}>
          <AppText size={14} bold={savedOnly} color={savedOnly ? colors.primary : colors.muted}>सहेजे हुए ({bookmarks.filter((id) => id.startsWith('sabad-')).length})</AppText>
        </Pressable>
      </View>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {visible.length ? visible.map((item) => (
          <ItemRow
            key={item.id}
            title={item.title}
            subtitle={item.available ? undefined : 'शीर्षक विवरण उपलब्ध नहीं'}
            leading={<View style={[styles.numberBadge, { backgroundColor: colors.tint }]}><AppText size={14} bold color={colors.primary}>{item.number}</AppText></View>}
            trailing={<ChevronRight size={18} color={colors.muted} />}
            onPress={() => router.push(`/shabdvani/${item.number}`)}
            accessibilityLabel={`सबद ${item.number}, ${item.title}`}
          />
        )) : <View style={styles.empty}><AppText size={17} bold>{savedOnly ? 'अभी कोई सबद सहेजा नहीं गया' : 'कोई परिणाम नहीं मिला'}</AppText><AppText size={13} color={colors.muted}>दूसरा शब्द या सबद नंबर खोजें।</AppText></View>}
      </Card>
      <SectionHeading title="नंबर से खोलें" />
      <View style={styles.rangeRow}>
        {ranges.map((start) => <Chip key={start} label={`${start + 1} से ${start + 40}`} selected={range === start} onPress={() => setRange(start)} />)}
      </View>
      <View style={styles.numberGrid}>
        {Array.from({ length: 40 }, (_, index) => {
          const number = range + index + 1;
          return <Pressable key={number} accessibilityRole="button" accessibilityLabel={`सबद ${number}`} onPress={() => router.push(`/shabdvani/${number}`)} style={[styles.numberCell, { backgroundColor: colors.surface, borderColor: colors.divider }]}><AppText size={14}>{number}</AppText></Pressable>;
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  resume: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  segment: { flexDirection: 'row', borderRadius: 16, padding: 4, gap: 3 },
  segmentItem: { flex: 1, minHeight: 43, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  numberBadge: { minWidth: 32, height: 32, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  empty: { padding: 22, alignItems: 'center', gap: 4 },
  rangeRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 6 },
  numberGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  numberCell: { width: '17.5%', minHeight: 44, borderWidth: 1, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});
