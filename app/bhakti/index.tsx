import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Bookmark, ChevronRight } from 'lucide-react-native';
import { AppHeader, AppText, BottomNav, Card, Chip, IconButton, ItemRow, Screen } from '../../src/components/ui';
import { bhaktiCategories, bhaktiItems } from '../../src/content/data';
import { useAppStore } from '../../src/store';
import { useThemeColors } from '../../src/theme';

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
  const selectedCategory = bhaktiCategories.find((item) => item.id === category) ?? bhaktiCategories[0];
  const items = useMemo(() => bhaktiItems.filter((item) => item.type === category && (!savedOnly || bookmarks.includes(item.id))), [bookmarks, category, savedOnly]);
  const openItem = (id: string) => router.push(`/bhakti/${category}/${id}`);
  return (
    <Screen footer={<BottomNav />} contentStyle={{ gap: 14 }}>
      <AppHeader title="भक्ति संग्रह" back right={<IconButton icon={Bookmark} label="सहेजे हुए पाठ" onPress={() => router.push('/saved')} />} />
      <View style={[styles.tabs, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
        {bhaktiCategories.map((item) => <Pressable key={item.id} onPress={() => setCategory(item.id)} style={[styles.tab, category === item.id && { borderBottomColor: colors.primary, borderBottomWidth: 2 }]}><AppText size={14} bold={category === item.id} color={category === item.id ? colors.primary : colors.muted}>{item.title}</AppText><AppText size={11} color={colors.muted}>{item.count}</AppText></Pressable>)}
      </View>
      <View style={styles.savedToggle}><Chip label="सभी" selected={!savedOnly} onPress={() => setSavedOnly(false)} /><Chip label={`सहेजे हुए (${bookmarks.filter((id) => id.startsWith(`${category}-`)).length})`} selected={savedOnly} onPress={() => setSavedOnly(true)} /></View>
      <Card tone="tint"><View style={styles.intro}><AppText size={14} color={colors.muted}>{selectedCategory.subtitle} · नमूना सूची</AppText><Pressable onPress={() => router.push('/bhajan')}><AppText size={13} bold color={colors.primary}>सभी भजन →</AppText></Pressable></View></Card>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {items.length ? items.map((item) => (
          <ItemRow key={item.id} title={item.title} subtitle={item.author ? `रचना: ${item.author}` : `${selectedCategory.title} · पूरा पाठ उपलब्ध नहीं`} trailing={<ChevronRight size={18} color={colors.muted} />} onPress={() => openItem(item.id)} />
        )) : <View style={styles.empty}><AppText size={16} bold>यहाँ अभी कुछ सहेजा नहीं गया</AppText><AppText size={13} color={colors.muted}>पाठक में बुकमार्क दबाकर जोड़ें।</AppText></View>}
      </Card>
      <AppText size={11} color={colors.muted}>सूची के शीर्षक नमूना हैं। पूरा पाठ और टीका सत्यापित सामग्री से जोड़े जाएँगे।</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  tabs: { minHeight: 58, borderWidth: 1, borderRadius: 14, flexDirection: 'row', overflow: 'hidden' },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 1 },
  savedToggle: { flexDirection: 'row', gap: 8 },
  intro: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  empty: { minHeight: 144, alignItems: 'center', justifyContent: 'center', gap: 4 },
});
