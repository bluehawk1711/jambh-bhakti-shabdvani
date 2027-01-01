import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { AppHeader, AppText, BottomNav, Card, Chip, ItemRow, Screen, SearchField } from '../../src/components/ui';
import { kathas } from '../../src/content/data';
import { useThemeColors } from '../../src/theme';
import { AdBanner } from '../../src/components/ad-banner';

const series = ['समराथल', 'सेंसेजी', 'युधिष्ठिर', 'जैतसी'];

export default function KathaDirectoryScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const [selected, setSelected] = useState(series[0]);
  const [query, setQuery] = useState('');
  const items = useMemo(() => kathas.filter((item) => item.series === selected && (!query || `${item.title} ${item.series} ${item.part}`.toLocaleLowerCase('hi-IN').includes(query.toLocaleLowerCase('hi-IN')))), [query, selected]);
  return (
    <Screen footer={<BottomNav />} contentStyle={styles.content} masthead={
      <AppHeader
        variant="masthead"
        title="कथाएँ"
        subtitle="जाम्भोजी और समराथल से जुड़ी कथाएँ"
      />
    }>
      <SearchField value={query} onChangeText={setQuery} placeholder="कथा या श्रृंखला खोजें…" accessibilityLabel="कथा खोजें" />
      <View style={styles.filters}>{series.map((item) => <Chip key={item} label={item} selected={selected === item} onPress={() => setSelected(item)} />)}</View>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {items.length ? items.map((item) => (
          <ItemRow key={item.id} title={item.title} leading={<View style={[styles.partBadge, { backgroundColor: colors.tint }]}><AppText size={14} bold color={colors.primary}>{item.part}</AppText><AppText size={10} color={colors.muted}>भाग</AppText></View>} trailing={<ChevronRight size={18} color={colors.muted} />} onPress={() => router.push(`/katha/${item.id}`)} />
        )) : <View style={styles.empty}><AppText size={16} bold>इस श्रृंखला में अभी पाठ नहीं है</AppText><AppText size={13} color={colors.muted}>दूसरी श्रृंखला चुनें।</AppText></View>}
      </Card>
      <AdBanner placement="katha" />
      <AppText size={11} color={colors.muted}>कथा का पूरा पाठ उपलब्ध होने पर यहाँ जोड़ा जाएगा।</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({ content: { paddingTop: 16, gap: 14 }, filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, partBadge: { width: 43, height: 43, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }, empty: { minHeight: 130, alignItems: 'center', justifyContent: 'center', gap: 5 }, });
