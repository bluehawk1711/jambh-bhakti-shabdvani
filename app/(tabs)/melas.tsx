import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { CalendarDays, Landmark, Moon, type LucideIcon } from 'lucide-react-native';
import { AppHeader, AppText, Card, IconButton, Screen } from '../../src/components/ui';
import { events, panchangSnapshot } from '../../src/content/data';
import { useThemeColors } from '../../src/theme';
import { AdBanner } from '../../src/components/ad-banner';

const hindiDigits = new Intl.NumberFormat('hi-IN-u-nu-deva', { useGrouping: false });
type MelaEvent = (typeof events)[number];

function eventIcon(event: MelaEvent): LucideIcon {
  if (event.kind === 'अमावस्या') return Moon;
  if (event.kind === 'मेला') return Landmark;
  return CalendarDays;
}

export default function MelasScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const samvat = hindiDigits.format(Number(panchangSnapshot.samvat));

  return (
    <Screen
      contentStyle={styles.content}
      masthead={
        <AppHeader
          title="धार्मिक मेले एवं पर्व"
          subtitle="बिश्नोई समाज के प्रमुख वार्षिक आयोजन"
          variant="masthead"
          back={false}
          right={<IconButton icon={CalendarDays} label="पंचांग खोलें" tone="mastheadAction" onPress={() => router.push('/panchang')} />}
          feature={
            <View style={[styles.samvatPill, { backgroundColor: colors.heroAccent }]}>
              <AppText size={12} bold color={colors.heroOnAccent}>संवत {samvat}</AppText>
            </View>
          }
        />
      }
    >
      {events.map((event, index) => {
        const toneIndex = index % 4;
        const forestCard = toneIndex === 1;
        const background = [colors.surface, colors.forest, colors.accentTint, colors.tint][toneIndex];
        const titleColor = forestCard ? colors.forestText : colors.ink;
        const detailColor = forestCard ? colors.forestMuted : colors.muted;
        const iconBackground = forestCard ? colors.sage : toneIndex === 0 ? colors.accentTint : colors.surface;
        const iconColor = forestCard ? colors.forestOnAccent : colors.primary;
        const pillBackground = forestCard ? colors.sage : colors.accentTint;
        const pillText = forestCard ? colors.forestOnAccent : colors.primary;
        const Icon = eventIcon(event);

        return (
          <Pressable
            key={event.id}
            accessibilityRole="button"
            accessibilityLabel={`${event.title}, ${event.dateLabel} — विवरण देखें`}
            onPress={() => router.push(`/melas/${event.id}`)}
            style={({ pressed }) => [{ opacity: pressed ? 0.86 : 1, transform: [{ scale: pressed ? 0.99 : 1 }] }]}
          >
            <View style={[styles.eventCard, { backgroundColor: background, borderColor: colors.divider }]}>
              <View style={styles.eventTop}>
                <View style={[styles.pill, { backgroundColor: pillBackground }]}>
                  <AppText size={11} bold color={pillText}>{event.dateLabel}</AppText>
                </View>
                <View style={[styles.iconCircle, { backgroundColor: iconBackground, borderColor: colors.divider, borderWidth: forestCard || toneIndex === 0 ? 0 : 1 }]}>
                  <Icon size={21} color={iconColor} />
                </View>
              </View>
              <AppText size={19} serif bold color={titleColor}>{event.title}</AppText>
              <AppText size={13} color={detailColor}>{event.detail}{event.place ? ` · ${event.place}` : ''}</AppText>
            </View>
          </Pressable>
        );
      })}
      <Card style={styles.note}>
        <AppText size={12} color={colors.muted}>मेले की तिथि, स्थान और समय स्थानीय आयोजक समिति से जाँचें। पंचांग कैलेंडर में तारीखें चुनकर भी देखें।</AppText>
      </Card>
      <AdBanner placement="melas" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16, gap: 16 },
  samvatPill: { borderRadius: 16, paddingHorizontal: 12, paddingVertical: 4, flexShrink: 0 },
  eventCard: { borderRadius: 20, borderWidth: StyleSheet.hairlineWidth, padding: 16, gap: 9 },
  eventTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  pill: { borderRadius: 15, paddingHorizontal: 11, paddingVertical: 4, flexShrink: 1, minWidth: 0 },
  iconCircle: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  note: { borderRadius: 16, padding: 13 },
});
