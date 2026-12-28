import { Linking, Pressable, StyleSheet, View } from 'react-native';
import { ArrowUpRight, Headphones } from 'lucide-react-native';
import { AppText, Card } from './ui';
import { showActionToast } from '../feedback';
import { useThemeColors } from '../theme';

const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.jambhbhakti.app';

export function BhajanAppLink() {
  const colors = useThemeColors();

  const openStore = async () => {
    try {
      await Linking.openURL(playStoreUrl);
    } catch {
      showActionToast('Play Store लिंक नहीं खुला', 'Jambhakti Bhajan को Play Store में खोजें।', 'info');
    }
  };

  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel="भजन सुनें, Jambhakti Bhajan ऐप Play Store में खोलें"
      onPress={openStore}
    >
      <Card tone="tint" style={styles.card}>
        <View style={[styles.iconWrap, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
          <Headphones size={20} color={colors.primary} />
        </View>
        <View style={styles.copy}>
          <AppText size={15} bold>भजन सुनें</AppText>
          <AppText size={12} color={colors.muted}>Jambhakti Bhajan · Play Store</AppText>
        </View>
        <ArrowUpRight size={20} color={colors.primary} />
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { minHeight: 66, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 11 },
  iconWrap: { width: 40, height: 40, borderWidth: 1, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  copy: { flex: 1, minWidth: 0, gap: 2 },
});
