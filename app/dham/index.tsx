import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { AppHeader, AppText, BottomNav, Card, Screen } from '../../src/components/ui';
import { DhamIllustration } from '../../src/components/dham-illustration';
import { dhams } from '../../src/content/data';
import { useThemeColors } from '../../src/theme';

export default function DhamDirectoryScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const lead = dhams[0];
  return (
    <Screen footer={<BottomNav />} contentStyle={{ gap: 14 }}>
      <AppHeader title="धाम दर्शन" subtitle="जाम्भोजी से जुड़े पवित्र स्थान" />
      <Pressable onPress={() => router.push(`/dham/${lead.id}`)} accessibilityRole="button">
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <DhamIllustration id={lead.id} height={185} />
          <View style={styles.leadCopy}><View style={{ flex: 1 }}><AppText size={20} serif bold>{lead.name}</AppText><AppText size={13} color={colors.muted}>{lead.subtitle} · {lead.place}</AppText></View><ChevronRight size={21} color={colors.primary} /></View>
        </Card>
      </Pressable>
      <View style={styles.grid}>
        {dhams.slice(1).map((dham) => (
          <Pressable key={dham.id} onPress={() => router.push(`/dham/${dham.id}`)} accessibilityRole="button" style={[styles.tile, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
            <DhamIllustration id={dham.id} height={100} />
            <View style={{ padding: 11, gap: 2 }}><AppText size={15} bold>{dham.name}</AppText><AppText size={12} color={colors.muted}>{dham.subtitle}</AppText></View>
          </Pressable>
        ))}
      </View>
      <AppText size={11} color={colors.muted}>सभी चित्र प्रतीकात्मक हैं, किसी वास्तविक धाम की तस्वीर नहीं। मार्ग और परिचय सत्यापित स्रोत से जोड़े जाएँगे।</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({ leadCopy: { flexDirection: 'row', alignItems: 'center', padding: 15, gap: 8 }, grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 }, tile: { width: '47.2%', borderWidth: 1, borderRadius: 16, overflow: 'hidden' }, });
