import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { ReduceMotion, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useThemeColors } from '../theme';

/** A small schematic moon made from native views, so it renders consistently on web and native. */
export function MoonDisc({ phase, size = 120, orbit = true, animate = true }: { phase: number; size?: number; orbit?: boolean; animate?: boolean }) {
  const colors = useThemeColors();
  const cycle = Math.max(0, Math.min(0.999, phase));
  const rotation = useSharedValue(cycle * 360);
  useEffect(() => {
    rotation.value = animate ? withTiming(cycle * 360, { duration: 320, reduceMotion: ReduceMotion.System }) : cycle * 360;
  }, [animate, cycle, rotation]);
  const rotationStyle = useAnimatedStyle(() => ({ transform: [{ rotateZ: `${rotation.value}deg` }] }));
  const moonSize = size * 0.66;
  const waxing = cycle < 0.5;
  const lightLeft = waxing ? 0.5 : 0;
  const overlayWidth = cycle < 0.25
    ? moonSize * (1 - cycle * 4)
    : cycle < 0.5
      ? moonSize * (cycle * 4 - 1)
      : cycle < 0.75
        ? moonSize * (3 - cycle * 4)
        : moonSize * (cycle * 4 - 3);
  const overlayColor = cycle < 0.25 || cycle >= 0.75 ? colors.moonShadow : colors.moonBright;

  return (
    <View accessible={false} style={[styles.canvas, { width: size, height: size }]}>
      <View pointerEvents="none" style={[styles.glow, { width: size * 0.88, height: size * 0.88, borderRadius: size, backgroundColor: colors.moonGold, opacity: 0.1 }]} />
      {orbit ? <>
        <View pointerEvents="none" style={[styles.orbit, { width: size * 0.88, height: size * 0.88, borderRadius: size, borderColor: colors.heroAccent }]} />
        <View pointerEvents="none" style={[styles.orbitDot, { top: size * 0.06, backgroundColor: colors.heroAccent }]} />
      </> : null}
      <Animated.View style={[styles.moon, { width: moonSize, height: moonSize, borderRadius: moonSize }, rotationStyle]}>
        <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.moonShadow }]} />
        <View style={[styles.lightHalf, { width: '50%', left: `${lightLeft * 100}%`, backgroundColor: colors.moonBright }]} />
        {overlayWidth > 0.5 ? <View style={[styles.terminator, { width: overlayWidth, height: moonSize, left: (moonSize - overlayWidth) / 2, backgroundColor: overlayColor }]} /> : null}
        <View pointerEvents="none" style={[styles.crater, { left: moonSize * 0.2, top: moonSize * 0.21, width: moonSize * 0.12, height: moonSize * 0.12, backgroundColor: colors.moonShadow }]} />
        <View pointerEvents="none" style={[styles.crater, { left: moonSize * 0.34, top: moonSize * 0.57, width: moonSize * 0.07, height: moonSize * 0.07, backgroundColor: colors.moonShadow }]} />
        <View pointerEvents="none" style={[styles.crater, { left: moonSize * 0.48, top: moonSize * 0.72, width: moonSize * 0.16, height: moonSize * 0.16, backgroundColor: colors.moonShadow }]} />
      </Animated.View>
      <View pointerEvents="none" style={[styles.rim, { width: moonSize, height: moonSize, borderRadius: moonSize, borderColor: colors.heroAccent }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: { alignItems: 'center', justifyContent: 'center', position: 'relative' },
  glow: { position: 'absolute' },
  orbit: { position: 'absolute', borderWidth: StyleSheet.hairlineWidth, borderStyle: 'dashed', opacity: 0.4 },
  orbitDot: { position: 'absolute', width: 5, height: 5, borderRadius: 3 },
  moon: { overflow: 'hidden', position: 'relative' },
  lightHalf: { position: 'absolute', top: 0, bottom: 0 },
  terminator: { position: 'absolute', top: 0, borderRadius: 999 },
  crater: { position: 'absolute', borderRadius: 99, opacity: 0.12 },
  rim: { position: 'absolute', borderWidth: StyleSheet.hairlineWidth, opacity: 0.34 },
});
