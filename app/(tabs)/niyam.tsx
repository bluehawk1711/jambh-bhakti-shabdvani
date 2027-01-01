import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Search, X } from 'lucide-react-native';
import { AppHeader, AppText, ActionButton, Card, Chip, IconButton, Screen, SearchField } from '../../src/components/ui';
import { NiyamCard } from '../../src/components/niyam-card';
import { rules } from '../../src/content/data';
import { showActionToast } from '../../src/feedback';
import { bundledContentQuery } from '../../src/repository';
import { useThemeColors } from '../../src/theme';
import { AdBanner } from '../../src/components/ad-banner';

const digits = new Intl.NumberFormat('hi-IN-u-nu-deva');
const categories = [
  { id: 'life', label: 'जीव दया', ids: [19, 23, 24] },
  { id: 'conduct', label: 'व्यवहार', ids: [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 21, 22, 25, 26, 27, 28] },
  { id: 'nature', label: 'पर्यावरण', ids: [10, 20, 29] },
];

export default function NiyamScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState<number | null>(1);
  const { data } = useQuery(bundledContentQuery);
  const ruleList = data?.rules ?? rules;
  const filtered = useMemo(() => {
    const category = categories.find((item) => item.id === filter);
    const needle = query.trim().toLocaleLowerCase('hi-IN').replace(/[०-९]/g, (digit) => String('०१२३४५६७८९'.indexOf(digit)));
    return ruleList.filter((item) => (!category || category.ids.includes(item.number)) &&
      (!needle || item.title.toLocaleLowerCase('hi-IN').includes(needle) || String(item.number).includes(needle)));
  }, [filter, query, ruleList]);
  const filters = [{ id: 'all', label: `सभी ${digits.format(ruleList.length)}` }, ...categories];
  const reset = () => {
    setQuery('');
    setFilter('all');
    showActionToast('सभी नियम दिखाए गए');
  };

  return (
    <Screen contentStyle={styles.content} mastheadTone="forest" masthead={
      <AppHeader
        title="२९ बिश्नोई नियम"
        subtitle="गुरु जम्भेश्वर भगवान द्वारा प्रदत्त"
        variant="editorial"
        tone="forest"
        position="बीस + नौ · बिश्नोई"
        onBack={() => router.navigate('/(tabs)')}
        feature={<AppText size={29} serif bold color={colors.forestMuted}>{digits.format(ruleList.length)}</AppText>}
        right={<IconButton icon={searchOpen ? X : Search} label={searchOpen ? 'नियम खोज बंद करें' : 'नियम खोजें'} round onPress={() => {
          setSearchOpen(!searchOpen);
          if (searchOpen && query) {
            setQuery('');
            showActionToast('खोज साफ़ की गई');
          }
        }} />}
      />
    }>
      {searchOpen ? <SearchField
        autoFocus
        value={query}
        onChangeText={setQuery}
        placeholder="नियम नंबर या विषय खोजें…"
        accessibilityLabel="नियम नंबर या विषय"
        onSubmitEditing={() => showActionToast(`${digits.format(filtered.length)} नियम मिले`, undefined, 'info')}
      /> : null}
      <View style={styles.filters}>
        {filters.map((item) => <Chip key={item.id} label={item.label} selected={filter === item.id} onPress={() => {
          if (filter !== item.id) {
            setFilter(item.id);
            setExpanded(null);
          }
        }} />)}
      </View>
      {query.trim() ? <AppText size={12} color={colors.muted}>{digits.format(filtered.length)} नियम मिले</AppText> : null}
      <View style={styles.list}>
        {filtered.map((item) => <NiyamCard
          key={item.id}
          rule={item}
          category={categories.find((category) => category.ids.includes(item.number))?.label}
          expanded={expanded === item.number}
          onToggle={() => setExpanded(expanded === item.number ? null : item.number)}
          onOpen={() => router.push(`/niyam/${item.number}`)}
        />)}
      </View>
      {!filtered.length ? <Card style={styles.empty}>
        <AppText size={18} bold>कोई नियम नहीं मिला</AppText>
        <AppText size={14} color={colors.muted}>दूसरा शब्द या नियम नंबर खोजें, या सभी नियमों पर लौटें।</AppText>
        <ActionButton title="सभी नियम दिखाएँ" onPress={reset} secondary />
      </Card> : null}
      <AdBanner placement="niyam" />
      <AppText size={12} color={colors.muted}>ये पारंपरिक धार्मिक नियम हैं। विस्तृत अर्थ सत्यापित सामग्री जुड़ने पर उपलब्ध होगा।</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: 16, paddingTop: 17 },
  filters: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  list: { gap: 13 },
  empty: { gap: 10, paddingVertical: 24 },
});
