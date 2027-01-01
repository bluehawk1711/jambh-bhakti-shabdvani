import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight, Bell, Bookmark, Hash, Languages } from 'lucide-react-native';
import { BottomSheet } from 'panelui-native/components/bottom-sheet';
import { AnimatedSegmentedControl, AppHeader, AppText, BookmarkAction, Card, IconButton, Screen, SearchField, SheetHeading } from '../../src/components/ui';
import { sabads } from '../../src/content/data';
import { useAppStore } from '../../src/store';
import { bundledContentQuery } from '../../src/repository';
import { useThemeColors } from '../../src/theme';
import { showActionToast } from '../../src/feedback';
import { AdBanner } from '../../src/components/ad-banner';

const ranges = [0, 40, 80];
const hindiNumber = new Intl.NumberFormat('hi-IN-u-nu-deva');
const readingModes = [
  { value: 'source', label: 'मूल वाणी' },
  { value: 'meaning', label: 'हिंदी अर्थ' },
  { value: 'marwadi', label: 'मारवाड़ी · जल्द', disabled: true, accessibilityLabel: 'मारवाड़ी, जल्द आ रहा है' },
];

export default function ShabdvaniScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState('source');
  const [range, setRange] = useState(0);
  const [savedOnly, setSavedOnly] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const bookmarks = useAppStore((state) => state.bookmarks);
  const { data } = useQuery(bundledContentQuery);
  const catalogue = data?.sabads ?? sabads;
  const savedCount = bookmarks.filter((id) => id.startsWith('sabad-')).length;
  const visible = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase('hi-IN').replace(/[०-९]/g, (digit) => String(digit.charCodeAt(0) - 0x966));
    const number = /^(?:सबद\s*)?(\d+)$/.exec(needle)?.[1];
    return catalogue.filter((item) => {
      const matchesText = number ? item.number === Number(number) : !needle || item.title.toLocaleLowerCase('hi-IN').includes(needle);
      const matchesSaved = !savedOnly || bookmarks.includes(item.id);
      return matchesText && matchesSaved && (mode !== 'meaning' || item.number === 1);
    });
  }, [bookmarks, catalogue, mode, query, savedOnly]);

  const openSabad = (number: number) => {
    setPickerOpen(false);
    router.push(`/shabdvani/${number}`);
  };

  return (
    <Screen contentStyle={styles.content} masthead={
      <AppHeader
        variant="masthead"
        title="सम्पूर्ण शब्दवाणी"
        subtitle="गुरु जम्भेश्वर भगवान के पावन सबद"
        back={false}
        right={
          <View style={styles.headerActions}>
            <IconButton icon={Bookmark} label="सहेजे हुए पाठ" tone="masthead" onPress={() => router.push('/saved')} />
            <IconButton icon={Bell} label="सूचना इतिहास" tone="masthead" onPress={() => router.push('/notifications')} />
            <IconButton icon={Languages} label="भाषा और पढ़ने की पसंद" tone="mastheadAction" onPress={() => router.push('/settings')} />
          </View>
        }
        feature={
          <View style={[styles.total, { backgroundColor: colors.heroAccent }]}>
            <AppText size={16} bold color={colors.heroOnAccent}>{hindiNumber.format(catalogue.length)}</AppText>
          </View>
        }
        toolbar={<AnimatedSegmentedControl label="शब्दवाणी पढ़ने का तरीका" tone="masthead" value={mode} onChange={setMode} options={readingModes} />}
      />
    }>
      <SearchField value={query} onChangeText={setQuery} placeholder="सबद संख्या (१–१२०) या शब्द खोजें…" accessibilityLabel="सबद संख्या या नाम खोजें"
        actionButton onSubmitEditing={() => showActionToast(query.trim() ? `${hindiNumber.format(visible.length)} सबद मिले` : 'कोई शब्द या संख्या लिखें', undefined, 'info')} />
      <BottomSheet open={pickerOpen} onOpenChange={setPickerOpen}>
        <View style={styles.listTools}>
        <BottomSheet.Trigger>
          <Pressable accessibilityRole="button" accessibilityLabel="सबद नंबर से खोलें"
            style={({ pressed }) => [styles.tool, { backgroundColor: colors.accentTint, borderColor: colors.primary, opacity: pressed ? 0.7 : 1 }]}>
            <Hash size={16} color={colors.primary} />
            <AppText size={12} bold color={colors.primary}>क्रम · १ से १२०</AppText>
          </Pressable>
        </BottomSheet.Trigger>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={savedOnly ? 'सभी सबद दिखाएँ' : 'पसंदीदा सबद दिखाएँ'}
          accessibilityState={{ selected: savedOnly }}
          onPress={() => {
            setSavedOnly(!savedOnly);
            showActionToast(savedOnly ? 'सभी सबद' : 'पसंदीदा सबद', undefined, 'info');
          }}
          style={({ pressed }) => [styles.tool, { backgroundColor: savedOnly ? colors.primary : colors.surface, borderColor: colors.divider, opacity: pressed ? 0.7 : 1 }]}
        >
          <Bookmark size={16} color={savedOnly ? colors.onPrimary : colors.primary} />
          <AppText size={12} bold color={savedOnly ? colors.onPrimary : colors.primary}>पसंदीदा ({hindiNumber.format(savedCount)})</AppText>
        </Pressable>
        </View>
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

      {mode === 'meaning' ? <AppText size={12} color={colors.muted}>अभी केवल पहले सबद का हिंदी भावार्थ उपलब्ध है।</AppText> : null}
      <View style={styles.list}>
        {visible.length ? visible.map((item) => (
          <View key={item.id} style={[styles.sabadRow, { backgroundColor: item.number === 1 ? colors.accentTint : colors.surface, borderColor: item.number === 1 ? colors.primary : colors.divider }]}>
            <Pressable onPress={() => openSabad(item.number)} accessibilityRole="button" accessibilityLabel={`सबद ${item.number}, ${item.title}`} style={({ pressed }) => [styles.rowMain, { opacity: pressed ? 0.72 : 1 }]}>
              <View style={[styles.rowNumber, { backgroundColor: item.number === 1 ? colors.primary : colors.tint }]}>
                <AppText size={13} bold color={item.number === 1 ? colors.onPrimary : colors.primary}>{hindiNumber.format(item.number)}</AppText>
              </View>
              <View style={styles.rowCopy}>
                <AppText size={15} bold>{item.title}</AppText>
                <AppText size={11} color={colors.muted}>{mode === 'meaning' ? 'हिंदी भावार्थ' : item.number === 1 ? 'मूल पाठ का अंश' : item.available ? 'पूरा पाठ उपलब्ध नहीं' : 'शीर्षक और पाठ उपलब्ध नहीं'}</AppText>
              </View>
              <ArrowRight size={17} color={colors.primary} />
            </Pressable>
            <BookmarkAction id={item.id} title={`सबद ${hindiNumber.format(item.number)}`} />
          </View>
        )) : (
          <Card style={styles.empty}>
            <AppText size={16} bold>{savedOnly ? 'अभी कोई सबद सहेजा नहीं गया' : 'कोई परिणाम नहीं मिला'}</AppText>
            <AppText size={13} color={colors.muted}>दूसरा शब्द या सबद नंबर खोजें।</AppText>
          </Card>
        )}
      </View>
      <AdBanner placement="shabdvani" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: 12, paddingTop: 16 },
  headerActions: { flexDirection: 'row', gap: 4 },
  total: { borderRadius: 22, paddingHorizontal: 11, paddingVertical: 2 },
  listTools: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 6 },
  tool: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: 22, borderWidth: 1, paddingHorizontal: 10 },
  sheetBody: { paddingHorizontal: 16, paddingBottom: 32, gap: 16 },
  numberGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  numberCell: { width: '18%', minHeight: 44, borderWidth: 1, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  list: { gap: 10 },
  sabadRow: { paddingRight: 3, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 15 },
  rowMain: { flex: 1, minWidth: 0, minHeight: 62, paddingLeft: 9, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', gap: 9 },
  rowNumber: { minWidth: 40, minHeight: 40, paddingHorizontal: 4, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  rowCopy: { flex: 1, minWidth: 0, gap: 1 },
  empty: { padding: 22, alignItems: 'center', gap: 5 },
});
