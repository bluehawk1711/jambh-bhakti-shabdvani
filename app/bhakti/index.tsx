import { useEffect, useMemo, useState } from 'react';
import { Image, Pressable, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowRight, BookOpen, Heart, Info } from 'lucide-react-native';
import { AppHeader, AppText, BookmarkAction, BottomNav, Card, Chip, IconButton, Screen } from '../../src/components/ui';
import { bhaktiCategories, bhaktiItems } from '../../src/content/data';
import { useAppStore } from '../../src/store';
import { useThemeColors } from '../../src/theme';
import { SakhiCollection } from '../../src/components/sakhi-collection';
import { AdBanner } from '../../src/components/ad-banner';

const hindiDigits = new Intl.NumberFormat('hi-IN-u-nu-deva');
const chipOrder = [
  { value: 'all', label: 'सभी' },
  { value: 'bhajan', label: 'भजन' },
  { value: 'aarti', label: 'आरती' },
  { value: 'mantra', label: 'मंत्र' },
  { value: 'sakhi', label: 'साखी' },
];
const thumbs: Record<string, ImageSourcePropType> = {
  'आरती': require('../../assets/images/pipasar-dham.jpg'),
  'भजन': require('../../assets/images/marwar-dunes.jpg'),
  'मंत्र': require('../../assets/images/mukam-dham.jpg'),
  'साखी': require('../../assets/images/khejarli-dham.jpg'),
  'व्यापक भक्ति': require('../../assets/images/jambholav-dham.jpg'),
};

export default function BhaktiScreen() {
  const { category } = useLocalSearchParams<{ category?: string }>();
  return category === 'sakhi' ? <SakhiCollection /> : <BhaktiCollections initialCategory={category} />;
}

function BhaktiCollections({ initialCategory }: { initialCategory?: string }) {
  const router = useRouter();
  const colors = useThemeColors();
  const requested = bhaktiCategories.some((item) => item.id === initialCategory) ? initialCategory as string : 'aarti';
  const [filter, setFilter] = useState(requested);
  const [savedOnly, setSavedOnly] = useState(false);
  useEffect(() => setFilter(requested), [requested]);
  const bookmarks = useAppStore((state) => state.bookmarks);
  const selectedCategory = bhaktiCategories.find((item) => item.id === filter);
  const catalogue = useMemo(
    () => (filter === 'all' ? bhaktiItems : bhaktiItems.filter((item) => item.type === filter)),
    [filter],
  );
  const savedCount = catalogue.filter((item) => bookmarks.includes(item.id)).length;
  const visible = catalogue.filter((item) => !savedOnly || bookmarks.includes(item.id));
  const featured = !savedOnly ? visible[0] : undefined;
  const list = featured ? visible.slice(1) : visible;
  const openItem = (item: (typeof bhaktiItems)[number]) => router.push(`/bhakti/${item.type}/${item.id}`);
  const selectFilter = (value: string) => {
    if (value === 'sakhi') {
      router.push({ pathname: '/bhakti', params: { category: value } });
      return;
    }
    setFilter(value);
  };
  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/(tabs)');
  };

  return (
    <Screen
      contentStyle={styles.content}
      footer={<BottomNav />}
      masthead={
        <AppHeader
          variant="masthead"
          title="भजन एवं आरती"
          subtitle="आरती, भजन, मंत्र एवं साखी संग्रह"
          onBack={goBack}
          right={<IconButton icon={Heart} label="सहेजे हुए पाठ" tone="mastheadSurface" onPress={() => router.push('/saved')} />}
          meta={
            <View style={styles.headerMeta}>
              <View style={[styles.headerPill, { backgroundColor: colors.heroAccent }]}>
                <AppText size={12} bold color={colors.heroOnAccent}>{selectedCategory ? selectedCategory.subtitle : 'सभी भक्ति संग्रह'}</AppText>
              </View>
              <AppText size={12} bold color={colors.heroMuted}>{hindiDigits.format(visible.length)} पाठ</AppText>
            </View>
          }
        />
      }
    >
      {featured ? (
        <>
          <View style={styles.featuredHead}>
            <AppText accessibilityRole="header" size={26} serif bold>{featured.title}</AppText>
            <View style={styles.metaRow}>
              <View style={styles.metaItem}>
                <BookOpen size={16} color={colors.primary} />
                <AppText size={12} bold color={colors.muted}>{featured.category} संग्रह</AppText>
              </View>
              <View style={styles.metaItem}>
                <Info size={16} color={colors.primary} />
                <AppText size={12} bold color={colors.muted}>{featured.author ? `रचना: ${featured.author}` : 'पूरा पाठ उपलब्ध नहीं'}</AppText>
              </View>
            </View>
          </View>

          <View style={[styles.featureCard, { borderColor: colors.divider }]}>
            <View style={[styles.featureBand, { backgroundColor: colors.primary }]}>
              <Image source={require('../../assets/images/brand-diya.png')} style={[styles.featureDiya, { borderColor: colors.heroAccent }]} accessible={false} />
              <View style={styles.featureBandCopy}>
                <AppText size={11} bold color={colors.onPrimary}>भक्ति पाठ एवं स्मरण</AppText>
                <AppText size={15} bold color={colors.onPrimary}>{featured.category} संग्रह</AppText>
              </View>
              <View style={[styles.featureBandIcon, { backgroundColor: colors.heroAccent }]}>
                <BookOpen size={19} color={colors.heroOnAccent} />
              </View>
            </View>
            <View style={[styles.featureBody, { backgroundColor: colors.forest }]}>
              <AppText size={16} serif color={colors.forestText}>इस पाठ का प्रमाणित मूल पाठ अभी उपलब्ध नहीं है। पूरा पाठ सत्यापित स्रोत से जोड़ा जाएगा।</AppText>
              <View style={styles.featureActions}>
                <View style={[styles.featurePill, { backgroundColor: colors.sage }]}>
                  <AppText size={12} bold color={colors.forestOnAccent}>पाठ उपलब्ध नहीं</AppText>
                </View>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`${featured.title} का पाठक खोलें`}
                  onPress={() => openItem(featured)}
                  style={({ pressed }) => [styles.featureButton, { backgroundColor: colors.surface, opacity: pressed ? 0.82 : 1 }]}
                >
                  <AppText size={14} bold color={colors.primary}>पाठक खोलें</AppText>
                  <ArrowRight size={17} color={colors.primary} />
                </Pressable>
              </View>
            </View>
          </View>
        </>
      ) : null}

      <View style={styles.filters}>
        {chipOrder.map((chip) => (
          <Chip key={chip.value} label={chip.label} selected={filter === chip.value} onPress={() => selectFilter(chip.value)} />
        ))}
        <Chip label={`सहेजे हुए (${hindiDigits.format(savedCount)})`} selected={savedOnly} onPress={() => setSavedOnly((value) => !value)} />
      </View>

      <Pressable accessibilityRole="button" accessibilityLabel="सभी भजन पुस्तकालय खोलें" onPress={() => router.push('/bhajan')} style={({ pressed }) => [styles.libraryLink, { backgroundColor: colors.accentTint, borderColor: colors.divider, opacity: pressed ? 0.7 : 1 }]}>
        <AppText size={13} bold color={colors.primary}>सभी भजन देखें</AppText>
        <ArrowRight size={15} color={colors.primary} />
      </Pressable>

      {list.map((item, index) => {
        const toneIndex = index % 4;
        const background = [colors.accentTint, colors.surface, colors.tint, colors.sageTint][toneIndex];
        const solidRead = toneIndex === 0 || toneIndex === 2;
        return (
          <Card key={item.id} style={[styles.entry, { backgroundColor: background }]}>
            <Pressable accessibilityRole="button" accessibilityLabel={`${item.title} खोलें`} onPress={() => openItem(item)} style={({ pressed }) => [styles.entryMain, { opacity: pressed ? 0.75 : 1 }]}>
              <View style={[styles.thumb, { borderColor: colors.divider }]}>
                <Image source={thumbs[item.category] ?? thumbs['व्यापक भक्ति']} style={styles.thumbImage} resizeMode="cover" accessible={false} />
              </View>
              <View style={styles.entryCopy}>
                <AppText size={15} bold>{item.title}</AppText>
                <AppText size={12} color={colors.muted}>{item.category} • पाठ</AppText>
              </View>
            </Pressable>
            <BookmarkAction id={item.id} title={item.title} />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${item.title} पढ़ें`}
              onPress={() => openItem(item)}
              style={({ pressed }) => [styles.readButton, {
                backgroundColor: solidRead ? colors.primary : colors.accentTint,
                borderColor: colors.divider,
                borderWidth: solidRead ? 0 : 1,
                opacity: pressed ? 0.78 : 1,
              }]}
            >
              <BookOpen size={19} color={solidRead ? colors.onPrimary : colors.primary} />
            </Pressable>
          </Card>
        );
      })}

      {!visible.length ? (
        <Card style={styles.empty}>
          <AppText size={16} bold>{savedOnly ? 'कोई सहेजा हुआ पाठ नहीं मिला' : 'कोई पाठ नहीं मिला'}</AppText>
          <AppText size={13} color={colors.muted}>{savedOnly ? 'पाठ खोलकर बुकमार्क जोड़ें या दूसरी श्रेणी चुनें।' : 'दूसरी श्रेणी चुनें।'}</AppText>
        </Card>
      ) : null}
      <AdBanner placement="bhakti" />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 16, gap: 14 },
  headerMeta: { width: '100%', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginTop: 3 },
  headerPill: { borderRadius: 16, paddingHorizontal: 11, paddingVertical: 4, flexShrink: 1, minWidth: 0 },
  featuredHead: { gap: 6 },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 5, minWidth: 0 },
  featureCard: { borderRadius: 20, borderWidth: 1, overflow: 'hidden' },
  featureBand: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  featureDiya: { width: 52, height: 52, borderRadius: 26, borderWidth: 1, flexShrink: 0 },
  featureBandCopy: { flex: 1, minWidth: 0, gap: 2 },
  featureBandIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  featureBody: { padding: 16, gap: 14 },
  featureActions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  featurePill: { borderRadius: 16, paddingHorizontal: 11, paddingVertical: 4 },
  featureButton: { minHeight: 44, borderRadius: 22, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 6 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  libraryLink: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 5, minHeight: 44, borderWidth: 1, borderRadius: 22, paddingHorizontal: 11 },
  entry: { padding: 10, flexDirection: 'row', alignItems: 'center', gap: 4, borderRadius: 16 },
  entryMain: { flex: 1, minWidth: 0, minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 10 },
  thumb: { width: 54, height: 54, borderRadius: 12, borderWidth: StyleSheet.hairlineWidth, overflow: 'hidden', flexShrink: 0 },
  thumbImage: { width: '100%', height: '100%' },
  entryCopy: { flex: 1, minWidth: 0, gap: 2 },
  readButton: { width: 44, height: 44, flexShrink: 0, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  empty: { minHeight: 128, alignItems: 'center', justifyContent: 'center' },
});
