import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { AppHeader, AppText, Card, Chip, Screen, SearchField, ItemRow } from '../../src/components/ui';
import { rules } from '../../src/content/data';
import { bundledContentQuery } from '../../src/repository';
import { useThemeColors } from '../../src/theme';

const filters = [
  { id: 'all', label: 'सभी 29', ids: rules.map((rule) => rule.number) },
  { id: 'practice', label: 'दिनचर्या और भक्ति', ids: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 17, 18] },
  { id: 'speech', label: 'मन और वाणी', ids: [11, 12, 13, 14, 15, 16, 21, 22] },
  { id: 'life', label: 'जीव एवं प्रकृति', ids: [19, 20, 23, 24, 25, 26, 27, 28, 29] },
];

export default function NiyamScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const { data } = useQuery(bundledContentQuery);
  const ruleList = data?.rules ?? rules;
  const filtered = useMemo(() => {
    const selected = filters.find((item) => item.id === filter) ?? filters[0];
    const needle = query.trim().toLocaleLowerCase('hi-IN');
    return ruleList.filter((item) => selected.ids.includes(item.number) && (!needle || item.title.toLocaleLowerCase('hi-IN').includes(needle) || String(item.number).includes(needle)));
  }, [filter, query, ruleList]);
  return (
    <Screen contentStyle={{ gap: 14 }}>
      <AppHeader title="उनतीस नियम" subtitle="समराथल धोरे पर जाम्भोजी के बताए 29 नियम" back={false} />
      <SearchField value={query} onChangeText={setQuery} placeholder="नियम नंबर या विषय खोजें…" accessibilityLabel="नियम खोजें" />
      <View style={styles.filters}>
        {filters.map((item) => <Chip key={item.id} label={item.label} selected={filter === item.id} onPress={() => setFilter(item.id)} />)}
      </View>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {filtered.length ? filtered.map((item) => (
          <ItemRow
            key={item.id}
            title={item.title}
            leading={<AppText size={13} color={colors.primary}>{item.number}</AppText>}
            trailing={<ChevronRight size={18} color={colors.muted} />}
            onPress={() => router.push(`/niyam/${item.number}`)}
          />
        )) : <View style={styles.empty}><AppText size={17} bold>कोई परिणाम नहीं मिला</AppText><AppText size={13} color={colors.muted}>दूसरा शब्द या नियम नंबर खोजें।</AppText></View>}
      </Card>
      <AppText size={12} color={colors.muted}>ये पारंपरिक धार्मिक नियम हैं। विस्तृत अर्थ सत्यापित सामग्री जुड़ने पर उपलब्ध होगा।</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({ filters: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' }, empty: { minHeight: 150, justifyContent: 'center', alignItems: 'center', gap: 5 }, });
