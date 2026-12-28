import { useColorScheme } from 'react-native';
import { useAppStore } from './store';

export const lightColors = {
  primary: '#7C6500',
  forest: '#0B2E26',
  sage: '#466F58',
  accent: '#7C6500',
  accentTint: '#F4E8D5',
  gold: '#F5C767',
  amberText: '#7C6500',
  background: '#F7F4EB',
  surface: '#FFFFFF',
  tint: '#E8EEE5',
  divider: '#DCE2D8',
  ink: '#182B23',
  muted: '#52645B',
  onPrimary: '#FFFFFF',
  danger: '#A52D2D',
};

export const darkColors = {
  primary: '#E9B65D',
  forest: '#211F1B',
  sage: '#8AB59B',
  accent: '#E9B65D',
  accentTint: '#34352F',
  gold: '#F5C767',
  amberText: '#F5C767',
  background: '#1C1C19',
  surface: '#262722',
  tint: '#34352F',
  divider: '#44453D',
  ink: '#F2EDE2',
  muted: '#BDBDB2',
  onPrimary: '#1C1C19',
  danger: '#FFB4AB',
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
