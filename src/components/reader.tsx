import { useState } from 'react';
import { ScrollView, Share, StyleSheet, View } from 'react-native';
import { Moon, Share2, Type } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActionButton, AppHeader, AppText, BookmarkAction, Card, IconButton } from './ui';
import { useAppStore } from '../store';
import { useThemeColors } from '../theme';

export function ReaderLayout({
  headerTitle,
  contentTitle,
  eyebrow,
  bookmarkId,
  source,
  contentLabel = 'मूल पाठ',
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
  previous?: () => void;
  next?: () => void;
  previousLabel?: string;
  nextLabel?: string;
}) {
  const colors = useThemeColors();
  const appearance = useAppStore((state) => state.appearance);
  const setAppearance = useAppStore((state) => state.setAppearance);
  const fontSize = useAppStore((state) => state.fontSize);
  const setFontSize = useAppStore((state) => state.setFontSize);
  const readingPosition = useAppStore((state) => state.readingPositions[bookmarkId] ?? 0);
  const setReadingPosition = useAppStore((state) => state.setReadingPosition);
  const [expandedNote, setExpandedNote] = useState(false);

  const cycleFontSize = () => setFontSize(fontSize === 'small' ? 'medium' : fontSize === 'medium' ? 'large' : 'small');
  const toggleNight = () => setAppearance(appearance === 'dark' ? 'light' : 'dark');
  const shareTitle = () => void Share.share({ message: `${contentTitle}\nजम्भ भक्ति — शब्दवाणी` });

  return (
    <SafeAreaView edges={['top', 'bottom']} style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader
        title={headerTitle}
        right={(
          <View style={styles.readerActions}>
            <IconButton icon={Type} label="पाठ का आकार बदलें" onPress={cycleFontSize} />
            <IconButton icon={Moon} label={appearance === 'dark' ? 'दिन मोड' : 'रात मोड'} selected={appearance === 'dark'} onPress={toggleNight} />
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
        <AppText size={12} bold color={colors.primary}>{eyebrow}</AppText>
        <AppText size={25} serif bold>{contentTitle}</AppText>
        <Card style={{ marginTop: 4 }}>
          <AppText size={14} bold color={colors.amberText}>{contentLabel}</AppText>
          <AppText size={17} serif>{contentTitle}</AppText>
          <View style={[styles.notice, { backgroundColor: colors.tint }]}>
            <AppText size={14} color={colors.muted}>पूरा पाठ अभी उपलब्ध नहीं है</AppText>
          </View>
        </Card>
        <Card tone="tint">
          <AppText size={14} bold color={colors.primary}>स्रोत स्थिति</AppText>
          <AppText size={14} color={colors.muted}>{source}</AppText>
        </Card>
        <Card>
          <AppText size={14} bold color={colors.primary}>पठन सुविधा</AppText>
          <AppText size={14} color={colors.muted}>अक्षर आकार अभी {fontSize === 'large' ? 'बड़ा' : fontSize === 'small' ? 'छोटा' : 'मध्यम'} है। आपका चयन इस डिवाइस पर सहेजा जाता है।</AppText>
          <ActionButton title={expandedNote ? 'नोट बंद करें' : 'सामग्री और स्रोत के बारे में'} secondary onPress={() => setExpandedNote((open) => !open)} />
          {expandedNote ? <AppText size={13} color={colors.muted}>इस नमूना ऐप में केवल दिए गए शीर्षक और संरचित जानकारी रखी गई है। प्रमाणित पाठ जुड़ने पर पाठक में दिखेगा।</AppText> : null}
        </Card>
      </ScrollView>
      <View style={[styles.footer, { backgroundColor: colors.surface, borderTopColor: colors.divider }]}>
        <ActionButton title={previousLabel} secondary disabled={!previous} onPress={() => previous?.()} />
        <AppText size={13} color={colors.muted}>पठन</AppText>
        <ActionButton title={nextLabel} disabled={!next} onPress={() => next?.()} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  readerActions: { flexDirection: 'row', alignItems: 'center', gap: 0 },
  body: { paddingHorizontal: 18, paddingTop: 18, paddingBottom: 28, gap: 16 },
  notice: { borderRadius: 13, padding: 13, marginTop: 4 },
  footer: { minHeight: 66, paddingHorizontal: 15, paddingVertical: 8, borderTopWidth: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
});
