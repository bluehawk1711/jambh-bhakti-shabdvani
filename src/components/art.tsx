import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { View } from 'react-native';

export function DesertArt({ height = 154 }: { height?: number }) {
  return (
    <View accessibilityLabel="मरुस्थल का प्रतीकात्मक चित्रण" style={{ width: '100%', height, overflow: 'hidden' }}>
      <Svg width="100%" height="100%" viewBox="0 0 360 180" preserveAspectRatio="xMidYMid slice">
        <Rect width="360" height="180" fill="#E7B984" />
        <Path d="M0 68 Q70 18 145 72 T290 58 T420 62 V180 H0Z" fill="#F2D2A7" />
        <Circle cx="282" cy="40" r="20" fill="#F5C767" />
        <Path d="M0 117 Q72 72 151 114 T326 111 T420 102 V180 H0Z" fill="#D89E61" />
        <Path d="M0 142 Q78 110 152 140 T302 137 T420 126 V180 H0Z" fill="#C8864E" />
        <Path d="M0 159 Q77 132 161 157 T331 149 T420 145 V180 H0Z" fill="#A9693D" />
        <Path d="M83 139 V96 M83 108 Q58 87 48 89 M83 113 Q103 86 120 86 M83 120 Q57 106 43 109 M83 124 Q106 105 130 105" stroke="#244B38" strokeWidth="4" strokeLinecap="round" fill="none" />
        <Path d="M83 96 Q72 91 67 83 M83 103 Q95 96 101 87 M83 112 Q71 108 65 100 M83 118 Q94 111 102 103" stroke="#466F58" strokeWidth="2" strokeLinecap="round" fill="none" />
        <Path d="M195 142 L220 118 L247 142 Z" fill="#E6BD85" />
        <Path d="M205 142 V127 H236 V142 M217 127 V120 H224 V127" fill="#F7E8CE" stroke="#8A6240" strokeWidth="2" />
      </Svg>
    </View>
  );
}

export function SymbolicDhamArt({ height = 116 }: { height?: number }) {
  return (
    <View accessibilityLabel="धाम का प्रतीकात्मक चित्रण" style={{ height, overflow: 'hidden', borderTopLeftRadius: 15, borderTopRightRadius: 15 }}>
      <DesertArt height={height} />
    </View>
  );
}

export function DuneSilhouette() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 360 120" preserveAspectRatio="none">
      <Path d="M0 95 Q64 48 136 83 T270 75 T390 62 V130 H0Z" fill="#F5C767" opacity={0.13} />
      <Path d="M0 108 Q82 70 155 100 T292 89 T390 77 V130 H0Z" fill="#D68C29" opacity={0.14} />
    </Svg>
  );
}
