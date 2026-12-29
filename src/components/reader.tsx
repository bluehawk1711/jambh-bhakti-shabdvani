import { ScrollView, Share, StyleSheet, View, Pressable } from 'react-native';
import { Share2, Type } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ModeToggle } from '@/components/ui/mode-toggle';
import { AppHeader, AppText, BookmarkAction, Card, IconButton } from './ui';
import { useAppStore, type FontSize } from '../store';
import { useThemeColors } from '../theme';
import { showActionToast } from '../feedback';

type GlossaryItem = { term: string; meaning: string };

export function ReaderLayout({
  headerTitle,
  contentTitle,
  eyebrow,
  bookmarkId,
  source,
  contentLabel = 'मूल पाठ',
  excerpt,
  explanation,
  context,
  glossary = [],
  positionLabel,
  previous,
  next,
  previousLabel = 'पिछला',
  nextLabel = 'अगला',
}: {
  headerTitle: string;
  contentTitle: string;
  eyebrow: string;
  bookmarkId: string;
  source: string;
  contentLabel?: string;
  excerpt?: string;
  explanation?: string;
  context?: string;
  glossary?: GlossaryItem[];
  positionLabel?: string;
  previous?: () => void;
  next?: () => void;
  previousLabel?: string;
  nextLabel?: string;
}) {
  const colors = useThemeColors();
  const fontSize = useAppStore((state) => state.fontSize);
  const setFontSize = useAppStore((state) => state.setFontSize);
  const readingPosition = useAppStore((state) => state.readingPositions[bookmarkId] ?? 0);
  const setReadingPosition = useAppStore((state) => state.setReadingPosition);
  const cycleFontSize = () => {
    const nextSize: Record<FontSize, FontSize> = { small: 'medium', medium: 'large', large: 'small' };
    const next = nextSize[fontSize];
    setFontSize(next);
    showActionToast('पाठ आकार बदला', next === 'small' ? 'छोटा' : next === 'large' ? 'बड़ा' : 'मध्यम', 'info');
  };
  const shareTitle = () => {
    void Share.share({ message: `${contentTitle}\nजम्भ भक्ति — शब्दवाणी` })
      .then((result) => {
        if (result.action === Share.sharedAction) showActionToast('साझा किया गया', contentTitle);
      })
      .catch(() => showActionToast('साझा नहीं हो सका', 'फिर से कोशिश करें।', 'warning'));
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader
        title={headerTitle}
        actionsBelow
        inset
        right={(
          <View style={styles.readerActions}>
            <IconButton icon={Type} label={`पाठ आकार बदलें, अभी ${fontSize === 'small' ? 'छोटा' : fontSize === 'large' ? 'बड़ा' : 'मध्यम'}`} onPress={cycleFontSize} />
            <ModeToggle />
            <BookmarkAction id={bookmarkId} />
            <IconButton icon={Share2} label="शीर्षक साझा करें" onPress={shareTitle} />
          </View>
        )}
      />
      <ScrollView
        key={bookmarkId}
        contentOffset={{ x: 0, y: readingPosition }}
        onScrollEndDrag={(event) => setReadingPosition(bookmarkId, event.nativeEvent.contentOffset.y)}
        onMomentumScrollEnd={(event) => setReadingPosition(bookmarkId, event.nativeEvent.contentOffset.y)}
        contentContainerStyle={styles.body}
      >
        <View style={styles.titleBlock}>
          <View style={[styles.eyebrow, { backgroundColor: colors.tint }]}><AppText size={12} bold color={colors.primary}>{eyebrow}</AppText></View>
          <AppText size={25} serif bold>{contentTitle}</AppText>
        </View>

        <Card style={styles.sourceCard}>
          <AppText size={14} bold color={colors.amberText}>{contentLabel}</AppText>
          {excerpt ? <AppText size={17} serif>{excerpt}</AppText> : null}
          <View style={[styles.notice, { backgroundColor: colors.tint, borderColor: colors.divider }]}>
            <AppText size={14} color={colors.muted}>इस पाठ का प्रमाणित मूल पाठ अभी उपलब्ध नहीं है।</AppText>
          </View>
        </Card>

        <View style={styles.textSection}>
          <AppText size={14} bold color={colors.primary}>सरल भावार्थ</AppText>
          {explanation ? (
            <AppText size={17}>{explanation}</AppText>
          ) : (
            <AppText size={14} color={colors.muted}>इस पाठ का प्रमाणित भावार्थ अभी उपलब्ध नहीं है।</AppText>
          )}
        </View>

        {context ? (
          <Card tone="tint" style={styles.contextCard}>
            <AppText size={14} bold color={colors.primary}>प्रसंग</AppText>
            <AppText size={15}>{context}</AppText>
          </Card>
        ) : null}

        <View style={styles.textSection}>
          <AppText size={14} bold color={colors.primary}>कठिन शब्द</AppText>
          {glossary.length ? (
            <Card style={styles.glossary}>
              {glossary.map((item, index) => (
                <View key={item.term} style={[styles.glossaryRow, index < glossary.length - 1 && { borderBottomColor: colors.divider, borderBottomWidth: StyleSheet.hairlineWidth }]}>
                  <AppText size={16} bold>{item.term}</AppText>
                  <AppText size={14} color={colors.muted} style={styles.glossaryMeaning}>{item.meaning}</AppText>
                </View>
              ))}
            </Card>
          ) : (
            <Card tone="tint"><AppText size={14} color={colors.muted}>शब्दार्थ उपलब्ध होने पर यहाँ दिखेंगे।</AppText></Card>
          )}
        </View>

        <View style={[styles.sourceNote, { borderTopColor: colors.divider }]}>
          <AppText size={12} color={colors.muted}>{source}</AppText>
        </View>
      </ScrollView>
      <View style={[styles.footer, { backgroundColor: colors.surface, borderTopColor: colors.divider }]}>
        <FooterButton title={previousLabel} disabled={!previous} onPress={() => previous?.()} />
        <AppText size={13} color={colors.muted}>{positionLabel ?? 'पठन'}</AppText>
        <FooterButton title={nextLabel} primary disabled={!next} onPress={() => next?.()} />
      </View>
    </SafeAreaView>
  );
}

function FooterButton({ title, disabled, onPress, primary = false }: { title: string; disabled?: boolean; onPress: () => void; primary?: boolean }) {
  return <FooterPressable title={title} onPress={onPress} disabled={disabled} primary={primary} />;
}

function FooterPressable({ title, disabled, onPress, primary }: { title: string; disabled?: boolean; onPress: () => void; primary: boolean }) {
  const colors = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.footerButton, { backgroundColor: primary ? colors.primary : colors.tint, borderColor: primary ? colors.primary : colors.divider }]}
    >
      <AppText size={14} bold color={primary ? colors.onPrimary : colors.primary}>{title}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  readerActions: { flexDirection: 'row', alignItems: 'center', gap: 0 },
  body: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 28, gap: 18 },
  titleBlock: { gap: 7 },
  eyebrow: { alignSelf: 'flex-start', borderRadius: 15, paddingHorizontal: 10, paddingVertical: 3 },
  sourceCard: { padding: 17, gap: 10, borderRadius: 17 },
  notice: { borderRadius: 13, borderWidth: 1, padding: 12, marginTop: 1 },
  textSection: { gap: 8 },
  contextCard: { padding: 15, gap: 6, borderRadius: 17 },
  glossary: { padding: 0, overflow: 'hidden', gap: 0, borderRadius: 16 },
  glossaryRow: { minHeight: 48, paddingHorizontal: 14, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  glossaryMeaning: { flex: 1, textAlign: 'right' },
  sourceNote: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 12 },
  footer: { minHeight: 66, paddingHorizontal: 10, paddingVertical: 7, borderTopWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  footerButton: { minHeight: 44, borderWidth: 1, borderRadius: 13, paddingHorizontal: 14, alignItems: 'center', justifyContent: 'center' },
});
