import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Bookmark, ChevronRight } from 'lucide-react-native';
import { AnimatedSegmentedControl, AppHeader, AppText, BottomNav, Card, Chip, IconButton, ItemRow, Screen, SearchField } from '../src/components/ui';
import { BhajanAppLink } from '../src/components/bhajan-app-link';
import { generalBhajans } from '../src/content/data';
import { useAppStore } from '../src/store';
import { useThemeColors } from '../src/theme';
import { showActionToast } from '../src/feedback';

const deities = ['गुरु जम्भेश्वर', 'विष्णु', 'शिव', 'कृष्ण', 'राम', 'हनुमान', 'गणेश', 'दुर्गा', 'लक्ष्मी', 'खाटू श्याम'];
export default function BhajanLibraryScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<'जाम्भाणी भजन' | 'व्यापक भक्ति'>('जाम्भाणी भजन');
  const [deity, setDeity] = useState(deities[0]);
  const bookmarks = useAppStore((state) => state.bookmarks);
  const toggleBookmark = useAppStore((state) => state.toggleBookmark);
  const items = useMemo(() => generalBhajans.filter((item) => !query || `${item.title} ${deity} ${scope}`.toLocaleLowerCase('hi-IN').includes(query.toLocaleLowerCase('hi-IN'))), [deity, query, scope]);
  return (
    <Screen footer={<BottomNav />} contentStyle={{ gap: 14 }}>
      <AppHeader title="भजन पुस्तकालय" back right={<IconButton icon={Bookmark} label="सहेजे हुए पाठ" onPress={() => router.push('/saved')} />} />
      <SearchField value={query} onChangeText={setQuery} placeholder="भजन या आराध्य खोजें…" accessibilityLabel="भजन खोजें" />
      <AnimatedSegmentedControl
        label="भजन संग्रह का प्रकार"
        value={scope}
        onChange={(value) => setScope(value as typeof scope)}
        options={(['जाम्भाणी भजन', 'व्यापक भक्ति'] as const).map((item) => ({ value: item, label: item }))}
      />
      <View style={styles.chips}>{deities.map((item) => <Chip key={item} label={item} selected={deity === item} onPress={() => setDeity(item)} />)}</View>
      <BhajanAppLink />
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {items.length ? items.map((item) => {
          const saved = bookmarks.includes(item.id);
          return <ItemRow key={item.id} title={item.title} subtitle={`${scope} · ${deity}`} trailing={<Pressable onPress={() => { toggleBookmark(item.id); showActionToast(saved ? 'सहेजे हुए पाठ से हटाया' : 'भजन सहेजा गया', item.title); }} accessibilityRole="button" accessibilityLabel={saved ? 'सहेजना हटाएँ' : 'सहेजें'}><Bookmark size={21} color={saved ? colors.primary : colors.ink} fill={saved ? colors.primary : 'transparent'} /></Pressable>} onPress={() => router.push(`/bhakti/bhajan/${item.id}`)} />;
        }) : <View style={styles.empty}><AppText size={16} bold>कोई परिणाम नहीं मिला</AppText></View>}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({ chips: { flexDirection: 'row', gap: 7, flexWrap: 'wrap' }, empty: { minHeight: 120, alignItems: 'center', justifyContent: 'center' }, });
