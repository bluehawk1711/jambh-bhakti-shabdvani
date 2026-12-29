import { Pressable, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowUpRight, Bell, CalendarDays, Landmark, MapPin } from 'lucide-react-native';
import { ActionButton, AppHeader, AppText, Card, Screen } from '../../src/components/ui';
import { DhamIllustration } from '../../src/components/dham-illustration';
import { events } from '../../src/content/data';
import { useAppStore } from '../../src/store';
import { useThemeColors } from '../../src/theme';
import { showActionToast } from '../../src/feedback';

export default function MelaDetailScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = events.find((item) => item.id === id);
  const reminder = useAppStore((state) => state.reminders[`event-${id}`] ?? false);
  const setReminder = useAppStore((state) => state.setReminder);
  if (!event) return <Screen><AppHeader title="आयोजन नहीं मिला" /><Card><AppText>मेला सूची से कोई आयोजन चुनें।</AppText><ActionButton title="मेले और तिथियाँ देखें" secondary onPress={() => router.replace('/(tabs)/melas')} /></Card></Screen>;

  const dham = event.id.includes('mukam') ? 'mukam' : event.id === 'jambholav' ? 'jambholav' : null;
  const toggleReminder = () => {
    const next = !reminder;
    setReminder(`event-${id}`, next);
    showActionToast(next ? 'याद रखने की पसंद सहेजी गई' : 'याद रखने की पसंद हटाई गई', 'वास्तविक सूचना शेड्यूल नहीं होती।');
  };

  return <Screen contentStyle={styles.content}>
    <AppHeader title="मेला और दिवस" subtitle={event.dateLabel} />
    <Card style={styles.hero}>
      {dham ? <DhamIllustration id={dham} height={184} /> : <View style={[styles.simpleArt, { backgroundColor: colors.tint }]}><CalendarDays size={42} color={colors.primary} /></View>}
      <View style={styles.heroCopy}>
        <AppText size={11} bold color={colors.primary}>{event.kind}</AppText>
        <AppText size={24} serif bold>{event.title}</AppText>
        <AppText size={14} color={colors.muted}>{event.dateLabel}</AppText>
      </View>
    </Card>

    <Card style={styles.details}>
      <View style={styles.detailRow}><CalendarDays size={18} color={colors.primary} /><View style={styles.flexCopy}><AppText size={11} color={colors.muted}>तिथि और समय</AppText><AppText size={15}>{event.detail}</AppText></View></View>
      {event.place ? <View style={[styles.detailRow, { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.divider, paddingTop: 14 }]}><MapPin size={18} color={colors.primary} /><View style={styles.flexCopy}><AppText size={11} color={colors.muted}>स्थान</AppText><AppText size={15}>{event.place}</AppText></View></View> : null}
    </Card>

    <View style={styles.reminderBlock}>
      <AppText size={17} bold>इस आयोजन को याद रखें</AppText>
      <AppText size={12} color={colors.muted}>यह पसंद इस डिवाइस पर रहेगी। फ़ोन पर वास्तविक सूचना अभी नहीं भेजी जाती।</AppText>
      <ActionButton title={reminder ? 'याद रखने की पसंद हटाएँ' : 'याद रखने के लिए सहेजें'} icon={Bell} secondary={reminder} onPress={toggleReminder} />
    </View>

    {dham ? <Pressable accessibilityRole="button" accessibilityLabel={`${event.title} से जुड़े धाम की जानकारी खोलें`} onPress={() => router.push(dham === 'mukam' ? '/dham/mukam' : '/dham/jambholav')}>
      <Card style={styles.dhamLink}><Landmark size={20} color={colors.primary} /><View style={styles.flexCopy}><AppText size={15} bold>संबंधित धाम</AppText><AppText size={12} color={colors.muted}>स्थान के बारे में पढ़ें</AppText></View><ArrowUpRight size={19} color={colors.primary} /></Card>
    </Pressable> : null}
    <AppText size={12} color={colors.muted}>यात्रा से पहले स्थानीय आयोजक समिति से तिथि और स्थल की पुष्टि करें।</AppText>
  </Screen>;
}

const styles = StyleSheet.create({
  content: { gap: 14, paddingBottom: 54 },
  hero: { padding: 0, overflow: 'hidden', gap: 0, borderRadius: 20 },
  simpleArt: { height: 150, alignItems: 'center', justifyContent: 'center' },
  heroCopy: { padding: 18, gap: 4 },
  details: { borderRadius: 20, gap: 14 },
  detailRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  flexCopy: { flex: 1, minWidth: 0 },
  reminderBlock: { gap: 9, paddingVertical: 6 },
  dhamLink: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 20 },
});
