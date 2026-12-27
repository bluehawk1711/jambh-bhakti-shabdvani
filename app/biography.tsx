import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { BookOpen, Landmark } from 'lucide-react-native';
import { AppHeader, AppText, BottomNav, Card, Screen } from '../src/components/ui';
import { useThemeColors } from '../src/theme';

const milestones = [
  { date: '1508 · विक्रम संवत', title: 'अवतार', detail: 'परंपरा के अनुसार भादो वदी अष्टमी को पीपासर में जन्म।' },
  { date: 'बचपन', title: 'गौचारण', detail: 'जीवन-वृत्त में गौचारण का उल्लेख मिलता है।' },
  { date: '1542 · विक्रम संवत', title: 'पंथ की स्थापना', detail: 'परंपरा के अनुसार समराथल धोरे पर पाहल और उनतीस नियम।' },
  { date: 'उपदेश', title: 'शब्दवाणी', detail: 'गुरु जम्भेश्वर भगवान की वाणी 120 सबदों में संकलित है।' },
  { date: '1593 · विक्रम संवत', title: 'निर्वाण', detail: 'परंपरा में लालासर साथरी का उल्लेख है; समाधि मुकाम में है।' },
];

export default function BiographyScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  return (
    <Screen footer={<BottomNav />} contentStyle={{ gap: 15 }}>
      <AppHeader title="जाम्भोजी की जीवनी" />
      <Card tone="forest" style={{ padding: 19 }}>
        <AppText size={13} bold color="#F5C767">बिश्नोई पंथ के संस्थापक</AppText>
        <AppText size={24} serif bold color="#FFFFFF">गुरु जम्भेश्वर भगवान</AppText>
        <View style={[styles.family, { borderTopColor: '#FFFFFF35' }]}>
          <View style={styles.familyCell}><AppText size={12} color="#CBD6CD">मूल नाम</AppText><AppText size={14} bold color="#FFFFFF">धनराज</AppText></View>
          <View style={styles.familyCell}><AppText size={12} color="#CBD6CD">पिता</AppText><AppText size={14} bold color="#FFFFFF">लोहट जी पंवार</AppText></View>
          <View style={styles.familyCell}><AppText size={12} color="#CBD6CD">माता</AppText><AppText size={14} bold color="#FFFFFF">हांसा देवी</AppText></View>
        </View>
      </Card>
      <Card style={{ gap: 0 }}>
        {milestones.map((item, index) => (
          <View key={item.title} style={styles.milestone}>
            <View style={styles.rail}>
              <View style={[styles.dot, { backgroundColor: colors.accent }]} />
              {index < milestones.length - 1 ? <View style={[styles.line, { backgroundColor: colors.divider }]} /> : null}
            </View>
            <View style={styles.milestoneText}>
              <AppText size={12} bold color={colors.amberText}>{item.date}</AppText>
              <AppText size={17} bold>{item.title}</AppText>
              <AppText size={14} color={colors.muted}>{item.detail}</AppText>
            </View>
          </View>
        ))}
      </Card>
      <AppText size={12} color={colors.muted}>सभी वर्ष विक्रम संवत में हैं। जीवन-वृत्त परंपरा-आधारित नमूना है; प्रकाशन से पहले संपादकीय पुष्टि आवश्यक है।</AppText>
      <Pressable onPress={() => router.push('/katha')}><Card tone="tint"><BookOpen size={18} color={colors.primary} /><AppText size={15} bold>कथाएँ पढ़ें</AppText></Card></Pressable>
      <Pressable onPress={() => router.push('/dham')}><Card tone="tint"><Landmark size={18} color={colors.primary} /><AppText size={15} bold>धाम देखें</AppText></Card></Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  family: { flexDirection: 'row', gap: 8, borderTopWidth: 1, marginTop: 11, paddingTop: 9 },
  familyCell: { flex: 1, gap: 1 },
  milestone: { flexDirection: 'row', minHeight: 79 },
  rail: { width: 18, alignItems: 'center' },
  dot: { width: 10, height: 10, borderRadius: 5, marginTop: 5 },
  line: { width: 1, flex: 1, marginTop: 3 },
  milestoneText: { flex: 1, paddingBottom: 13, gap: 2 },
});
