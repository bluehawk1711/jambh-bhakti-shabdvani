import { Image, Pressable, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { useRouter } from 'expo-router';
import { BookOpen, ChevronRight, Landmark } from 'lucide-react-native';
import { AppHeader, AppText, BottomNav, Card, Screen, SectionHeading } from '../src/components/ui';
import { useThemeColors } from '../src/theme';
import { AdBanner } from '../src/components/ad-banner';

const milestones: Array<{ date: string; title: string; detail: string; image: ImageSourcePropType }> = [
  { date: '1508 · विक्रम संवत', title: 'अवतार', detail: 'परंपरा के अनुसार भादो वदी अष्टमी को पीपासर में जन्म।', image: require('../assets/images/pipasar-dham.jpg') },
  { date: 'बचपन', title: 'गौचारण', detail: 'जीवन-वृत्त में गौचारण का उल्लेख मिलता है।', image: require('../assets/images/marwar-dunes.jpg') },
  { date: '1542 · विक्रम संवत', title: 'पंथ की स्थापना', detail: 'परंपरा के अनुसार समराथल धोरे पर पाहल और उनतीस नियम।', image: require('../assets/images/home-landscape.png') },
  { date: 'उपदेश', title: 'शब्दवाणी', detail: 'गुरु जम्भेश्वर भगवान की वाणी 120 सबदों में संकलित है।', image: require('../assets/images/brand-diya.png') },
  { date: '1593 · विक्रम संवत', title: 'निर्वाण', detail: 'परंपरा में लालासर साथरी का उल्लेख है; समाधि मुकाम में है।', image: require('../assets/images/mukam-dham.jpg') },
];

export default function BiographyScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/(tabs)');
  };

  return (
    <Screen
      footer={<BottomNav />}
      contentStyle={styles.content}
      masthead={
        <AppHeader
          variant="masthead"
          title="बिश्नोई धर्म इतिहास"
          subtitle="गुरु जम्भेश्वर जीवन एवं पर्यावरण संरक्षण गाथा"
          onBack={goBack}
          feature={
            <View style={[styles.heritagePill, { backgroundColor: colors.heroAccent }]}>
              <AppText size={12} bold color={colors.heroOnAccent}>गौरवशाली विरासत</AppText>
            </View>
          }
        />
      }
    >
      <Card style={[styles.familyCard, { backgroundColor: colors.accentTint }]}>
        <AppText size={20} serif bold>गुरु जम्भेश्वर भगवान</AppText>
        <View style={[styles.family, { borderTopColor: colors.divider }]}>
          <View style={styles.familyCell}><AppText size={12} color={colors.muted}>मूल नाम</AppText><AppText size={14} bold>धनराज</AppText></View>
          <View style={styles.familyCell}><AppText size={12} color={colors.muted}>पिता</AppText><AppText size={14} bold>लोहट जी पंवार</AppText></View>
          <View style={styles.familyCell}><AppText size={12} color={colors.muted}>माता</AppText><AppText size={14} bold>हांसा देवी</AppText></View>
        </View>
      </Card>

      <SectionHeading title="जीवन के प्रमुख पड़ाव" />
      <View style={styles.timeline}>
        {milestones.map((item, index) => {
          const toneIndex = index % 4;
          const forestCard = toneIndex === 2;
          const background = [colors.surface, colors.accentTint, colors.forest, colors.tint][toneIndex];
          const dateColor = forestCard ? colors.forestMuted : colors.primary;
          const titleColor = forestCard ? colors.forestText : colors.ink;
          const detailColor = forestCard ? colors.forestMuted : colors.muted;
          return (
            <Card key={item.title} style={[styles.milestone, { backgroundColor: background, borderColor: colors.divider }]}>
              <View style={styles.milestoneCopy}>
                <AppText size={12} bold color={dateColor}>{item.date}</AppText>
                <AppText size={18} serif bold color={titleColor}>{item.title}</AppText>
                <AppText size={13} color={detailColor}>{item.detail}</AppText>
              </View>
              <View style={[styles.thumb, { borderColor: colors.divider }]}>
                <Image source={item.image} style={styles.thumbImage} resizeMode="cover" accessibilityLabel="प्रतीकात्मक चित्र" />
              </View>
            </Card>
          );
        })}
      </View>

      <View style={styles.links}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="कथाएँ पढ़ें"
          onPress={() => router.push('/katha')}
          style={({ pressed }) => [styles.linkTile, { backgroundColor: colors.surface, borderColor: colors.divider, opacity: pressed ? 0.8 : 1 }]}
        >
          <View style={[styles.linkIcon, { backgroundColor: colors.tint }]}><BookOpen size={19} color={colors.primary} /></View>
          <AppText size={14} bold style={styles.linkLabel}>कथाएँ पढ़ें</AppText>
          <ChevronRight size={17} color={colors.primary} />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="धाम देखें"
          onPress={() => router.push('/dham')}
          style={({ pressed }) => [styles.linkTile, { backgroundColor: colors.surface, borderColor: colors.divider, opacity: pressed ? 0.8 : 1 }]}
        >
          <View style={[styles.linkIcon, { backgroundColor: colors.tint }]}><Landmark size={19} color={colors.primary} /></View>
          <AppText size={14} bold style={styles.linkLabel}>धाम देखें</AppText>
          <ChevronRight size={17} color={colors.primary} />
        </Pressable>
      </View>

      <AdBanner placement="biography" />
      <AppText size={11} color={colors.muted}>चित्र प्रतीकात्मक हैं। वंश-परिचय और पड़ाव परंपरा में प्रचलित उल्लेखों पर आधारित हैं।</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16, gap: 16 },
  heritagePill: { borderRadius: 16, paddingHorizontal: 12, paddingVertical: 4, flexShrink: 0 },
  familyCard: { borderRadius: 18, gap: 6 },
  family: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, borderTopWidth: StyleSheet.hairlineWidth, marginTop: 8, paddingTop: 9 },
  familyCell: { flexGrow: 1, minWidth: 90, gap: 1 },
  timeline: { gap: 12 },
  milestone: { borderRadius: 18, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 },
  milestoneCopy: { flex: 1, minWidth: 0, gap: 2 },
  thumb: { width: 64, height: 64, borderRadius: 13, borderWidth: StyleSheet.hairlineWidth, overflow: 'hidden', flexShrink: 0 },
  thumbImage: { width: '100%', height: '100%' },
  links: { flexDirection: 'row', gap: 12 },
  linkTile: { flex: 1, minWidth: 0, minHeight: 58, borderRadius: 16, borderWidth: 1, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', gap: 8 },
  linkIcon: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  linkLabel: { flex: 1, minWidth: 0 },
});
