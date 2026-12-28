import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';
import { AppText } from './ui';

const tithiNumbers: Array<[string, number]> = [
  ['प्रतिपदा', 1],
  ['द्वितीया', 2],
  ['तृतीया', 3],
  ['चतुर्थी', 4],
  ['पंचमी', 5],
  ['षष्ठी', 6],
  ['सप्तमी', 7],
  ['अष्टमी', 8],
  ['नवमी', 9],
  ['दशमी', 10],
  ['एकादशी', 11],
  ['द्वादशी', 12],
  ['त्रयोदशी', 13],
  ['चतुर्दशी', 14],
  ['पूर्णिमा', 15],
  ['अमावस्या', 15],
];

function overlapOfEqualDiscs(distanceInRadii: number) {
  const x = Math.min(1, Math.max(0, distanceInRadii / 2));
  return (2 * Math.acos(x) - 2 * x * Math.sqrt(Math.max(0, 1 - x * x))) / Math.PI;
}

function discOffset(illuminatedFraction: number, radius: number) {
  const unlitFraction = 1 - illuminatedFraction;
  let low = 0;
  let high = 2;
  for (let step = 0; step < 24; step += 1) {
    const middle = (low + high) / 2;
    if (overlapOfEqualDiscs(middle) > unlitFraction) low = middle;
    else high = middle;
  }
  return ((low + high) / 2) * radius;
}

export function MoonPhaseBadge({ paksha, tithi }: { paksha: string; tithi: string }) {
  const waxing = paksha.includes('शुक्ल');
  const darkMoon = tithi.includes('अमावस्या');
  const fullMoon = tithi.includes('पूर्णिमा');
  const tithiNumber = tithiNumbers.find(([name]) => tithi.includes(name))?.[1];
  const illumination = darkMoon
    ? 0
    : fullMoon
      ? 1
      : tithiNumber === undefined
        ? 0.5
        : waxing
          ? tithiNumber / 15
          : (15 - tithiNumber) / 15;
  const radius = 36;
  const offset = discOffset(illumination, radius);
  const shadowX = 44 + (waxing ? -offset : offset);
  const phaseLabel = illumination >= 0.95
    ? 'पूर्ण चंद्र'
    : illumination >= 0.65
      ? waxing ? 'बढ़ता चंद्र' : 'घटता चंद्र'
      : illumination >= 0.35
        ? 'अर्ध चंद्र'
        : illumination > 0.05
          ? waxing ? 'बढ़ती कला' : 'घटती कला'
          : 'अमावस्या';

  return (
    <Animated.View
      entering={FadeIn.duration(260).reduceMotion(ReduceMotion.System)}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`${paksha}, ${tithi}, ${phaseLabel}`}
      style={styles.badge}
    >
      <Svg width={88} height={88} viewBox="0 0 88 88" accessibilityLabel={`${phaseLabel} का चंद्रमा`}>
        <Circle cx={44} cy={44} r={42} fill="#F5C767" opacity={0.1} />
        <Circle cx={44} cy={44} r={39} fill="#F5C767" opacity={0.13} />
        <Circle cx={44} cy={44} r={radius} fill="#F5C767" />
        <Circle cx={30} cy={32} r={3.2} fill="#E9AD43" opacity={illumination > 0.24 ? 0.55 : 0} />
        <Circle cx={54} cy={52} r={2.2} fill="#E9AD43" opacity={illumination > 0.24 ? 0.5 : 0} />
        <Circle cx={shadowX} cy={44} r={radius} fill="#12392F" />
        <Circle cx={44} cy={44} r={radius} fill="none" stroke="#FFE5A4" strokeWidth={1.7} opacity={0.9} />
        <Circle cx={20} cy={16} r={1.3} fill="#FFE5A4" opacity={0.85} />
        <Circle cx={69} cy={13} r={1.1} fill="#FFE5A4" opacity={0.7} />
        <Circle cx={75} cy={69} r={1.4} fill="#FFE5A4" opacity={0.8} />
        <Circle cx={12} cy={63} r={0.9} fill="#FFE5A4" opacity={0.6} />
      </Svg>
      <AppText size={12} bold color="#F2EDE2" numberOfLines={1}>{phaseLabel}</AppText>
      <AppText size={10} color="#D8E0D7" numberOfLines={1}>चंद्र कला</AppText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  badge: {
    width: 110,
    minHeight: 145,
    paddingVertical: 7,
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
});
