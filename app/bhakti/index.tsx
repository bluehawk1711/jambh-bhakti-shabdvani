import { useEffect, useMemo, useState } from 'react';
import { Pressable, Share, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Bookmark, ChevronRight, Share2 } from 'lucide-react-native';
import { AnimatedSegmentedControl, AppHeader, AppText, BottomNav, Card, Chip, IconButton, Screen } from '../../src/components/ui';
import { bhaktiCategories, bhaktiItems } from '../../src/content/data';
import { useAppStore } from '../../src/store';
import { useThemeColors } from '../../src/theme';
import { showActionToast } from '../../src/feedback';

export default function BhaktiScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ category?: string }>();
  const colors = useThemeColors();
  const [category, setCategory] = useState('aarti');
  const [savedOnly, setSavedOnly] = useState(false);
  useEffect(() => {
    if (bhaktiCategories.some((item) => item.id === params.category)) setCategory(params.category ?? 'aarti');
  }, [params.category]);
  const bookmarks = useAppStore((state) => state.bookmarks);
  const toggleBookmark = useAppStore((state) => state.toggleBookmark);
  const selectedCategory = bhaktiCategories.find((item) => item.id === category) ?? bhaktiCategories[0];
  const items = useMemo(() => bhaktiItems.filter((item) => item.type === category && (!savedOnly || bookmarks.includes(item.id))), [bookmarks, category, savedOnly]);
  const openItem = (id: string) => router.push(`/bhakti/${category}/${id}`);
  const shareCollection = async () => {
    try {
      const result = await Share.share({ message: `${selectedCategory.title} संग्रह — जम्भ भक्ति शब्दवाणी` });
      if (result.action === Share.sharedAction) showActionToast('संग्रह साझा किया गया', selectedCategory.title);
    } catch {
      showActionToast('साझा नहीं हो सका', 'फिर से कोशिश करें।', 'warning');
    }
  };
  return (
    <Screen footer={<BottomNav />} contentStyle={{ gap: 14 }}>
      <AppHeader title={category === 'sakhi' ? 'जाम्भाणी साखियाँ' : 'भक्ति संग्रह'} subtitle={category === 'sakhi' ? 'सदाचार, दया और धर्म के संक्षिप्त सूत्र' : undefined} back right={<IconButton icon={Bookmark} label="सहेजे हुए पाठ" onPress={() => router.push('/saved')} />} />
      {category === 'sakhi' ? <Card tone="forest" style={styles.sakhiFeature}>
        <View style={styles.sakhiFeatureTop}><View style={[styles.sakhiLabel, { backgroundColor: colors.sage }]}><AppText size={12} bold color={colors.forest}>साखी संग्रह</AppText></View><Pressable onPress={shareCollection} accessibilityRole="button" accessibilityLabel="साखी संग्रह साझा करें" style={[styles.shareButton, { backgroundColor: colors.sage }]}><Share2 size={18} color={colors.forest} /></Pressable></View>
        <AppText size={19} serif bold color={colors.heroText}>जाम्भाणी वाणी के साखी सूत्र</AppText>
        <AppText size={13} color={colors.heroMuted}>प्रमाणित पाठ उपलब्ध होने तक सूची में स्रोत की स्थिति स्पष्ट रखी गई है।</AppText>
      </Card> : null}
      <AnimatedSegmentedControl
        label="भक्ति संग्रह का प्रकार"
        value={category}
        onChange={setCategory}
        options={bhaktiCategories.map((item) => ({ value: item.id, label: `${item.title} (${item.count})` }))}
      />
      <View style={styles.savedToggle}><Chip label="सभी" selected={!savedOnly} onPress={() => setSavedOnly(false)} /><Chip label={`सहेजे हुए (${bookmarks.filter((id) => id.startsWith(`${category}-`)).length})`} selected={savedOnly} onPress={() => setSavedOnly(true)} /></View>
      {category !== 'sakhi' ? <Card tone="tint"><View style={styles.intro}><AppText size={14} color={colors.muted}>{selectedCategory.subtitle}</AppText><Pressable onPress={() => router.push('/bhajan')}><AppText size={13} bold color={colors.primary}>सभी भजन →</AppText></Pressable></View></Card> : null}
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {items.length ? items.map((item, index) => (
          <View key={item.id} style={[styles.collectionRow, index > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.divider }]}>
            <Pressable onPress={() => openItem(item.id)} accessibilityRole="button" accessibilityLabel={`${item.title} खोलें`} style={styles.itemMain}>
              <AppText size={15} bold>{item.title}</AppText>
              <AppText size={12} color={colors.muted}>{item.author ? `रचना: ${item.author}` : `${selectedCategory.title} · पूरा पाठ उपलब्ध नहीं`}</AppText>
            </Pressable>
            <Pressable onPress={() => { const saved = bookmarks.includes(item.id); toggleBookmark(item.id); showActionToast(saved ? 'सहेजे हुए पाठ से हटाया' : 'पाठ सहेजा गया', item.title); }} accessibilityRole="button" accessibilityState={{ selected: bookmarks.includes(item.id) }} accessibilityLabel={bookmarks.includes(item.id) ? `${item.title} सहेजे हुए से हटाएँ` : `${item.title} सहेजें`} style={styles.saveButton}><Bookmark size={19} color={bookmarks.includes(item.id) ? colors.primary : colors.muted} fill={bookmarks.includes(item.id) ? colors.primary : 'transparent'} /></Pressable>
            <ChevronRight size={18} color={colors.muted} />
          </View>
        )) : <View style={styles.empty}><AppText size={16} bold>यहाँ अभी कुछ सहेजा नहीं गया</AppText><AppText size={13} color={colors.muted}>पाठक में बुकमार्क दबाकर जोड़ें।</AppText></View>}
      </Card>
      <AppText size={11} color={colors.muted}>पूरा पाठ और टीका प्रमाणित सामग्री उपलब्ध होने पर जोड़े जाएँगे।</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  savedToggle: { flexDirection: 'row', gap: 8 },
  sakhiFeature: { borderRadius: 18 },
  sakhiFeatureTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sakhiLabel: { minHeight: 30, borderRadius: 18, backgroundColor: '#BDE8D2', paddingHorizontal: 11, alignItems: 'center', justifyContent: 'center' },
  shareButton: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  collectionRow: { minHeight: 66, paddingVertical: 8, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', gap: 6 },
  itemMain: { flex: 1, minWidth: 0, minHeight: 48, justifyContent: 'center', gap: 2 },
  saveButton: { minWidth: 40, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  intro: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  empty: { minHeight: 144, alignItems: 'center', justifyContent: 'center', gap: 4 },
});
