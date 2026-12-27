import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';
import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react-native';
import { AppHeader, AppText, BottomNav, Card, Screen } from '../../src/components/ui';
import { DhamIllustration } from '../../src/components/dham-illustration';
import { dhams, events } from '../../src/content/data';
import { useThemeColors } from '../../src/theme';

export default function DhamDetailScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const dham = dhams.find((item) => item.id === slug);
  if (!dham) return <Screen footer={<BottomNav />}><AppHeader title="धाम नहीं मिला" /><Card><AppText>धाम सूची से कोई स्थान चुनें।</AppText></Card></Screen>;
  const event = events.find((item) => item.id === 'mukam-phalguna');
  return (
    <Screen footer={<BottomNav />} contentStyle={{ gap: 15 }}>
      <AppHeader title={dham.name} />
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <DhamIllustration id={dham.id} height={220} />
        <ViewPad>
          <AppText size={23} serif bold>{dham.name}</AppText>
          <AppText size={14} color={colors.muted}>{dham.subtitle} · {dham.place}</AppText>
          <AppText size={13} color={colors.muted}>परिचय और दर्शन संबंधी सत्यापित जानकारी उपलब्ध होने पर जोड़ी जाएगी।</AppText>
        </ViewPad>
      </Card>
      <Card><AppText size={17} bold>क्या देखें</AppText><AppText size={14} color={colors.muted}>स्थल से जुड़ा प्रामाणिक विवरण अभी उपलब्ध नहीं है।</AppText></Card>
      <Card><AppText size={17} bold>कैसे पहुँचें</AppText><AppText size={14} color={colors.muted}>मार्ग, दूरी और यात्रा जानकारी सत्यापित होने पर जोड़ी जाएगी।</AppText></Card>
      {dham.id === 'mukam' && event ? <Pressable onPress={() => router.push(`/melas/${event.id}`)}><Card tone="tint"><AppText size={15} bold>मेला और दिवस</AppText><AppText size={13} color={colors.muted}>{event.title} · नमूना तिथि</AppText><ChevronRight size={18} color={colors.primary} /></Card></Pressable> : null}
      <AppText size={11} color={colors.muted}>चित्र प्रतीकात्मक है और किसी विशेष स्थल का फोटो नहीं।</AppText>
    </Screen>
  );
}

function ViewPad({ children }: { children: ReactNode }) {
  return <View style={{ padding: 16, gap: 5 }}>{children}</View>;
}
