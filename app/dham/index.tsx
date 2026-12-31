import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { AppHeader, AppText, BottomNav, Card, Chip, Screen, SearchField } from '../../src/components/ui';
import { DhamIllustration } from '../../src/components/dham-illustration';
import { dhams } from '../../src/content/data';
import { useThemeColors } from '../../src/theme';

export default function DhamDirectoryScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const [region, setRegion] = useState('सभी धाम');
  const [query, setQuery] = useState('');
  const regions = ['सभी धाम', 'बीकानेर', 'नागौर', 'जोधपुर', 'फलौदी', 'नोखा'];
  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase('hi-IN');
    return dhams.filter((dham) => {
      const matchesRegion = region === 'सभी धाम' || dham.place === region;
      const matchesQuery = !needle || `${dham.name} ${dham.subtitle} ${dham.place}`.toLocaleLowerCase('hi-IN').includes(needle);
      return matchesRegion && matchesQuery;
    });
  }, [query, region]);
  const lead = filtered[0];
  return (
    <Screen footer={<BottomNav />} contentStyle={{ gap: 14 }}>
      <AppHeader title="मंदिर एवं पवित्र धाम" subtitle="बिश्नोई समाज के प्रमुख तीर्थ स्थल" />
      <SearchField value={query} onChangeText={setQuery} placeholder="धाम, स्थान या नाम खोजें…" accessibilityLabel="धाम और स्थान खोजें" />
      <View style={styles.filters}>{regions.map((item) => <Chip key={item} label={item} selected={region === item} onPress={() => setRegion(item)} />)}</View>
      {lead ? <Pressable onPress={() => router.push(`/dham/${lead.id}`)} accessibilityRole="button" accessibilityLabel={`${lead.name} का विवरण खोलें`}>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <DhamIllustration id={lead.id} height={185} />
          <View style={styles.leadCopy}><View style={{ flex: 1 }}><AppText size={20} serif bold>{lead.name}</AppText><AppText size={13} color={colors.muted}>{lead.subtitle} · {lead.place}</AppText></View><ChevronRight size={21} color={colors.primary} /></View>
        </Card>
      </Pressable> : null}
      <View style={styles.grid}>
        {filtered.slice(1).map((dham) => (
          <Pressable key={dham.id} onPress={() => router.push(`/dham/${dham.id}`)} accessibilityRole="button" style={[styles.tile, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
            <DhamIllustration id={dham.id} height={100} />
            <View style={{ padding: 11, gap: 2 }}><AppText size={15} bold>{dham.name}</AppText><AppText size={12} color={colors.muted}>{dham.subtitle}</AppText></View>
          </Pressable>
        ))}
      </View>
      {!filtered.length ? <Card style={styles.empty}><AppText size={16} bold>कोई धाम नहीं मिला</AppText><AppText size={13} color={colors.muted}>दूसरा स्थान या नाम खोजें।</AppText></Card> : null}
      <AppText size={11} color={colors.muted}>सभी चित्र प्रतीकात्मक हैं, किसी वास्तविक धाम की तस्वीर नहीं। मार्ग और परिचय सत्यापित स्रोत से जोड़े जाएँगे।</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  leadCopy: { flexDirection: 'row', alignItems: 'center', padding: 15, gap: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 },
  tile: { width: '47.2%', borderWidth: 1, borderRadius: 16, overflow: 'hidden' },
  empty: { minHeight: 130, alignItems: 'center', justifyContent: 'center' },
});
