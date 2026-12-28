import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Bookmark, ChevronRight } from 'lucide-react-native';
import { AppHeader, AppText, BottomNav, Card, Chip, ItemRow, Screen } from '../src/components/ui';
import { bhaktiItems, kathas, rules, sabads } from '../src/content/data';
import { useAppStore } from '../src/store';
import { useThemeColors } from '../src/theme';
import { showActionToast } from '../src/feedback';

const groups = ['सबद', 'भक्ति', 'कथा', 'नियम'] as const;
type Group = (typeof groups)[number];

export default function SavedScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const [group, setGroup] = useState<Group>('सबद');
  const bookmarks = useAppStore((state) => state.bookmarks);
  const toggleBookmark = useAppStore((state) => state.toggleBookmark);
  const list = useMemo(() => {
    const ids = bookmarks.filter((id) => {
      if (group === 'सबद') return id.startsWith('sabad-');
      if (group === 'नियम') return id.startsWith('rule-');
      if (group === 'कथा') return id.startsWith('katha-');
      return !id.startsWith('sabad-') && !id.startsWith('rule-') && !id.startsWith('katha-');
    });
    return ids.map((id) => {
      const sabad = sabads.find((item) => item.id === id);
      if (sabad) return { id, title: sabad.title, subtitle: `सबद ${sabad.number}`, route: `/shabdvani/${sabad.number}` };
      const rule = rules.find((item) => item.id === id);
      if (rule) return { id, title: rule.title, subtitle: `नियम ${rule.number}`, route: `/niyam/${rule.number}` };
      const bhakti = bhaktiItems.find((item) => item.id === id);
      if (bhakti) return { id, title: bhakti.title, subtitle: bhakti.category, route: `/bhakti/${bhakti.type}/${bhakti.id}` };
      const kathaId = id.replace(/^katha-/, '');
      const katha = kathas.find((item) => item.id === kathaId);
      if (katha) return { id, title: katha.title, subtitle: `${katha.series} · भाग ${katha.part}`, route: `/katha/${katha.id}` };
      return null;
    }).filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [bookmarks, group]);

  return (
    <Screen footer={<BottomNav />} contentStyle={{ gap: 14 }}>
      <AppHeader title="सहेजे हुए" />
      <View style={styles.tabs}>{groups.map((item) => <Chip key={item} label={item} selected={group === item} onPress={() => setGroup(item)} />)}</View>
      {list.length ? <Card style={{ padding: 0, overflow: 'hidden' }}>{list.map((item) => <ItemRow key={item.id} title={item.title} subtitle={item.subtitle} trailing={<Pressable accessibilityRole="button" accessibilityLabel="सहेजना हटाएँ" onPress={() => { toggleBookmark(item.id); showActionToast('सहेजे हुए पाठ से हटाया', item.title); }}><Bookmark size={20} fill={colors.primary} color={colors.primary} /></Pressable>} onPress={() => router.push(item.route as never)} />)}</Card> : <Card tone="tint" style={styles.empty}><Bookmark size={27} color={colors.muted} /><AppText size={17} bold>अभी कुछ सहेजा नहीं गया</AppText><AppText size={13} color={colors.muted} style={{ textAlign: 'center' }}>पढ़ते समय बुकमार्क दबाकर सबद, आरती, कथा या नियम यहाँ रखें।</AppText><Pressable onPress={() => router.push('/(tabs)/shabdvani')}><AppText size={14} bold color={colors.primary}>शब्दवाणी खोलें ›</AppText></Pressable></Card>}
    </Screen>
  );
}

const styles = StyleSheet.create({ tabs: { flexDirection: 'row', gap: 5, flexWrap: 'wrap' }, empty: { minHeight: 230, alignItems: 'center', justifyContent: 'center', gap: 8 }, });
