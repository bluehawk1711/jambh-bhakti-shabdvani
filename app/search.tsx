import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronRight, X } from 'lucide-react-native';
import { AppHeader, AppText, BottomNav, Card, Chip, ItemRow, Screen, SearchField } from '../src/components/ui';
import { searchBundledContent } from '../src/repository';
import { useThemeColors } from '../src/theme';
import { showActionToast } from '../src/feedback';
import { AdBanner } from '../src/components/ad-banner';

const suggestions = ['मुकाम', 'सबद 5', 'अमावस्या', 'नियम 22'];
const typeLabels = { sabad: 'सबद', rule: 'नियम', bhakti: 'भक्ति', katha: 'कथा', dham: 'धाम', mela: 'आयोजन' };

export default function SearchScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const { q: initialQuery } = useLocalSearchParams<{ q?: string }>();
  const requestedQuery = typeof initialQuery === 'string' ? initialQuery.slice(0, 100) : '';
  const [query, setQuery] = useState(requestedQuery);
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => setQuery(requestedQuery), [requestedQuery]);
  const results = useMemo(() => searchBundledContent(query), [query]);
  const submitSearch = () => {
    const submitted = query.trim();
    if (!submitted) {
      showActionToast('खोज लिखें', 'हिंदी शब्द, सबद या नियम संख्या डालें।', 'info');
      return;
    }
    setRecent((items) => [submitted, ...items.filter((item) => item !== submitted)].slice(0, 5));
    showActionToast('खोज पूरी हुई', `${results.length} नतीजे`, 'info');
  };
  const openResult = (item: (typeof results)[number]) => {
    if (item.type === 'sabad') router.push(`/shabdvani/${item.id.replace('sabad-', '')}`);
    if (item.type === 'rule') router.push(`/niyam/${item.id.replace('rule-', '')}`);
    if (item.type === 'bhakti') {
      const type = item.id.startsWith('general-') ? 'bhajan' : item.id.split('-')[0];
      router.push(`/bhakti/${type}/${item.id}`);
    }
    if (item.type === 'katha') router.push(`/katha/${item.id.replace('katha-', '')}`);
    if (item.type === 'dham') router.push(`/dham/${item.id.replace('dham-', '')}`);
    if (item.type === 'mela') router.push(`/melas/${item.id.replace('mela-', '')}`);
  };
  return (
    <Screen footer={<BottomNav />} contentStyle={styles.content} masthead={
      <AppHeader
        variant="masthead"
        title="खोजें"
        subtitle="सबद, नियम, धाम, कथा या मेला खोजें"
      />
    }>
      <SearchField value={query} onChangeText={setQuery} onSubmitEditing={submitSearch} placeholder="सबद नंबर, नियम, धाम या मेला खोजें…" />
      {!query.trim() ? <>
        {recent.length ? <><AppText size={14} color={colors.muted}>हाल की खोज</AppText><View style={styles.chips}>{recent.map((item) => <Chip key={item} label={item} onPress={() => setQuery(item)} />)}</View></> : null}
        <AppText size={14} color={colors.muted}>सुझाव</AppText>
        <View style={styles.chips}>{suggestions.map((item) => <Chip key={item} label={item} onPress={() => setQuery(item)} />)}</View>
      </> : <>
        <View style={styles.resultHeading}><AppText size={18} serif bold>{results.length} नतीजे</AppText><Pressable onPress={() => { setQuery(''); showActionToast('खोज साफ़ की गई', undefined, 'info'); }} accessibilityRole="button" style={styles.clear}><X size={17} color={colors.primary} /><AppText size={13} bold color={colors.primary}>साफ़ करें</AppText></Pressable></View>
        {results.length ? <View>{results.map((item) => <ItemRow key={`${item.type}-${item.id}`} title={item.title} subtitle={item.subtitle || typeLabels[item.type]} trailing={<ChevronRight size={17} color={colors.muted} />} onPress={() => openResult(item)} />)}</View> : <Card style={styles.empty}><AppText size={19} bold>कोई परिणाम नहीं मिला</AppText><AppText size={14} color={colors.muted}>दूसरा हिंदी शब्द या सबद/नियम संख्या खोजें।</AppText></Card>}
      </>}
      <AdBanner placement="search" />
    </Screen>
  );
}

const styles = StyleSheet.create({ content: { paddingTop: 16, gap: 14 }, chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, resultHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, clear: { minHeight: 42, flexDirection: 'row', alignItems: 'center', gap: 4 }, empty: { minHeight: 170, alignItems: 'center', justifyContent: 'center' }, });
