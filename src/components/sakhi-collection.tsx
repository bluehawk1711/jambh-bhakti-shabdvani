import { useState } from 'react';
import { Pressable, Share, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useIsFocused } from 'expo-router/react-navigation';
import { StatusBar } from 'expo-status-bar';
import { ChevronRight, Search, Share2, X } from 'lucide-react-native';
import { bhaktiItems } from '../content/data';
import { showActionToast } from '../feedback';
import { createBhaktiShareUrl } from '../links/deep-links';
import { useAppStore } from '../store';
import { useThemeColors } from '../theme';
import { AppHeader, AppText, BookmarkAction, BottomNav, Card, Chip, IconButton, Screen, SearchField } from './ui';

const digits = new Intl.NumberFormat('hi-IN-u-nu-deva');
const sakhis = bhaktiItems.filter((item) => item.type === 'sakhi')
  .map((item, index) => ({ ...item, displayTitle: `साखी ${digits.format(index + 1)}` }));

export function SakhiCollection() {
  const router = useRouter();
  const focused = useIsFocused();
  const colors = useThemeColors();
  const bookmarks = useAppStore((state) => state.bookmarks);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);
  const needle = query.trim().toLocaleLowerCase('hi-IN');
  const matching = sakhis.filter((item) =>
    (!savedOnly || bookmarks.includes(item.id)) &&
    (item.title.includes(needle) || item.displayTitle.includes(needle)),
  );
  const featured = !savedOnly && !needle ? matching[0] : undefined;
  const list = featured ? matching.slice(1) : matching;
  const savedCount = sakhis.filter((item) => bookmarks.includes(item.id)).length;
  const openItem = (id: string) => router.push(`/bhakti/sakhi/${id}`);
  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/bhakti');
  };
  const toggleSearch = () => {
    if (searchOpen) setQuery('');
    setSearchOpen(!searchOpen);
  };
  const shareSakhi = async (id: string, title: string) => {
    try {
      const result = await Share.share({ message: `${title}\n${createBhaktiShareUrl(id)}\nजाम्भाणी साखियाँ · जम्भ भक्ति` });
      if (result.action === Share.sharedAction) showActionToast('साखी साझा की गई', title);
    } catch {
      showActionToast('साझा नहीं हो सका', 'फिर से कोशिश करें।', 'warning');
    }
  };

  return (
    <Screen footer={<BottomNav />} contentStyle={styles.content} masthead={
      <AppHeader
        variant="editorial"
        title="जाम्भाणी साखियाँ"
        subtitle="सदाचार, दया और धर्म के संक्षिप्त सूत्र"
        onBack={goBack}
        right={<IconButton icon={searchOpen ? X : Search} label={searchOpen ? 'साखी खोज बंद करें' : 'साखियाँ खोजें'} tone="mastheadAction" onPress={toggleSearch} />}
      />
    }>
      {focused ? <StatusBar style="light" /> : null}
      {searchOpen ? <SearchField
        autoFocus
        accessibilityLabel="साखी का नाम या संख्या"
        placeholder="साखी की संख्या खोजें…"
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={() => showActionToast(`${digits.format(matching.length)} साखियाँ मिलीं`)}
      /> : null}

      {featured ? <Card tone="forest" style={styles.feature}>
        <View style={styles.featureActions}>
          <AppText size={12} bold color={colors.sage}>चुनी हुई साखी</AppText>
          <View style={styles.actions}>
            <BookmarkAction id={featured.id} title={featured.title} tone="forest" />
            <IconButton icon={Share2} label="साखी साझा करें" tone="forestAction" onPress={() => void shareSakhi(featured.id, featured.displayTitle)} />
          </View>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel={`${featured.title} खोलें`} onPress={() => openItem(featured.id)} style={({ pressed }) => [styles.featureLink, { opacity: pressed ? 0.75 : 1 }]}>
          <View style={styles.copy}>
            <AppText size={25} serif bold color={colors.heroText}>{featured.displayTitle}</AppText>
            <AppText size={13} color={colors.heroText}>इस साखी का प्रमाणित पाठ अभी उपलब्ध नहीं है।</AppText>
          </View>
          <ChevronRight size={20} color={colors.heroText} />
        </Pressable>
      </Card> : null}

      <View style={styles.filters}>
        <Chip label="सभी साखियाँ" selected={!savedOnly} onPress={() => setSavedOnly(false)} />
        <Chip label={`सहेजे हुए (${digits.format(savedCount)})`} selected={savedOnly} onPress={() => setSavedOnly(true)} />
      </View>

      {list.map((item, index) => (
        <Card key={item.id} style={[styles.entry, {
          backgroundColor: index % 3 === 0 ? colors.accentTint : index % 3 === 2 ? colors.sageTint : colors.surface,
        }]}>
          <Pressable accessibilityRole="button" accessibilityLabel={`${item.title} खोलें`} onPress={() => openItem(item.id)} style={({ pressed }) => [styles.entryLink, { opacity: pressed ? 0.7 : 1 }]}>
            <View style={styles.copy}>
              <AppText size={18} serif bold>{item.displayTitle}</AppText>
              <AppText size={13} color={colors.muted}>प्रमाणित पाठ उपलब्ध नहीं</AppText>
            </View>
            <ChevronRight size={18} color={colors.primary} />
          </Pressable>
          <BookmarkAction id={item.id} title={item.title} />
        </Card>
      ))}
      {!matching.length ? <Card>
        <AppText size={16} bold>{savedOnly ? 'कोई सहेजी हुई साखी नहीं मिली' : 'कोई साखी नहीं मिली'}</AppText>
        <AppText size={13} color={colors.muted}>{needle ? 'कोई दूसरी संख्या या नाम खोजें।' : 'सभी साखियाँ खोलकर किसी साखी को सहेजें।'}</AppText>
      </Card> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: 13, paddingTop: 16 },
  feature: { borderRadius: 18, padding: 16, gap: 3 },
  featureActions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  actions: { flexDirection: 'row', gap: 5 },
  featureLink: { flexDirection: 'row', alignItems: 'center', minHeight: 44, gap: 8, paddingBottom: 4 },
  copy: { flex: 1, minWidth: 0, gap: 3 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  entry: { padding: 11, flexDirection: 'row', alignItems: 'center', gap: 5 },
  entryLink: { flex: 1, minWidth: 0, minHeight: 54, flexDirection: 'row', alignItems: 'center', gap: 8, paddingLeft: 5 },
});
