import { ScrollView, Share, StyleSheet, View, Pressable } from 'react-native';
import { BookOpen, ChevronLeft, ChevronRight, Info, Languages, Share2 } from 'lucide-react-native';
import { useIsFocused } from 'expo-router/react-navigation';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ModeToggle } from '@/components/ui/mode-toggle';
import { ActionButton, AppHeader, AppText, BookmarkAction, Card, IconButton, ReaderTextSizeProvider, Screen } from './ui';
import { useAppStore, type FontSize } from '../store';
import { useThemeColors } from '../theme';
import { showActionToast } from '../feedback';

type GlossaryItem = { term: string; meaning: string };
const devanagari = new Intl.NumberFormat('hi-IN-u-nu-deva', { useGrouping: false });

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
  presentation = 'standard',
  subtitle,
  shareUrl,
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
  presentation?: 'standard' | 'sabad';
  subtitle?: string;
  shareUrl?: string;
}) {
  const colors = useThemeColors();
  const focused = useIsFocused();
  const { top, bottom } = useSafeAreaInsets();
  const sabad = presentation === 'sabad';
  const fontSize = useAppStore((state) => state.fontSize);
  const setFontSize = useAppStore((state) => state.setFontSize);
  const readingPosition = useAppStore((state) => state.readingPositions[bookmarkId] ?? 0);
  const setReadingPosition = useAppStore((state) => state.setReadingPosition);
  const chooseFontSize = (next: FontSize) => {
    if (next === fontSize) return;
    setFontSize(next);
    showActionToast('पाठ आकार बदला', next === 'small' ? 'छोटा' : next === 'large' ? 'बड़ा' : 'मध्यम', 'info');
  };
  const changeFontSize = (direction: -1 | 1) => {
    const sizes: FontSize[] = ['small', 'medium', 'large'];
    chooseFontSize(sizes[Math.max(0, Math.min(2, sizes.indexOf(fontSize) + direction))]);
  };
  const positionMatch = positionLabel?.match(/^(\d+)\s*\/\s*(\d+)$/);
  const current = Number(positionMatch?.[1]);
  const total = Number(positionMatch?.[2]);
  const progress = Number.isSafeInteger(current) && Number.isSafeInteger(total) && current > 0 && current <= total
    ? current / total : null;
  const visiblePosition = progress === null ? undefined : sabad ? `${devanagari.format(current)} / ${devanagari.format(total)}` : positionLabel;
  const hasNavigation = Boolean(previous || next || visiblePosition);
  const shareTitle = async () => {
    try {
      const message = shareUrl
        ? `${contentTitle}\n${shareUrl}\nजम्भ भक्ति — शब्दवाणी`
        : `${contentTitle}\nजम्भ भक्ति — शब्दवाणी`;
      const result = await Share.share({ message });
      if (result.action === Share.sharedAction) showActionToast('साझा किया गया', contentTitle);
    } catch {
      showActionToast('साझा नहीं हो सका', 'फिर से कोशिश करें।', 'warning');
    }
  };

  return (
    <ReaderTextSizeProvider size={fontSize}>
    <SafeAreaView edges={sabad ? ['top'] : ['bottom']} style={[styles.root, { backgroundColor: sabad ? colors.heroBackground : colors.background }]}>
      {focused ? <StatusBar style="light" /> : null}
      {!sabad ? (
        <View style={{ backgroundColor: colors.heroBackground, paddingTop: top }}>
          <AppHeader
            variant="masthead"
            title={headerTitle}
            subtitle={subtitle}
            actionsBelow
            right={(
              <View style={styles.readerActions}>
                <View style={[styles.fontControls, { backgroundColor: colors.tint, borderColor: colors.divider }]}>
                  <FontButton label="अक्षर छोटे करें" size={14} disabled={fontSize === 'small'} onPress={() => changeFontSize(-1)} />
                  <View style={[styles.fontDivider, { backgroundColor: colors.divider }]} />
                  <FontButton label="अक्षर बड़े करें" size={20} disabled={fontSize === 'large'} onPress={() => changeFontSize(1)} />
                </View>
                <ModeToggle />
                <BookmarkAction id={bookmarkId} tone="masthead" />
                <IconButton icon={Share2} label="शीर्षक साझा करें" tone="mastheadSurface" onPress={shareTitle} />
              </View>
            )}
          />
        </View>
      ) : null}
      <ScrollView
        key={bookmarkId}
        contentOffset={{ x: 0, y: readingPosition }}
        onScrollEndDrag={(event) => setReadingPosition(bookmarkId, event.nativeEvent.contentOffset.y)}
        onMomentumScrollEnd={(event) => setReadingPosition(bookmarkId, event.nativeEvent.contentOffset.y)}
        style={{ backgroundColor: colors.background }}
      >
        {sabad ? <AppHeader
          variant="editorial"
          title={contentTitle}
          subtitle={subtitle}
          position={visiblePosition ? `सबद ${visiblePosition}` : undefined}
          right={<BookmarkAction id={bookmarkId} tone="masthead" />}
        /> : null}
        <View style={sabad ? styles.sabadBody : styles.body}>
          {sabad ? (
            <View style={[styles.sabadToolbar, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
              <View style={styles.toolbarGroup}>
                <FontButton label="अक्षर छोटे करें" size={14} round glyph="अ−" disabled={fontSize === 'small'} onPress={() => changeFontSize(-1)} />
                <FontButton label="मध्यम अक्षर आकार" size={15} round selected={fontSize === 'medium'} onPress={() => chooseFontSize('medium')} />
                <FontButton label="अक्षर बड़े करें" size={16} round glyph="अ+" disabled={fontSize === 'large'} onPress={() => changeFontSize(1)} />
              </View>
              <View style={styles.toolbarGroup}>
                <ModeToggle round />
                <IconButton icon={Share2} label="शीर्षक साझा करें" onPress={shareTitle} round />
              </View>
            </View>
          ) : (
          <View style={styles.titleBlock}>
            <AppText size={12} bold color={colors.primary}>{eyebrow}</AppText>
            <AppText accessibilityRole="header" size={26} serif bold>{contentTitle}</AppText>
          </View>
          )}

          <Card style={[styles.sourceCard, sabad && { backgroundColor: colors.accentTint }]}>
            <View style={[styles.sourceHeading, sabad && styles.sectionTitleRow]}>
              {!sabad ? <BookOpen size={17} color={colors.primary} /> : null}
              {sabad ? <View style={[styles.sourcePill, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
                <AppText accessibilityRole="header" size={12} bold color={colors.primary}>{excerpt ? 'मूल जाम्भाणी वाणी · अंश' : contentLabel}</AppText>
              </View> : <AppText size={13} bold color={colors.primary}>{excerpt ? 'मूल पाठ का अंश' : contentLabel}</AppText>}
              {sabad ? <BookOpen size={17} color={colors.primary} /> : null}
            </View>
            {excerpt ? <AppText size={18} serif selectable style={sabad && styles.center}>{excerpt}</AppText> : null}
            <View style={[styles.notice, sabad ? styles.inlineNotice : { backgroundColor: colors.tint, borderColor: colors.divider }]}>
              <Info size={16} color={colors.primary} style={styles.noticeIcon} />
              <AppText size={13} color={colors.muted} style={styles.noticeCopy}>इस पाठ का प्रमाणित मूल पाठ अभी उपलब्ध नहीं है।</AppText>
            </View>
            {sabad ? <AppText size={11} color={colors.muted} selectable style={styles.center}>{source}</AppText> : null}
          </Card>

          {explanation && sabad ? <>
            <Card style={styles.readingCard}>
              <View style={styles.sectionTitleRow}>
                <AppText accessibilityRole="header" size={16} bold color={colors.primary}>हिंदी भावार्थ</AppText>
                <View style={[styles.languageIcon, { backgroundColor: colors.accentTint }]}><Languages size={18} color={colors.primary} /></View>
              </View>
              <AppText size={15} selectable>{explanation}</AppText>
            </Card>
            <Card tone="tint" style={styles.readingCard}>
              <View style={styles.sectionTitleRow}>
                <AppText accessibilityRole="header" size={15} bold>राजस्थानी / मारवाड़ी व्याख्या</AppText>
                <View style={[styles.languageIcon, { backgroundColor: colors.sage }]}><BookOpen size={18} color={colors.forest} /></View>
              </View>
              <AppText size={13} color={colors.muted}>मारवाड़ी व्याख्या अभी उपलब्ध नहीं है।</AppText>
            </Card>
          </> : explanation ? <View style={styles.textSection}>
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

          {!sabad ? <View style={[styles.sourceNote, { borderTopColor: colors.divider }]}>
            <AppText size={12} color={colors.muted} selectable>{source}</AppText>
          </View> : null}
        </View>
      </ScrollView>
      {hasNavigation ? <View style={[styles.footer, { backgroundColor: colors.surface, borderTopColor: colors.divider }, sabad && { paddingBottom: 7 + bottom }]}>
        {progress !== null ? <View style={[styles.progressTrack, { backgroundColor: colors.divider }]}><View style={[styles.progressFill, { width: `${progress * 100}%`, backgroundColor: colors.primary }]} /></View> : null}
        <FooterButton title={previousLabel} direction="previous" round={sabad} disabled={!previous} onPress={() => previous?.()} />
        {visiblePosition ? <AppText size={13} bold color={colors.muted} style={styles.footerPosition}>{visiblePosition}</AppText> : null}
        <FooterButton title={nextLabel} direction="next" round={sabad} primary disabled={!next} onPress={() => next?.()} />
      </View> : null}
    </SafeAreaView>
    </ReaderTextSizeProvider>
  );
}

function ReaderSectionHeading({ title }: { title: string }) {
  const colors = useThemeColors();
  return <View style={styles.sectionHeading}><View style={[styles.sectionMarker, { backgroundColor: colors.primary }]} /><AppText size={13} bold color={colors.primary}>{title}</AppText></View>;
}

function FontButton({ label, size, disabled = false, onPress, glyph = 'अ', round = false, selected = false }: {
  label: string; size: number; disabled?: boolean; onPress: () => void; glyph?: string; round?: boolean; selected?: boolean;
}) {
  const colors = useThemeColors();
  return <Pressable
    accessibilityRole="button"
    accessibilityLabel={label}
    accessibilityState={{ disabled, selected }}
    disabled={disabled}
    onPress={onPress}
    style={({ pressed }) => [
      styles.fontButton,
      round && [styles.roundFont, { backgroundColor: selected ? colors.primary : colors.tint, borderColor: selected ? colors.primary : colors.divider }],
      { opacity: disabled ? 0.42 : pressed ? 0.65 : 1 },
    ]}
  ><AppText size={size} bold color={selected ? colors.onPrimary : colors.primary}>{glyph}</AppText></Pressable>;
}

function FooterButton({ title, disabled, onPress, primary = false, round = false, direction }: {
  title: string; disabled?: boolean; onPress: () => void; primary?: boolean; round?: boolean; direction: 'previous' | 'next';
}) {
  const colors = useThemeColors();
  const cleanTitle = title.replace(/[‹›]/g, '').trim();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.footerButton, round && styles.roundFooter, { backgroundColor: primary ? colors.primary : colors.tint, borderColor: primary ? colors.primary : colors.divider, opacity: disabled ? 0.46 : pressed ? 0.76 : 1 }]}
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
  sabadBody: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 30, gap: 15 },
  sabadToolbar: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 6, padding: 7, borderRadius: 17, borderWidth: 1 },
  toolbarGroup: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 5 },
  roundFont: { borderRadius: 22, borderWidth: 1, paddingHorizontal: 4 },
  titleBlock: { gap: 7 },
  sourceCard: { padding: 17, gap: 12, borderRadius: 18 },
  sourceHeading: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sourcePill: { borderWidth: StyleSheet.hairlineWidth, borderRadius: 14, paddingHorizontal: 9, paddingVertical: 1, minWidth: 0, flexShrink: 1 },
  sectionTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  readingCard: { padding: 16, gap: 8 },
  languageIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  center: { textAlign: 'center' },
  notice: { borderRadius: 13, borderWidth: 1, padding: 12, marginTop: 1, flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  noticeIcon: { marginTop: 4 },
  inlineNotice: { borderWidth: 0, padding: 0, marginTop: 0 },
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
  roundFooter: { borderRadius: 24, paddingHorizontal: 12 },
});
