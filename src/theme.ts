import { useColorScheme } from 'react-native';
import { useAppStore } from './store';

export const lightColors = {
  primary: '#8C5E00',
  forest: '#181818',
  sage: '#A47A35',
  accent: '#8C5E00',
  accentTint: '#FFF3D7',
  gold: '#9B6900',
  amberText: '#805300',
  background: '#FFFFFF',
  surface: '#FFFFFF',
  tint: '#FFF7E8',
  divider: '#E7DCC7',
  ink: '#28211B',
  muted: '#77695E',
  onPrimary: '#FFFFFF',
  danger: '#A52D2D',
  heroBackground: '#111111',
  heroSurface: '#1E1E1E',
  heroText: '#F4ECE5',
  heroMuted: '#BDB1A7',
  heroLine: '#3C3C3C',
  heroAccent: '#FFAD66',
  heroOnAccent: '#21150D',
  moonShadow: '#191919',
  moonBright: '#FFF0BC',
  moonGold: '#E9A64B',
};

export const darkColors = {
  primary: '#FFAD66',
  forest: '#171717',
  sage: '#D5AF72',
  accent: '#FFAD66',
  accentTint: '#332816',
  gold: '#FFBD7C',
  amberText: '#FFCA8D',
  background: '#000000',
  surface: '#111111',
  tint: '#1E1E1E',
  divider: '#3C3C3C',
  ink: '#F4ECE5',
  muted: '#BDB1A7',
  onPrimary: '#21150D',
  danger: '#FFB4AB',
  heroBackground: '#000000',
  heroSurface: '#131313',
  heroText: '#F4ECE5',
  heroMuted: '#BDB1A7',
  heroLine: '#3C3C3C',
  heroAccent: '#FFAD66',
  heroOnAccent: '#21150D',
  moonShadow: '#060606',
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
