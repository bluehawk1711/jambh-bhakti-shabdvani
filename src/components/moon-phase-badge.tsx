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
  const radius = 19;
  const offset = discOffset(illumination, radius);
  const shadowX = 23 + (waxing ? -offset : offset);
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
      <Svg width={48} height={48} viewBox="0 0 46 46" accessibilityLabel={`${phaseLabel} का चंद्रमा`}>
        <Circle cx={23} cy={23} r={radius} fill="#F5C767" />
        <Circle cx={shadowX} cy={23} r={radius} fill="#12392F" />
        <Circle cx={23} cy={23} r={radius} fill="none" stroke="#F9D98E" strokeWidth={1} opacity={0.8} />
      </Svg>
      <AppText size={10} bold color="#F2EDE2" numberOfLines={1}>{phaseLabel}</AppText>
      <AppText size={9} color="#D8E0D7" numberOfLines={1}>चंद्र कला</AppText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  badge: {
    width: 74,
    minHeight: 91,
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 0,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
});
