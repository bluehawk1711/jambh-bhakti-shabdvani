import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Bookmark, ChevronRight } from 'lucide-react-native';
import { AnimatedSegmentedControl, AppHeader, AppText, BottomNav, Card, IconButton, Screen, SearchField } from '../src/components/ui';
import { BhajanAppLink } from '../src/components/bhajan-app-link';
import { bhaktiItems, generalBhajans } from '../src/content/data';
import { useAppStore } from '../src/store';
import { useThemeColors } from '../src/theme';
import { showActionToast } from '../src/feedback';
import { AdBanner } from '../src/components/ad-banner';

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
  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/bhakti');
  };

  return (
    <Screen
      footer={<BottomNav />}
      contentStyle={styles.content}
      masthead={
        <AppHeader
          variant="masthead"
          title="भजन पुस्तकालय"
          subtitle="जाम्भाणी और व्यापक भक्ति संग्रह"
          onBack={goBack}
          right={<IconButton icon={Bookmark} label="सहेजे हुए पाठ" tone="mastheadSurface" onPress={() => router.push('/saved')} />}
        />
      }
    >
      <BhajanAppLink />
      <SearchField value={query} onChangeText={setQuery} placeholder="भजन का नाम खोजें…" accessibilityLabel="भजन खोजें" />
      <AnimatedSegmentedControl
        label="भजन संग्रह का प्रकार"
        value={scope}
        onChange={(value) => setScope(value as typeof scope)}
        options={(['जाम्भाणी भजन', 'व्यापक भक्ति'] as const).map((item) => ({ value: item, label: item }))}
      />
      {items.length ? items.map((item, index) => {
        const saved = bookmarks.includes(item.id);
        const background = [colors.accentTint, colors.surface, colors.tint, colors.sageTint][index % 4];
        return (
          <Card key={item.id} style={[styles.entry, { backgroundColor: background }]}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${item.title} खोलें`}
              onPress={() => router.push(`/bhakti/bhajan/${item.id}`)}
              style={({ pressed }) => [styles.entryMain, { opacity: pressed ? 0.75 : 1 }]}
            >
              <View style={styles.entryCopy}>
                <AppText size={15} bold>{item.title}</AppText>
                <AppText size={12} color={colors.muted}>{item.category} • पाठ</AppText>
              </View>
              <ChevronRight size={17} color={colors.muted} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: saved }}
              accessibilityLabel={saved ? `${item.title} का बुकमार्क हटाएँ` : `${item.title} सहेजें`}
              style={styles.bookmark}
              onPress={() => {
                toggleBookmark(item.id);
                showActionToast(saved ? 'सहेजे हुए पाठ से हटाया' : 'भजन सहेजा गया', item.title);
              }}
            >
              <Bookmark size={20} color={saved ? colors.primary : colors.ink} fill={saved ? colors.primary : 'transparent'} />
            </Pressable>
          </Card>
        );
      }) : (
        <Card style={styles.empty}>
          <AppText size={16} bold>कोई भजन नहीं मिला</AppText>
          <AppText size={13} color={colors.muted}>दूसरा नाम लिखें या संग्रह बदलें।</AppText>
        </Card>
      )}
      <AdBanner placement="bhajan" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16, gap: 14 },
  entry: { padding: 10, flexDirection: 'row', alignItems: 'center', gap: 4, borderRadius: 16 },
  entryMain: { flex: 1, minWidth: 0, minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 8 },
  entryCopy: { flex: 1, minWidth: 0, gap: 2 },
  bookmark: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  empty: { minHeight: 120, alignItems: 'center', justifyContent: 'center' },
});
