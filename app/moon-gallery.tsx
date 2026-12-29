import { useState } from 'react';
import { Linking, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { runOnJS, useSharedValue } from 'react-native-reanimated';
import { Slider } from 'panelui-native/components/slider';
import { AnimatedSegmentedControl, AppHeader, AppText, Card, Screen } from '../src/components/ui';
import { MoonDisc } from '../src/components/moon-disc';
import { closestMoonPhase, moonPhaseForTithi, moonPhases } from '../src/content/moon-phases';
import { panchangSnapshot } from '../src/content/data';
import { useThemeColors } from '../src/theme';
import { useAppStore } from '../src/store';
import { showActionToast } from '../src/feedback';

type GalleryMode = 'phases' | 'rotate' | 'orbit';
const referencePhase = moonPhaseForTithi(panchangSnapshot.paksha, panchangSnapshot.tithi);
const initialSelection = referencePhase === null ? 0 : closestMoonPhase(referencePhase);

export default function MoonGalleryScreen() {
  const colors = useThemeColors();
  const { width, fontScale } = useWindowDimensions();
  const fontSize = useAppStore((state) => state.fontSize);
  const [mode, setMode] = useState<GalleryMode>('phases');
  const [phase, setPhase] = useState<number>(moonPhases[initialSelection].phase);
  const startPhase = useSharedValue(phase);
  const currentIndex = closestMoonPhase(phase);
  const current = moonPhases[currentIndex];
  const fourColumns = width / (fontScale * (fontSize === 'large' ? 1.16 : 1)) >= 380;
  const choose = (index: number) => {
    if (index < 0 || index >= moonPhases.length) return;
    setPhase(moonPhases[index].phase);
    showActionToast(moonPhases[index].title, moonPhases[index].side, 'info');
  };
  const setDraggedPhase = (next: number) => setPhase(Math.max(0, Math.min(0.999, next)));
  const finishDrag = (next: number) => {
    const index = closestMoonPhase(Math.max(0, Math.min(0.999, next)));
    setPhase(moonPhases[index].phase);
    showActionToast(moonPhases[index].title, moonPhases[index].side, 'info');
  };
  const drag = Gesture.Pan()
    .enabled(mode === 'rotate')
    .activeOffsetX([-8, 8])
    .failOffsetY([-22, 22])
    .onBegin(() => { startPhase.value = phase; })
    .onUpdate((event) => runOnJS(setDraggedPhase)(startPhase.value - event.translationX / 360))
    .onEnd((event) => runOnJS(finishDrag)(startPhase.value - event.translationX / 360));

  return (
    <Screen>
      <AppHeader title="चंद्र कला संग्रह" subtitle="एक चक्र · आठ रूप" />
      <Card style={styles.modeCard}>
        <AppText size={12} color={colors.muted}>देखने का तरीका</AppText>
        <AnimatedSegmentedControl label="चंद्र देखने का तरीका" value={mode} onChange={(value) => {
          setMode(value as GalleryMode);
        }} options={[
          { value: 'phases', label: 'कलाएँ' }, { value: 'rotate', label: 'घुमाएँ' }, { value: 'orbit', label: 'कक्षा' },
        ]} />
      </Card>

      <Card style={styles.viewer}>
        <View style={styles.viewerTop}>
          <View style={[styles.statusDot, { backgroundColor: colors.primary }]} />
          <AppText size={12} bold color={colors.primary}>{current.side}</AppText>
          <View style={styles.flex} />
          <AppText size={12} color={colors.muted}>{String(currentIndex + 1).padStart(2, '0')} / 08</AppText>
        </View>
        {mode === 'orbit' ? <OrbitDiagram phase={phase} /> : (
          <GestureDetector gesture={drag}>
            <View style={styles.discTarget} accessibilityLabel={mode === 'rotate' ? 'चंद्र कला बदलने के लिए खींचें' : undefined}>
              <MoonDisc phase={phase} size={Math.min(width - 112, 224)} orbit />
              <AppText size={11} color={colors.muted}>{mode === 'rotate' ? 'बदलने के लिए बाएँ या दाएँ खींचें' : 'प्रकाशित भाग का शैक्षिक चित्र'}</AppText>
            </View>
          </GestureDetector>
        )}
        <AppText size={24} serif bold color={colors.primary} style={styles.center}>{current.title}</AppText>
        <AppText size={13} color={colors.muted} style={styles.center}>{current.description}</AppText>
        <View style={[styles.summary, { backgroundColor: colors.tint }]}>
          <View style={styles.summaryCell}><AppText size={10} color={colors.muted}>चरण</AppText><AppText size={12} bold>{currentIndex + 1} / 8</AppText></View>
          <View style={styles.summaryCell}><AppText size={10} color={colors.muted}>पक्ष</AppText><AppText size={12} bold>{current.side}</AppText></View>
          <View style={styles.summaryCell}><AppText size={10} color={colors.muted}>चित्र</AppText><AppText size={12} bold>शैक्षिक</AppText></View>
        </View>
        <Slider label="चंद्र चक्र में स्थिति" value={phase} min={0} max={0.999} step={0.001} onValueChange={setDraggedPhase} onValueCommit={finishDrag} color="primary" size="md" />
        <View style={styles.arrowRow}>
          <PhaseButton direction="previous" disabled={currentIndex === 0} onPress={() => choose(currentIndex - 1)} />
          <View style={styles.flex} />
          <PhaseButton direction="next" disabled={currentIndex === 7} onPress={() => choose(currentIndex + 1)} />
        </View>
      </Card>

      {mode === 'phases' ? <>
        <View style={styles.sectionTitle}><AppText size={18} serif bold>सभी चंद्र कलाएँ</AppText><AppText size={11} color={colors.muted}>स्पर्श करके चुनें</AppText></View>
        <View style={styles.grid}>{moonPhases.map((item, index) => <Pressable key={item.phase} accessibilityRole="button" accessibilityLabel={`${index + 1}। ${item.title}। ${item.side}`} accessibilityState={{ selected: index === currentIndex }} onPress={() => choose(index)}
          style={({ pressed }) => [styles.tile, { width: fourColumns ? '23.5%' : '48%', backgroundColor: index === currentIndex ? colors.accentTint : colors.surface, borderColor: index === currentIndex ? colors.primary : colors.divider, opacity: pressed ? 0.7 : 1 }]}>
          <View style={[styles.thumbnail, { backgroundColor: colors.background }]}><MoonDisc phase={item.phase} size={54} orbit={false} animate={false} /></View>
          <AppText size={11} bold={index === currentIndex} color={index === currentIndex ? colors.primary : colors.ink} style={styles.center}>{item.short}</AppText>
          <AppText size={10} color={colors.muted}>{index === 0 ? 'नया चक्र' : index < 4 ? 'शुक्ल पक्ष' : index === 4 ? 'पूरा प्रकाशित' : 'कृष्ण पक्ष'}</AppText>
          {index === currentIndex ? <View style={[styles.selection, { backgroundColor: colors.primary }]} /> : null}
        </Pressable>)}</View>
      </> : <Card tone="tint" style={styles.modeHelp}>
        <AppText size={14} bold>{mode === 'rotate' ? 'चंद्र को हाथ से घुमाएँ' : 'पृथ्वी के चारों ओर चंद्रमा'}</AppText>
        <AppText size={12} color={colors.muted}>{mode === 'rotate' ? 'मुख्य चंद्र चित्र पर उँगली खींचें। नीचे की पट्टी से भी चरण चुन सकते हैं।' : 'कक्षा और प्रकाशित भाग का संबंध समझाने वाला चित्र। यह वास्तविक दूरी या तारीख का माप नहीं है।'}</AppText>
      </Card>}

      <Pressable accessibilityRole="button" accessibilityLabel="पंचांग से जुड़ी चंद्र कला पर लौटें" onPress={() => {
        setPhase(moonPhases[initialSelection].phase);
        setMode('phases');
        showActionToast('पंचांग की चंद्र कला', `${panchangSnapshot.paksha} · ${panchangSnapshot.tithi}`, 'info');
      }} style={[styles.reset, { borderColor: colors.divider }]}>
        <RotateCcw size={16} color={colors.primary} /><AppText size={12} bold color={colors.primary}>पंचांग की कला पर लौटें</AppText>
      </Pressable>
      <Card tone="tint" style={styles.note}>
        <AppText size={13} bold>चंद्रमा का रूप क्यों बदलता है?</AppText>
        <AppText size={12} color={colors.muted}>चंद्रमा सूर्य के प्रकाश से चमकता है। पृथ्वी से उसके प्रकाशित भाग का अलग-अलग हिस्सा दिखाई देता है। यह चित्र किसी तारीख का खगोलीय माप नहीं है।</AppText>
        <Pressable accessibilityRole="link" accessibilityLabel="NASA पर चंद्र कलाओं के बारे में पढ़ें, अंग्रेज़ी में" onPress={() => {
          void Linking.openURL('https://science.nasa.gov/moon/moon-phases/').catch(() => showActionToast('लिंक नहीं खुला', 'फिर कोशिश करें।', 'warning'));
        }} style={styles.source}><AppText size={12} bold color={colors.primary}>NASA · अधिक जानें (अंग्रेज़ी)</AppText><ArrowUpRight size={15} color={colors.primary} /></Pressable>
      </Card>
    </Screen>
  );
}

function OrbitDiagram({ phase }: { phase: number }) {
  const colors = useThemeColors();
  const angle = phase * Math.PI * 2 - Math.PI / 2;
  const x = 50 + Math.cos(angle) * 35;
  const y = 50 + Math.sin(angle) * 35;
  return <View style={styles.orbitWrap} accessibilityLabel="पृथ्वी के चारों ओर चंद्र कक्षा का शैक्षिक चित्र">
    <View style={[styles.orbitTrack, { borderColor: colors.divider }]} />
    <View style={[styles.earth, { backgroundColor: colors.accentTint, borderColor: colors.divider }]}><AppText size={11} bold color={colors.primary}>पृथ्वी</AppText></View>
    <View style={[styles.sun, { backgroundColor: colors.primary }]} />
    <View style={[styles.moonPoint, { left: `${x}%`, top: `${y}%`, backgroundColor: colors.primary }]} />
    <AppText size={11} color={colors.muted} style={styles.sunLabel}>सूर्य का प्रकाश →</AppText>
  </View>;
}

function PhaseButton({ direction, disabled, onPress }: { direction: 'previous' | 'next'; disabled: boolean; onPress: () => void }) {
  const colors = useThemeColors();
  const Icon = direction === 'previous' ? ArrowLeft : ArrowRight;
  return <Pressable disabled={disabled} accessibilityRole="button" accessibilityLabel={direction === 'previous' ? 'पिछली चंद्र कला' : 'अगली चंद्र कला'} accessibilityState={{ disabled }} onPress={onPress}
    style={({ pressed }) => [styles.arrow, { backgroundColor: colors.surface, borderColor: colors.divider, opacity: disabled ? 0.35 : pressed ? 0.6 : 1 }]}><Icon size={20} color={colors.primary} /></Pressable>;
}

const styles = StyleSheet.create({
  modeCard: { gap: 10, padding: 13, borderRadius: 18 },
  viewer: { gap: 11, padding: 14, borderRadius: 24 },
  viewerTop: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  statusDot: { width: 7, height: 7, borderRadius: 4 },
  flex: { flex: 1 },
  center: { textAlign: 'center' },
  discTarget: { minHeight: 220, alignItems: 'center', justifyContent: 'center', gap: 2 },
  summary: { flexDirection: 'row', borderRadius: 15, paddingVertical: 9 },
  summaryCell: { flex: 1, minWidth: 0, alignItems: 'center', gap: 2, paddingHorizontal: 5 },
  arrowRow: { flexDirection: 'row', alignItems: 'center' },
  arrow: { width: 44, height: 44, borderRadius: 22, borderWidth: 1, justifyContent: 'center', alignItems: 'center' },
  sectionTitle: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 8 },
  tile: { minHeight: 112, paddingVertical: 9, paddingHorizontal: 3, borderRadius: 15, borderWidth: 1, alignItems: 'center', justifyContent: 'center', gap: 3 },
  thumbnail: { borderRadius: 28, overflow: 'hidden' },
  selection: { height: 3, width: 15, borderRadius: 2, marginTop: 1 },
  modeHelp: { gap: 6 },
  orbitWrap: { width: '100%', maxWidth: 280, height: 210, alignSelf: 'center', position: 'relative', alignItems: 'center', justifyContent: 'center' },
  orbitTrack: { width: '70%', aspectRatio: 1, borderRadius: 999, borderWidth: 1, borderStyle: 'dashed' },
  earth: { position: 'absolute', width: 68, height: 68, borderRadius: 34, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  sun: { position: 'absolute', width: 18, height: 18, borderRadius: 9, right: '1%', top: '47%' },
  moonPoint: { position: 'absolute', width: 16, height: 16, borderRadius: 8, marginLeft: -8, marginTop: -8 },
  sunLabel: { position: 'absolute', right: 0, bottom: 8 },
  reset: { minHeight: 44, borderWidth: 1, borderRadius: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 10 },
  note: { gap: 8 },
  source: { minHeight: 44, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6 },
});
