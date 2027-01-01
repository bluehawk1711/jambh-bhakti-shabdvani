import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight, Languages, Search, X } from 'lucide-react-native';
import { AppHeader, AppText, BottomNav, Card, Chip, IconButton, Screen, SearchField } from '../../src/components/ui';
import { DhamIllustration } from '../../src/components/dham-illustration';
import { dhams } from '../../src/content/data';
import { useThemeColors } from '../../src/theme';
import { showActionToast } from '../../src/feedback';
import { AdBanner } from '../../src/components/ad-banner';

const allRegion = 'सभी धाम';
const hindiNumber = new Intl.NumberFormat('hi-IN-u-nu-deva', { useGrouping: false });

// Tone order follows ui/_8: plain surface, saffron tint, warm tint, sage tint.
const cardToneById: Record<string, number> = {
  mukam: 0,
  samrathal: 1,
  pipasar: 2,
  jambholav: 0,
  khejarli: 3,
  lalasar: 2,
  janglu: 0,
};

function DhamCard({ id, name, subtitle, place, tone, onPress }: {
  id: string;
  name: string;
  subtitle: string;
  place: string;
  tone: number;
  onPress: () => void;
}) {
  const colors = useThemeColors();
  const [archWidth, setArchWidth] = useState(0);
  const archHeight = archWidth ? Math.min(200, Math.max(148, Math.round(archWidth * 0.62))) : 176;
  const archRadius = archWidth ? archWidth / 2 : 162;
  const backgrounds = [colors.surface, colors.accentTint, colors.tint, colors.sageTint];
  const toneIndex = tone % backgrounds.length;
  const background = backgrounds[toneIndex];
  // Saffron and sage cards use an outlined chip and outlined arrow, like the reference.
  const outlined = toneIndex === 1 || toneIndex === 3;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name} का विवरण देखें`}
      onPress={onPress}
      style={({ pressed }) => [styles.cardPress, { opacity: pressed ? 0.86 : 1, transform: [{ scale: pressed ? 0.99 : 1 }] }]}
    >
      <Card style={[styles.card, { backgroundColor: background, borderColor: colors.divider }]}>
        <View
          onLayout={(event) => {
            const next = Math.round(event.nativeEvent.layout.width);
            if (next > 0 && Math.abs(next - archWidth) > 1) setArchWidth(next);
          }}
          style={[
            styles.arch,
            {
              borderColor: colors.divider,
              borderTopLeftRadius: archRadius,
              borderTopRightRadius: archRadius,
            },
          ]}
        >
          <DhamIllustration id={id} height={archHeight} />
        </View>
        <View style={styles.cardBody}>
          <View style={styles.cardCopy}>
            <View
              style={[
                styles.tag,
                outlined
                  ? { backgroundColor: colors.surface, borderColor: colors.divider, borderWidth: 1 }
                  : { backgroundColor: colors.accentTint, borderWidth: 0 },
              ]}
            >
              <AppText size={12} bold color={colors.primary}>{place} • {subtitle}</AppText>
            </View>
            <AppText size={19} serif bold>{name}</AppText>
          </View>
          <View
            style={[
              styles.arrow,
              outlined
                ? { backgroundColor: colors.surface, borderColor: colors.divider, borderWidth: 1 }
                : { backgroundColor: colors.primary, borderWidth: 0 },
            ]}
          >
            <ArrowRight size={20} color={outlined ? colors.primary : colors.onPrimary} />
          </View>
        </View>
      </Card>
    </Pressable>
  );
}

export default function DhamDirectoryScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const [region, setRegion] = useState(allRegion);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const regions = useMemo(() => [allRegion, ...Array.from(new Set(dhams.map((dham) => dham.place)))], []);
  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase('hi-IN');
    return dhams.filter((dham) => {
      const matchesRegion = region === allRegion || dham.place === region;
      const matchesQuery = !needle || `${dham.name} ${dham.subtitle} ${dham.place}`.toLocaleLowerCase('hi-IN').includes(needle);
      return matchesRegion && matchesQuery;
    });
  }, [query, region]);

  const toggleSearch = () => {
    const next = !searchOpen;
    setSearchOpen(next);
    if (!next) setQuery('');
    showActionToast(next ? 'धाम खोजें' : 'खोज बंद हुई', next ? 'नाम या जिला लिखें।' : undefined, 'info');
  };

  return (
    <Screen
      contentStyle={styles.content}
      footer={<BottomNav />}
      masthead={
        <AppHeader
          variant="masthead"
          title="मंदिर एवं पवित्र धाम"
          subtitle="बिश्नोई समाज के प्रमुख तीर्थ स्थल"
          back={false}
          right={
            <View style={styles.headerActions}>
              <IconButton
                icon={searchOpen ? X : Search}
                label={searchOpen ? 'खोज बंद करें' : 'धाम खोजें'}
                tone={searchOpen ? 'mastheadAction' : 'masthead'}
                onPress={toggleSearch}
              />
              <IconButton icon={Languages} label="भाषा और पढ़ने की पसंद" tone="mastheadAction" onPress={() => router.push('/settings')} />
            </View>
          }
          feature={
            <View style={[styles.countBadge, { backgroundColor: colors.heroAccent }]}>
              <AppText size={12} bold color={colors.heroOnAccent}>{hindiNumber.format(dhams.length)} प्रमुख धाम</AppText>
            </View>
          }
        />
      }
    >
      {searchOpen ? (
        <SearchField
          value={query}
          onChangeText={setQuery}
          placeholder="धाम या जिला खोजें…"
          accessibilityLabel="धाम या जिला खोजें"
          autoFocus
          onSubmitEditing={() => showActionToast(query.trim() ? `${hindiNumber.format(filtered.length)} धाम मिले` : 'कोई नाम या जिला लिखें', undefined, 'info')}
        />
      ) : null}

      <View style={styles.filters}>
        {regions.map((item) => (
          <Chip key={item} label={item} selected={region === item} onPress={() => setRegion(item)} />
        ))}
      </View>

      {filtered.map((dham) => (
        <DhamCard
          key={dham.id}
          id={dham.id}
          name={dham.name}
          subtitle={dham.subtitle}
          place={dham.place}
          tone={cardToneById[dham.id] ?? 0}
          onPress={() => router.push(`/dham/${dham.id}`)}
        />
      ))}

      {!filtered.length ? (
        <Card style={styles.empty}>
          <AppText size={16} bold>कोई धाम नहीं मिला</AppText>
          <AppText size={13} color={colors.muted}>दूसरा जिला चुनें या नाम बदलकर खोजें।</AppText>
        </Card>
      ) : null}

      <AppText size={11} color={colors.muted}>सभी चित्र प्रतीकात्मक हैं, किसी वास्तविक धाम की तस्वीर नहीं। मार्ग और परिचय सत्यापित स्रोत से जोड़े जाएँगे।</AppText>
      <AdBanner placement="dham" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 14, gap: 16 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  countBadge: { borderRadius: 16, paddingHorizontal: 12, paddingVertical: 4, flexShrink: 0 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cardPress: { width: '100%' },
  card: { padding: 16, gap: 13 },
  arch: {
    width: '100%',
    borderWidth: 1,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    overflow: 'hidden',
  },
  cardBody: { flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  cardCopy: { flex: 1, minWidth: 0, alignItems: 'flex-start', gap: 4 },
  tag: { borderRadius: 14, paddingHorizontal: 11, paddingVertical: 3 },
  arrow: { width: 44, height: 44, flexShrink: 0, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  empty: { minHeight: 130, alignItems: 'center', justifyContent: 'center' },
});
