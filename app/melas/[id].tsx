import { Pressable, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowUpRight, Bell, CalendarDays, Landmark, MapPin } from 'lucide-react-native';
import { ActionButton, AppHeader, AppText, Card, IconButton, Screen } from '../../src/components/ui';
import { DhamIllustration } from '../../src/components/dham-illustration';
import { events } from '../../src/content/data';
import { useAppStore } from '../../src/store';
import { useThemeColors } from '../../src/theme';
import { showActionToast } from '../../src/feedback';
import { AdBanner } from '../../src/components/ad-banner';

export default function MelaDetailScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = events.find((item) => item.id === id);
  const reminder = useAppStore((state) => state.reminders[`event-${id}`] ?? false);
  const setReminder = useAppStore((state) => state.setReminder);
  if (!event) return <Screen><AppHeader title="आयोजन नहीं मिला" /><Card><AppText>मेला सूची से कोई आयोजन चुनें।</AppText><ActionButton title="मेले और तिथियाँ देखें" secondary onPress={() => router.replace('/(tabs)/melas')} /></Card></Screen>;

  const dham = event.id.includes('mukam') ? 'mukam' : event.id === 'jambholav' ? 'jambholav' : null;
  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/(tabs)/melas');
  };
  const toggleReminder = () => {
    const next = !reminder;
    setReminder(`event-${id}`, next);
    showActionToast(next ? 'याद रखने की पसंद सहेजी गई' : 'याद रखने की पसंद हटाई गई', 'वास्तविक सूचना शेड्यूल नहीं होती।');
  };

  return (
    <Screen
      contentStyle={styles.content}
      masthead={
        <AppHeader
          variant="masthead"
          title={event.title}
          subtitle={`${event.dateLabel}${event.place ? ` · ${event.place}` : ''}`}
          onBack={goBack}
          right={<IconButton
            icon={Bell}
            label={reminder ? 'याद रखने की पसंद हटाएँ' : 'याद रखने की पसंद सहेजें'}
            tone={reminder ? 'mastheadAction' : 'mastheadSurface'}
            onPress={toggleReminder}
          />}
          feature={
            <View style={[styles.kindPill, { backgroundColor: colors.heroAccent }]}>
              <AppText size={12} bold color={colors.heroOnAccent}>{event.kind}</AppText>
            </View>
          }
        />
      }
    >
      <Card style={styles.hero}>
        {dham ? <DhamIllustration id={dham} detail height={176} /> : null}
        <View style={styles.heroCopy}>
          <View style={[styles.dateCircle, { backgroundColor: colors.accentTint }]}><CalendarDays size={21} color={colors.primary} /></View>
          <View style={styles.flexCopy}>
            <AppText size={12} bold color={colors.primary}>{event.kind}</AppText>
            <AppText size={22} serif bold>{event.dateLabel}</AppText>
          </View>
        </View>
      </Card>

      <Card style={styles.details}>
        <View style={styles.detailRow}>
          <CalendarDays size={18} color={colors.primary} />
          <View style={styles.flexCopy}>
            <AppText size={11} color={colors.muted}>तिथि और समय</AppText>
            <AppText size={14}>{event.detail}</AppText>
          </View>
        </View>
        {event.place ? (
          <View style={[styles.detailRow, { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.divider, paddingTop: 12 }]}>
            <MapPin size={18} color={colors.primary} />
            <View style={styles.flexCopy}>
              <AppText size={11} color={colors.muted}>स्थान</AppText>
              <AppText size={14}>{event.place}</AppText>
            </View>
          </View>
        ) : null}
      </Card>

      <Card style={[styles.reminderCard, { backgroundColor: colors.accentTint }]}>
        <AppText size={16} bold>इस आयोजन को याद रखें</AppText>
        <AppText size={12} color={colors.muted}>यह पसंद इस डिवाइस पर रहेगी। फ़ोन पर वास्तविक सूचना अभी नहीं भेजी जाती।</AppText>
        <ActionButton title={reminder ? 'याद रखने की पसंद हटाएँ' : 'याद रखने के लिए सहेजें'} icon={Bell} secondary={reminder} onPress={toggleReminder} />
      </Card>

      {dham ? (
        <Pressable accessibilityRole="button" accessibilityLabel={`${event.title} से जुड़े धाम की जानकारी खोलें`} onPress={() => router.push(dham === 'mukam' ? '/dham/mukam' : '/dham/jambholav')} style={({ pressed }) => [{ opacity: pressed ? 0.82 : 1 }]}>
          <Card style={styles.dhamLink}>
            <View style={[styles.dateCircle, { backgroundColor: colors.sage }]}><Landmark size={20} color={colors.forestOnAccent} /></View>
            <View style={styles.flexCopy}>
              <AppText size={15} bold>संबंधित धाम</AppText>
              <AppText size={12} color={colors.muted}>स्थान के बारे में पढ़ें</AppText>
            </View>
            <ArrowUpRight size={19} color={colors.primary} />
          </Card>
        </Pressable>
      ) : null}

      <Card style={styles.noteCard}>
        <AppText size={12} color={colors.muted}>यात्रा से पहले स्थानीय आयोजक समिति से तिथि और स्थल की पुष्टि करें।</AppText>
      </Card>
      <AdBanner placement="mela-detail" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16, gap: 16 },
  kindPill: { borderRadius: 16, paddingHorizontal: 12, paddingVertical: 4, flexShrink: 0 },
  hero: { padding: 0, overflow: 'hidden', gap: 0, borderRadius: 20 },
  heroCopy: { padding: 15, gap: 12, flexDirection: 'row', alignItems: 'center' },
  dateCircle: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  details: { borderRadius: 20, gap: 13 },
  detailRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 11 },
  flexCopy: { flex: 1, minWidth: 0, gap: 1 },
  reminderCard: { borderRadius: 18, gap: 9 },
  dhamLink: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 18 },
  noteCard: { borderRadius: 16, padding: 13 },
});
