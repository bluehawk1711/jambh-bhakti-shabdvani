import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Bookmark } from 'lucide-react-native';
import { AnimatedSegmentedControl, AppHeader, AppText, BottomNav, Card, IconButton, ItemRow, Screen, SearchField } from '../src/components/ui';
import { BhajanAppLink } from '../src/components/bhajan-app-link';
import { bhaktiItems, generalBhajans } from '../src/content/data';
import { useAppStore } from '../src/store';
import { useThemeColors } from '../src/theme';
import { showActionToast } from '../src/feedback';

const jambhaniBhajans = bhaktiItems.filter((item) => item.type === 'bhajan' && item.id.startsWith('bhajan-'));
export default function BhajanLibraryScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<'जाम्भाणी भजन' | 'व्यापक भक्ति'>('जाम्भाणी भजन');
  const bookmarks = useAppStore((state) => state.bookmarks);
  const toggleBookmark = useAppStore((state) => state.toggleBookmark);
  const items = useMemo(() => {
    const catalogue = scope === 'जाम्भाणी भजन' ? jambhaniBhajans : generalBhajans;
    const needle = query.trim().toLocaleLowerCase('hi-IN');
    return catalogue.filter((item) => item.title.toLocaleLowerCase('hi-IN').includes(needle));
  }, [query, scope]);
  return (
    <Screen footer={<BottomNav />} contentStyle={{ gap: 14 }}>
      <AppHeader title="भजन पुस्तकालय" back right={<IconButton icon={Bookmark} label="सहेजे हुए पाठ" onPress={() => router.push('/saved')} />} />
      <BhajanAppLink />
      <SearchField value={query} onChangeText={setQuery} placeholder="भजन का नाम खोजें…" accessibilityLabel="भजन खोजें" />
      <AnimatedSegmentedControl
        label="भजन संग्रह का प्रकार"
        value={scope}
        onChange={(value) => setScope(value as typeof scope)}
        options={(['जाम्भाणी भजन', 'व्यापक भक्ति'] as const).map((item) => ({ value: item, label: item }))}
      />
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {items.length ? items.map((item) => {
          const saved = bookmarks.includes(item.id);
          return <ItemRow key={item.id} title={item.title} accessory={<Pressable style={styles.bookmark} onPress={() => { toggleBookmark(item.id); showActionToast(saved ? 'सहेजे हुए पाठ से हटाया' : 'भजन सहेजा गया', item.title); }} accessibilityRole="button" accessibilityState={{ selected: saved }} accessibilityLabel={saved ? `${item.title} का बुकमार्क हटाएँ` : `${item.title} सहेजें`}><Bookmark size={21} color={saved ? colors.primary : colors.ink} fill={saved ? colors.primary : 'transparent'} /></Pressable>} onPress={() => router.push(`/bhakti/bhajan/${item.id}`)} />;
        }) : <View style={styles.empty}><AppText size={16} bold>कोई परिणाम नहीं मिला</AppText></View>}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({ bookmark: { minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' }, empty: { minHeight: 120, alignItems: 'center', justifyContent: 'center' } });
