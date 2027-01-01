import { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, Share, StyleSheet, View } from 'react-native';
import { ArrowLeft, Bus, CalendarDays, ChevronRight, Clock, Eye, Flame, Hotel, MapPin, Route, Share2, UtensilsCrossed, type LucideIcon } from 'lucide-react-native';
import { ActionButton, AppText, BottomNav, Card, Divider, IconButton, Screen, SectionHeading } from '../../src/components/ui';
import { DhamIllustration } from '../../src/components/dham-illustration';
import { dhams, events } from '../../src/content/data';
import { useThemeColors } from '../../src/theme';
import { showActionToast } from '../../src/feedback';
import { AdBanner } from '../../src/components/ad-banner';
import { createDhamShareUrl } from '../../src/links/deep-links';

function facilityIcon(facility: string): LucideIcon {
  if (facility.includes('हवन')) return Flame;
  if (facility.includes('प्रसाद')) return UtensilsCrossed;
  if (facility.includes('आवास')) return Hotel;
  if (facility.includes('किमी') || facility.includes('मार्ग')) return Bus;
  return MapPin;
}

export default function DhamDetailScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const [archWidth, setArchWidth] = useState(0);
  const dham = dhams.find((item) => item.id === slug);

  if (!dham) {
    return <Screen footer={<BottomNav />}><SectionHeading title="धाम नहीं मिला" /><ActionButton title="धाम सूची खोलें" secondary onPress={() => router.replace('/dham')} /></Screen>;
  }

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/dham');
  };
  const dhamIndex = dhams.findIndex((item) => item.id === dham.id);
  const nextDham = dhams[(dhamIndex + 1) % dhams.length];
  const event = dham.id === 'mukam' ? events.find((item) => item.id === 'mukam-phalguna') : undefined;
  const detail = dham.detail;
  const archHeight = archWidth ? Math.min(200, Math.max(148, Math.round(archWidth * 0.56))) : 184;
  const archRadius = archWidth ? archWidth / 2 : 180;
  const shareDham = async () => {
    try {
      const result = await Share.share({ message: `${dham.name} · ${dham.subtitle}, ${dham.place}\n${createDhamShareUrl(dham.id)}\nजम्भ भक्ति` });
      if (result.action === Share.sharedAction) showActionToast('धाम साझा किया गया', dham.name);
    } catch {
      showActionToast('साझा नहीं हो सका', 'फिर से कोशिश करें।', 'warning');
    }
  };

  return (
    <Screen
      contentStyle={styles.content}
      footer={<BottomNav />}
      mastheadTone="saffron"
      masthead={
        <View style={[styles.hero, { backgroundColor: colors.heroBackground }]}>
          <View style={styles.heroTop}>
            <IconButton icon={ArrowLeft} label="पीछे जाएँ" tone="masthead" onPress={goBack} />
            <View style={[styles.heroTag, { backgroundColor: colors.heroAccent }]}>
              <AppText size={12} bold color={colors.heroOnAccent} style={styles.center}>{dham.place} • {detail?.tag ?? dham.subtitle}</AppText>
            </View>
            <IconButton icon={Share2} label="तीर्थ विवरण साझा करें" tone="mastheadSurface" onPress={shareDham} />
          </View>
          <View
            onLayout={(layoutEvent) => {
              const next = Math.round(layoutEvent.nativeEvent.layout.width);
              if (next > 0 && Math.abs(next - archWidth) > 1) setArchWidth(next);
            }}
            style={[
              styles.arch,
              { borderColor: colors.heroAccent, borderTopLeftRadius: archRadius, borderTopRightRadius: archRadius },
            ]}
          >
            <DhamIllustration id={dham.id} detail height={archHeight} />
          </View>
          <View style={styles.heroCopy}>
            <AppText accessibilityRole="header" size={26} serif bold color={colors.heroText} style={styles.center}>{dham.name}</AppText>
            <AppText size={13} color={colors.heroMuted} style={styles.center}>{detail?.location ?? `${dham.subtitle} · ${dham.place}`}</AppText>
          </View>
        </View>
      }
    >
      <View style={styles.bento}>
        <View style={[styles.bentoCard, { backgroundColor: colors.primary }]}>
          <Clock size={20} color={colors.onPrimary} />
          <View style={styles.bentoCopy}>
            <AppText size={11} bold color={colors.onPrimary}>दर्शन समय</AppText>
            <AppText size={16} bold color={colors.onPrimary}>{detail?.darshanTime ?? 'जानकारी उपलब्ध नहीं'}</AppText>
          </View>
        </View>
        <View style={[styles.bentoCard, { backgroundColor: colors.forest }]}>
          <CalendarDays size={20} color={colors.forestText} />
          <View style={styles.bentoCopy}>
            <AppText size={11} bold color={colors.forestText}>प्रमुख मेला</AppText>
            <AppText size={16} bold color={colors.forestText}>{detail?.fair ?? 'जानकारी उपलब्ध नहीं'}</AppText>
          </View>
        </View>
      </View>

      <Card style={[styles.historyCard, { backgroundColor: colors.accentTint }]}>
        <AppText size={16} bold>पावन महत्व एवं इतिहास</AppText>
        <AppText size={14} color={colors.muted}>{detail?.history ?? 'इस धाम का सत्यापित परिचय और इतिहास अभी उपलब्ध नहीं है। प्रमाणित स्रोत मिलने पर जोड़ा जाएगा।'}</AppText>
      </Card>

      <Card style={styles.facilityCard}>
        <AppText size={16} bold>यात्री सुविधाएं</AppText>
        {detail?.facilities.length ? (
          <View style={styles.facilityGrid}>
            {detail.facilities.map((facility) => {
              const Icon = facilityIcon(facility);
              return (
                <View key={facility} style={[styles.facilityItem, { backgroundColor: colors.background, borderColor: colors.divider }]}>
                  <Icon size={18} color={colors.primary} />
                  <AppText size={13} bold style={styles.facilityText}>{facility}</AppText>
                </View>
              );
            })}
          </View>
        ) : (
          <AppText size={13} color={colors.muted}>यात्री सुविधाओं की सत्यापित जानकारी अभी उपलब्ध नहीं है।</AppText>
        )}
      </Card>

      <View style={styles.infoCard}>
        <View style={styles.infoHeading}>
          <Eye size={18} color={colors.primary} />
          <View style={styles.infoCopy}>
            <AppText size={16} bold>क्या देखें</AppText>
            <AppText size={13} color={colors.muted}>दर्शन संबंधी सत्यापित जानकारी अभी उपलब्ध नहीं है।</AppText>
          </View>
        </View>
        <Divider />
        <View style={styles.infoHeading}>
          <Route size={18} color={colors.primary} />
          <View style={styles.infoCopy}>
            <AppText size={16} bold>कैसे पहुँचें</AppText>
            <AppText size={13} color={colors.muted}>सत्यापित मार्ग और दूरी अभी उपलब्ध नहीं हैं।</AppText>
          </View>
        </View>
      </View>

      {event ? (
        <Pressable accessibilityRole="button" accessibilityLabel={`${event.title} का विवरण खोलें`} onPress={() => router.push(`/melas/${event.id}`)} style={({ pressed }) => [{ opacity: pressed ? 0.82 : 1 }]}>
          <Card style={[styles.eventLink, { backgroundColor: colors.primary, borderColor: colors.primary }]}>
            <View style={styles.eventCopy}>
              <View style={styles.eventHeading}><CalendarDays size={15} color={colors.onPrimary} /><AppText size={12} bold color={colors.onPrimary}>मेला और दिवस</AppText></View>
              <AppText size={15} bold color={colors.onPrimary}>{event.title} · {event.dateLabel}</AppText>
            </View>
            <View style={[styles.arrowCircle, { backgroundColor: colors.heroAccent }]}><ChevronRight size={19} color={colors.primary} /></View>
          </Card>
        </Pressable>
      ) : null}

      {nextDham && nextDham.id !== dham.id ? (
        <>
          <SectionHeading title="अगला धाम" />
          <Pressable accessibilityRole="button" accessibilityLabel={`अगला धाम खोलें: ${nextDham.name}`} onPress={() => router.push(`/dham/${nextDham.id}`)} style={({ pressed }) => [styles.nextDhamPressable, { opacity: pressed ? 0.78 : 1 }]}>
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

      <AdBanner placement="dham-detail" />
      <AppText size={11} color={colors.muted}>स्थल का सांकेतिक चित्र। मार्ग, समय और सुविधाएँ स्थानीय स्रोत से जाँचें।</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16, gap: 16 },
  hero: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 20, gap: 12, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  heroTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  heroTag: { flex: 1, minWidth: 0, borderRadius: 16, paddingHorizontal: 10, paddingVertical: 4, alignItems: 'center', justifyContent: 'center' },
  center: { textAlign: 'center' },
  arch: { width: '100%', borderWidth: 1, borderBottomLeftRadius: 12, borderBottomRightRadius: 12, overflow: 'hidden' },
  heroCopy: { alignItems: 'center', gap: 2 },
  bento: { flexDirection: 'row', alignItems: 'stretch', gap: 12 },
  bentoCard: { flex: 1, minWidth: 0, borderRadius: 16, padding: 14, gap: 10, justifyContent: 'space-between', minHeight: 92 },
  bentoCopy: { gap: 2 },
  historyCard: { gap: 6, borderRadius: 18 },
  facilityCard: { gap: 10 },
  facilityGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  facilityItem: { flexGrow: 1, flexBasis: '46%', minWidth: 0, minHeight: 46, borderRadius: 12, borderWidth: StyleSheet.hairlineWidth, paddingHorizontal: 10, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', gap: 7 },
  facilityText: { flex: 1, minWidth: 0 },
  infoCard: { paddingVertical: 6, gap: 12 },
  infoHeading: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  infoCopy: { flex: 1, minWidth: 0, gap: 2 },
  eventLink: { minHeight: 84, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 10 },
  eventHeading: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  eventCopy: { flex: 1, minWidth: 0, gap: 2 },
  arrowCircle: { width: 44, height: 44, flexShrink: 0, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  nextDhamPressable: { width: '100%' },
  nextDhamCard: { minHeight: 84, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 10 },
  nextDhamImage: { width: 56, height: 56, flexShrink: 0, borderRadius: 12, overflow: 'hidden' },
  nextDhamCopy: { flex: 1, minWidth: 0, gap: 2 },
});
