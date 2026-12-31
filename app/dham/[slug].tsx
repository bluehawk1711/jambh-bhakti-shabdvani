import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, Share, StyleSheet, View, useWindowDimensions } from 'react-native';
import { CalendarDays, ChevronRight, Eye, MapPin, Route, Share2 } from 'lucide-react-native';
import { ActionButton, AppHeader, AppText, BottomNav, Card, Divider, IconButton, Screen, SectionHeading } from '../../src/components/ui';
import { DhamIllustration } from '../../src/components/dham-illustration';
import { dhams, events } from '../../src/content/data';
import { useThemeColors } from '../../src/theme';
import { showActionToast } from '../../src/feedback';

export default function DhamDetailScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const { width } = useWindowDimensions();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const dham = dhams.find((item) => item.id === slug);

  if (!dham) {
    return <Screen footer={<BottomNav />}><AppHeader title="धाम नहीं मिला" /><ActionButton title="धाम सूची खोलें" secondary onPress={() => router.replace('/dham')} /></Screen>;
  }

  const dhamIndex = dhams.findIndex((item) => item.id === dham.id);
  const nextDham = dhams[(dhamIndex + 1) % dhams.length];
  const event = dham.id === 'mukam' ? events.find((item) => item.id === 'mukam-phalguna') : undefined;
  const shareDham = async () => {
    try {
      const result = await Share.share({ message: `${dham.name} · ${dham.subtitle}, ${dham.place}\nजम्भ भक्ति` });
      if (result.action === Share.sharedAction) showActionToast('धाम साझा किया गया', dham.name);
    } catch {
      showActionToast('साझा नहीं हो सका', 'फिर से कोशिश करें।', 'warning');
    }
  };

  return (
    <Screen footer={<BottomNav />} contentStyle={styles.content}>
      <AppHeader title={dham.name} right={<IconButton icon={Share2} label="धाम साझा करें" onPress={shareDham} quiet />} />

      <Card style={styles.heroCard}>
        <DhamIllustration id={dham.id} detail height={Math.round((Math.min(width, 430) - 32) * 0.56)} />
        <View style={styles.heroCopy}>
          <View style={styles.location}><MapPin size={15} color={colors.primary} /><AppText size={12} bold color={colors.primary}>{dham.subtitle} · {dham.place}</AppText></View>
          <AppText size={12} color={colors.muted}>स्थल का सांकेतिक चित्र</AppText>
        </View>
      </Card>

      <View style={styles.infoCard}>
        <View style={styles.infoHeading}><Eye size={18} color={colors.primary} /><View style={styles.eventCopy}><AppText size={16} bold>क्या देखें</AppText><AppText size={14} color={colors.muted}>दर्शन संबंधी सत्यापित जानकारी अभी उपलब्ध नहीं है।</AppText></View></View>
        <Divider />
        <View style={styles.infoHeading}><Route size={18} color={colors.primary} /><View style={styles.eventCopy}><AppText size={16} bold>कैसे पहुँचें</AppText><AppText size={14} color={colors.muted}>सत्यापित मार्ग और दूरी अभी उपलब्ध नहीं हैं।</AppText></View></View>
      </View>

      {event ? (
        <Pressable accessibilityRole="button" accessibilityLabel={`${event.title} का विवरण खोलें`} onPress={() => router.push(`/melas/${event.id}`)} style={({ pressed }) => ({ opacity: pressed ? 0.72 : 1 })}>
          <Card style={[styles.eventLink, { backgroundColor: colors.accentTint }]}>
            <View style={styles.eventCopy}>
              <View style={styles.eventHeading}><CalendarDays size={15} color={colors.primary} /><AppText size={12} bold color={colors.primary}>मेला और दिवस</AppText></View>
              <AppText size={15} bold>{event.title} · {event.dateLabel}</AppText>
            </View>
            <View style={[styles.arrowCircle, { backgroundColor: colors.surface }]}><ChevronRight size={19} color={colors.primary} /></View>
          </Card>
        </Pressable>
      ) : null}

      {nextDham && nextDham.id !== dham.id ? (
        <>
          <SectionHeading title="अगला धाम" />
          <Pressable accessibilityRole="button" accessibilityLabel={`अगला धाम खोलें: ${nextDham.name}`} onPress={() => router.push(`/dham/${nextDham.id}`)} style={({ pressed }) => [styles.nextDhamPressable, { opacity: pressed ? 0.72 : 1 }]}>
            <Card style={styles.nextDhamCard}>
              <View style={styles.nextDhamImage}><DhamIllustration id={nextDham.id} height={56} /></View>
              <View style={styles.nextDhamCopy}>
                <AppText size={15} bold>{nextDham.name}</AppText>
                <AppText size={12} color={colors.muted}>{nextDham.subtitle} · {nextDham.place}</AppText>
              </View>
              <View style={[styles.arrowCircle, { backgroundColor: colors.tint }]}><ChevronRight size={19} color={colors.primary} /></View>
            </Card>
          </Pressable>
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: 14 },
  heroCard: { padding: 0, overflow: 'hidden' },
  heroCopy: { padding: 16, gap: 4 },
  location: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  infoCard: { paddingVertical: 6, gap: 12 },
  infoHeading: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  eventLink: { minHeight: 84, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 10 },
  eventHeading: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  eventCopy: { flex: 1, minWidth: 0, gap: 2 },
  arrowCircle: { width: 44, height: 44, flexShrink: 0, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  nextDhamPressable: { width: '100%' },
  nextDhamCard: { minHeight: 84, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 10 },
  nextDhamImage: { width: 56, height: 56, flexShrink: 0, borderRadius: 12, overflow: 'hidden' },
  nextDhamCopy: { flex: 1, minWidth: 0, gap: 2 },
});
