import { Image, StyleSheet, View } from 'react-native';
import { AppText } from './ui';
import { useThemeColors } from '../theme';

export function OnboardingHeader({ step, title, subtitle }: { step: 1 | 2; title: string; subtitle: string }) {
  const colors = useThemeColors();
  return (
    <View style={[styles.header, { backgroundColor: colors.heroBackground }]}>
      <View style={styles.topRow}>
        <View style={styles.brand}>
          <View style={styles.logoFrame}><Image source={require('../../assets/images/brand-diya.png')} style={styles.logo} accessibilityLabel="जम्भ भक्ति दीपक चिह्न" /></View>
        </View>
        <View style={[styles.stepPill, { backgroundColor: colors.heroAccent }]}><AppText size={11} bold color={colors.heroOnAccent}>चरण {step} / २</AppText></View>
      </View>
      <AppText size={12} bold color={colors.heroMuted}>निवण प्रणाम · जम्भ भक्ति शब्दवाणी</AppText>
      <AppText size={26} serif bold color={colors.heroText} style={styles.title}>{title}</AppText>
      <AppText size={12} color={colors.heroText} style={styles.subtitle}>{subtitle}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { marginHorizontal: -16, marginTop: -6, paddingHorizontal: 18, paddingTop: 14, paddingBottom: 14, borderBottomLeftRadius: 25, borderBottomRightRadius: 25, gap: 5 },
  topRow: { minHeight: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 1 },
  brand: { flexDirection: 'row', alignItems: 'center' },
  logoFrame: { width: 42, height: 42, overflow: 'hidden', borderRadius: 21, backgroundColor: '#FFF8F0', alignItems: 'center', justifyContent: 'center' },
  logo: { width: 40, height: 40, borderRadius: 20 },
  stepPill: { minHeight: 30, borderRadius: 18, paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center' },
  title: { textAlign: 'center' },
  subtitle: { textAlign: 'center' },
});
