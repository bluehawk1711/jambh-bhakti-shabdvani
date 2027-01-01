import { useColorScheme } from 'react-native';
import { useAppStore } from './store';

export const lightColors = {
  primary: '#963F00',
  forest: '#3D6656',
  forestText: '#F5FFF9',
  forestMuted: '#D4EBDD',
  forestOnAccent: '#234C3D',
  sage: '#BDE8D2',
  sageTint: '#DFF3E8',
  accent: '#963F00',
  accentTint: '#FFEBD6',
  gold: '#A94807',
  amberText: '#8B3A00',
  background: '#FFF8F5',
  surface: '#FFFFFF',
  tint: '#FBF0E9',
  divider: '#E8C8B8',
  ink: '#30231D',
  muted: '#786257',
  onPrimary: '#FFFFFF',
  danger: '#A52D2D',
  heroBackground: '#963F00',
  heroSurface: '#A94C08',
  heroText: '#FFF9F4',
  heroMuted: '#F1D5C0',
  heroLine: '#C77B44',
  heroAccent: '#FFE6C5',
  heroOnAccent: '#693000',
  panchangBackground: '#28211D',
  panchangSurface: '#392D25',
  panchangLine: '#624B37',
  moonShadow: '#2D211A',
  moonBright: '#FFF0BC',
  moonGold: '#E9A64B',
};

export const darkColors = {
  primary: '#FFAD66',
  forest: '#315849',
  forestText: '#F5FFF9',
  forestMuted: '#D4EBDD',
  forestOnAccent: '#17382B',
  sage: '#76B99A',
  sageTint: '#22372C',
  accent: '#FFAD66',
  accentTint: '#382719',
  gold: '#FFBD7C',
  amberText: '#FFC88D',
  background: '#12100F',
  surface: '#1C1917',
  tint: '#26211D',
  divider: '#44372F',
  ink: '#F4ECE5',
  muted: '#C7B6A9',
  onPrimary: '#28170B',
  danger: '#FFB4AB',
  heroBackground: '#5B2B08',
  heroSurface: '#713609',
  heroText: '#F4ECE5',
  heroMuted: '#D7BFAE',
  heroLine: '#62432D',
  heroAccent: '#FFAD66',
  heroOnAccent: '#28170B',
  panchangBackground: '#211B17',
  panchangSurface: '#302620',
  panchangLine: '#594332',
  moonShadow: '#090807',
  moonBright: '#FFF0BC',
  moonGold: '#FFB66C',
};

export type AppColors = typeof lightColors;

export function useThemeColors(): AppColors {
  const appearance = useAppStore((state) => state.appearance);
  const systemScheme = useColorScheme();
  return appearance === 'dark' || (appearance === 'system' && systemScheme === 'dark') ? darkColors : lightColors;
}

export function scaledFont(base: number, size: 'small' | 'medium' | 'large') {
  const factor = size === 'small' ? 0.92 : size === 'large' ? 1.16 : 1;
  return Math.round(base * factor);
}
