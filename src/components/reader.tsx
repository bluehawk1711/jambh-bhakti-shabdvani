import { ScrollView, Share, StyleSheet, View, Pressable } from 'react-native';
import { BookOpen, ChevronLeft, ChevronRight, Info, Share2 } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ModeToggle } from '@/components/ui/mode-toggle';
import { ActionButton, AppHeader, AppText, BookmarkAction, Card, IconButton, Screen } from './ui';
import { useAppStore, type FontSize } from '../store';
import { useThemeColors } from '../theme';
import { showActionToast } from '../feedback';

type GlossaryItem = { term: string; meaning: string };

export function ReaderUnavailable({ title, message, action, onPress }: { title: string; message: string; action: string; onPress: () => void }) {
  const colors = useThemeColors();
  return <Screen>
    <AppHeader title={title} />
    <AppText size={15} color={colors.muted}>{message}</AppText>
    <ActionButton title={action} onPress={onPress} secondary />
  </Screen>;
}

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
  const changeFontSize = (direction: -1 | 1) => {
    const sizes: FontSize[] = ['small', 'medium', 'large'];
    const next = sizes[Math.max(0, Math.min(2, sizes.indexOf(fontSize) + direction))];
    if (next === fontSize) return;
    setFontSize(next);
    showActionToast('पाठ आकार बदला', next === 'small' ? 'छोटा' : next === 'large' ? 'बड़ा' : 'मध्यम', 'info');
  };
  const positionMatch = positionLabel?.match(/(\d+)\s*\/\s*(\d+)/);
  const progress = positionMatch && Number(positionMatch[2]) > 0
    ? Math.max(0, Math.min(1, Number(positionMatch[1]) / Number(positionMatch[2])))
    : null;
  const hasNavigation = Boolean(previous || next || positionLabel);
  const shareTitle = async () => {
    try {
      const result = await Share.share({ message: `${contentTitle}\nजम्भ भक्ति — शब्दवाणी` });
      if (result.action === Share.sharedAction) showActionToast('साझा किया गया', contentTitle);
    } catch {
      showActionToast('साझा नहीं हो सका', 'फिर से कोशिश करें।', 'warning');
    }
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader
        title={headerTitle}
        actionsBelow
        inset
        right={(
          <View style={styles.readerActions}>
            <View style={[styles.fontControls, { backgroundColor: colors.tint, borderColor: colors.divider }]}>
              <FontButton label="अक्षर छोटे करें" size={14} disabled={fontSize === 'small'} onPress={() => changeFontSize(-1)} />
              <View style={[styles.fontDivider, { backgroundColor: colors.divider }]} />
              <FontButton label="अक्षर बड़े करें" size={20} disabled={fontSize === 'large'} onPress={() => changeFontSize(1)} />
            </View>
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
          <AppText size={12} bold color={colors.primary}>{eyebrow}</AppText>
          <AppText accessibilityRole="header" size={26} serif bold>{contentTitle}</AppText>
        </View>

        <Card style={styles.sourceCard}>
          <View style={styles.sourceHeading}><BookOpen size={17} color={colors.primary} /><AppText size={13} bold color={colors.primary}>{excerpt ? 'मूल पाठ का अंश' : contentLabel}</AppText></View>
          {excerpt ? <AppText size={18} serif selectable>{excerpt}</AppText> : null}
          <View style={[styles.notice, { backgroundColor: colors.tint, borderColor: colors.divider }]}>
            <Info size={16} color={colors.primary} style={styles.noticeIcon} />
            <AppText size={13} color={colors.muted} style={styles.noticeCopy}>इस पाठ का प्रमाणित मूल पाठ अभी उपलब्ध नहीं है।</AppText>
          </View>
        </Card>

        {explanation ? <View style={styles.textSection}>
          <ReaderSectionHeading title="सरल भावार्थ" />
          <AppText size={17} selectable>{explanation}</AppText>
        </View> : null}

        {context ? (
          <Card tone="tint" style={styles.contextCard}>
            <ReaderSectionHeading title="प्रसंग" />
            <AppText size={15} selectable>{context}</AppText>
          </Card>
        ) : null}

        {glossary.length ? <View style={styles.textSection}>
          <ReaderSectionHeading title="कठिन शब्द" />
            <Card style={styles.glossary}>
              {glossary.map((item, index) => (
                <View key={item.term} style={[styles.glossaryRow, index < glossary.length - 1 && { borderBottomColor: colors.divider, borderBottomWidth: StyleSheet.hairlineWidth }]}>
                  <AppText size={16} bold selectable style={styles.glossaryTerm}>{item.term}</AppText>
                  <AppText size={14} color={colors.muted} selectable style={styles.glossaryMeaning}>{item.meaning}</AppText>
                </View>
              ))}
            </Card>
        </View> : null}

        <View style={[styles.sourceNote, { borderTopColor: colors.divider }]}>
          <AppText size={12} color={colors.muted} selectable>{source}</AppText>
        </View>
      </ScrollView>
      {hasNavigation ? <View style={[styles.footer, { backgroundColor: colors.surface, borderTopColor: colors.divider }]}>
        {progress !== null ? <View style={[styles.progressTrack, { backgroundColor: colors.divider }]}><View style={[styles.progressFill, { width: `${progress * 100}%`, backgroundColor: colors.primary }]} /></View> : null}
        <FooterButton title={previousLabel} direction="previous" disabled={!previous} onPress={() => previous?.()} />
        {positionLabel ? <AppText size={13} bold color={colors.muted} style={styles.footerPosition}>{positionLabel}</AppText> : null}
        <FooterButton title={nextLabel} direction="next" primary disabled={!next} onPress={() => next?.()} />
      </View> : null}
    </SafeAreaView>
  );
}

function ReaderSectionHeading({ title }: { title: string }) {
  const colors = useThemeColors();
  return <View style={styles.sectionHeading}><View style={[styles.sectionMarker, { backgroundColor: colors.primary }]} /><AppText size={13} bold color={colors.primary}>{title}</AppText></View>;
}

function FontButton({ label, size, disabled, onPress }: { label: string; size: number; disabled: boolean; onPress: () => void }) {
  const colors = useThemeColors();
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} style={({ pressed }) => [styles.fontButton, { opacity: disabled ? 0.42 : pressed ? 0.65 : 1 }]}><AppText size={size} bold color={colors.primary}>अ</AppText></Pressable>;
}

function FooterButton({ title, disabled, onPress, primary = false, direction }: { title: string; disabled?: boolean; onPress: () => void; primary?: boolean; direction: 'previous' | 'next' }) {
  const colors = useThemeColors();
  const cleanTitle = title.replace(/[‹›]/g, '').trim();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.footerButton, { backgroundColor: primary ? colors.primary : colors.tint, borderColor: primary ? colors.primary : colors.divider, opacity: disabled ? 0.46 : pressed ? 0.76 : 1 }]}
    >
      {direction === 'previous' ? <ChevronLeft size={17} color={primary ? colors.onPrimary : colors.primary} /> : null}
      <AppText size={14} bold color={primary ? colors.onPrimary : colors.primary}>{cleanTitle}</AppText>
      {direction === 'next' ? <ChevronRight size={17} color={primary ? colors.onPrimary : colors.primary} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  readerActions: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  fontControls: { flexDirection: 'row', alignItems: 'center', borderRadius: 15, borderWidth: 1, overflow: 'hidden' },
  fontButton: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  fontDivider: { width: StyleSheet.hairlineWidth, height: 24 },
  body: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 28, gap: 18 },
  titleBlock: { gap: 7 },
  sourceCard: { padding: 17, gap: 12, borderRadius: 18 },
  sourceHeading: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  notice: { borderRadius: 13, borderWidth: 1, padding: 12, marginTop: 1, flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  noticeIcon: { marginTop: 4 },
  noticeCopy: { flex: 1, minWidth: 0 },
  textSection: { gap: 10 },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sectionMarker: { width: 4, height: 18, borderRadius: 2 },
  contextCard: { padding: 15, gap: 6, borderRadius: 17 },
  glossary: { padding: 0, overflow: 'hidden', gap: 0, borderRadius: 16 },
  glossaryRow: { minHeight: 48, paddingHorizontal: 14, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  glossaryTerm: { flex: 0.55, minWidth: 0 },
  glossaryMeaning: { flex: 1, minWidth: 0, textAlign: 'right' },
  sourceNote: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 12 },
  footer: { minHeight: 66, paddingHorizontal: 10, paddingTop: 9, paddingBottom: 7, borderTopWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  footerPosition: { minWidth: 58, textAlign: 'center' },
  progressTrack: { position: 'absolute', top: 0, left: 0, right: 0, height: 2 },
  progressFill: { height: 2 },
  footerButton: { minWidth: 0, flexShrink: 1, minHeight: 44, borderWidth: 1, borderRadius: 10, paddingHorizontal: 10, flexDirection: 'row', gap: 3, alignItems: 'center', justifyContent: 'center' },
});
