import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Bookmark, ChevronRight } from 'lucide-react-native';
import { AppHeader, AppText, BottomNav, Card, Chip, IconButton, ItemRow, Screen, SearchField } from '../src/components/ui';
import { useAppStore } from '../src/store';
import { useThemeColors } from '../src/theme';

const deities = ['गुरु जम्भेश्वर', 'विष्णु', 'शिव', 'कृष्ण', 'राम', 'हनुमान', 'गणेश', 'दुर्गा', 'लक्ष्मी', 'खाटू श्याम'];
const sampleTitles = ['जाम्भाणी भजन संग्रह', 'भक्ति पद संग्रह', 'हरि नाम स्मरण', 'निवण प्रणाम'];

export default function BhajanLibraryScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<'जाम्भाणी भजन' | 'व्यापक भक्ति'>('जाम्भाणी भजन');
  const [deity, setDeity] = useState(deities[0]);
  const bookmarks = useAppStore((state) => state.bookmarks);
  const toggleBookmark = useAppStore((state) => state.toggleBookmark);
  const items = useMemo(() => sampleTitles.filter((title) => !query || `${title} ${deity} ${scope}`.toLocaleLowerCase('hi-IN').includes(query.toLocaleLowerCase('hi-IN'))), [deity, query, scope]);
  return (
    <Screen footer={<BottomNav />} contentStyle={{ gap: 14 }}>
      <AppHeader title="भजन पुस्तकालय" back right={<IconButton icon={Bookmark} label="सहेजे हुए पाठ" onPress={() => router.push('/saved')} />} />
      <SearchField value={query} onChangeText={setQuery} placeholder="भजन या आराध्य खोजें…" accessibilityLabel="भजन खोजें" />
      <View style={[styles.segment, { backgroundColor: colors.tint }]}>
        {(['जाम्भाणी भजन', 'व्यापक भक्ति'] as const).map((item) => <Pressable key={item} onPress={() => setScope(item)} style={[styles.segmentButton, scope === item && { backgroundColor: colors.surface }]}><AppText size={14} bold={scope === item} color={scope === item ? colors.primary : colors.muted}>{item}</AppText></Pressable>)}
      </View>
      <View style={styles.chips}>{deities.map((item) => <Chip key={item} label={item} selected={deity === item} onPress={() => setDeity(item)} />)}</View>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {items.length ? items.map((title, index) => {
          const id = `general-${index + 1}`;
          const saved = bookmarks.includes(id);
          return <ItemRow key={id} title={title} subtitle={`${scope} · नमूना शीर्षक · ${deity}`} trailing={<Pressable onPress={() => toggleBookmark(id)} accessibilityRole="button" accessibilityLabel={saved ? 'सहेजना हटाएँ' : 'सहेजें'}><Bookmark size={21} color={saved ? colors.primary : colors.ink} fill={saved ? colors.primary : 'transparent'} /></Pressable>} onPress={() => router.push(`/bhakti/bhajan/${id}`)} />;
        }) : <View style={styles.empty}><AppText size={16} bold>कोई परिणाम नहीं मिला</AppText></View>}
      </Card>
      <AppText size={11} color={colors.muted}>यहाँ केवल शीर्षक नमूने हैं। भजन का पूरा पाठ प्रमाणित स्रोत से जोड़ा जाएगा; ऑडियो उपलब्ध नहीं है।</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({ segment: { flexDirection: 'row', padding: 4, borderRadius: 15 }, segmentButton: { flex: 1, minHeight: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }, chips: { flexDirection: 'row', gap: 7, flexWrap: 'wrap' }, empty: { minHeight: 120, alignItems: 'center', justifyContent: 'center' }, });
