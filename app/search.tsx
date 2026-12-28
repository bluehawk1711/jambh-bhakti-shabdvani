import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { X } from 'lucide-react-native';
import { AppHeader, AppText, BottomNav, Card, Chip, ItemRow, Screen, SearchField } from '../src/components/ui';
import { searchBundledContent } from '../src/repository';
import { useThemeColors } from '../src/theme';
import { showActionToast } from '../src/feedback';

const suggestions = ['मुकाम', 'सबद 5', 'अमावस्या', 'नियम 22'];

export default function SearchScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState<string[]>([]);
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
    <Screen footer={<BottomNav />} contentStyle={{ gap: 14 }}>
      <AppHeader title="खोजें" />
      <SearchField value={query} onChangeText={setQuery} onSubmitEditing={submitSearch} placeholder="सबद नंबर, नियम, धाम या मेला खोजें…" />
      {!query ? <>
        {recent.length ? <><AppText size={14} color={colors.muted}>हाल की खोज</AppText><View style={styles.chips}>{recent.map((item) => <Chip key={item} label={item} onPress={() => setQuery(item)} />)}</View></> : null}
        <AppText size={14} color={colors.muted}>सुझाव</AppText>
        <View style={styles.chips}>{suggestions.map((item) => <Chip key={item} label={item} onPress={() => setQuery(item)} />)}</View>
        <Card tone="tint"><AppText size={15} bold>ऑफ़लाइन खोज</AppText><AppText size={13} color={colors.muted}>सबद शीर्षक, नियम, कथा, धाम और नमूना मेलों में खोजें।</AppText></Card>
      </> : <>
        <View style={styles.resultHeading}><AppText size={18} serif bold>{results.length} नतीजे</AppText><Pressable onPress={() => { setQuery(''); showActionToast('खोज साफ़ की गई', undefined, 'info'); }} accessibilityRole="button" style={styles.clear}><X size={17} color={colors.primary} /><AppText size={13} bold color={colors.primary}>साफ़ करें</AppText></Pressable></View>
        {results.length ? <Card style={{ padding: 0, overflow: 'hidden' }}>{results.map((item) => <ItemRow key={`${item.type}-${item.id}`} title={item.title} subtitle={`${item.type} · ${item.subtitle ?? ''}`} onPress={() => openResult(item)} />)}</Card> : <Card style={styles.empty}><AppText size={19} bold>कोई परिणाम नहीं मिला</AppText><AppText size={14} color={colors.muted}>दूसरा हिंदी शब्द या सबद/नियम संख्या खोजें।</AppText></Card>}
      </>}
    </Screen>
  );
}

const styles = StyleSheet.create({ chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, resultHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, clear: { minHeight: 42, flexDirection: 'row', alignItems: 'center', gap: 4 }, empty: { minHeight: 170, alignItems: 'center', justifyContent: 'center' }, });
