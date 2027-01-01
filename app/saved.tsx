import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Bookmark } from 'lucide-react-native';
import { ActionButton, AppHeader, AppText, BottomNav, Card, Chip, ItemRow, Screen } from '../src/components/ui';
import { bhaktiItems, kathas, rules, sabads } from '../src/content/data';
import { useAppStore } from '../src/store';
import { useThemeColors } from '../src/theme';
import { showActionToast } from '../src/feedback';
import { AdBanner } from '../src/components/ad-banner';

const groups = ['सबद', 'भक्ति', 'कथा', 'नियम'] as const;
const browse = { सबद: '/(tabs)/shabdvani', भक्ति: '/bhakti', कथा: '/katha', नियम: '/(tabs)/niyam' } as const;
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
    <Screen footer={<BottomNav />} contentStyle={styles.content} masthead={
      <AppHeader
        variant="masthead"
        title="सहेजे हुए"
        subtitle="आपके बुकमार्क और सहेजे पाठ"
      />
    }>
      <View style={styles.tabs}>{groups.map((item) => <Chip key={item} label={item} selected={group === item} onPress={() => setGroup(item)} />)}</View>
      {list.length ? <View>{list.map((item) => (
        <ItemRow key={item.id} title={item.title} subtitle={item.subtitle} onPress={() => router.push(item.route as never)}
          accessory={<Pressable style={styles.remove} accessibilityRole="button" accessibilityLabel={`${item.title} का बुकमार्क हटाएँ`} onPress={() => { toggleBookmark(item.id); showActionToast('सहेजे हुए पाठ से हटाया', item.title); }}>
            <Bookmark size={20} fill={colors.primary} color={colors.primary} />
          </Pressable>}
        />
      ))}</View> : <Card tone="tint" style={styles.empty}>
        <Bookmark size={25} color={colors.primary} />
        <AppText size={18} serif bold>यह सूची अभी खाली है</AppText>
        <AppText size={13} color={colors.muted}>पढ़ते समय बुकमार्क दबाकर पाठ यहाँ रखें।</AppText>
        <ActionButton title={`${group} देखें`} secondary onPress={() => router.push(browse[group])} />
      </Card>}
      <AdBanner placement="saved" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16, gap: 14 },
  tabs: { flexDirection: 'row', gap: 5, flexWrap: 'wrap' },
  empty: { alignItems: 'flex-start', gap: 10 },
  remove: { minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
});
