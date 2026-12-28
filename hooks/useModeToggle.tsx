import { useColorScheme as useSystemColorScheme } from 'react-native';
import { useAppStore, type Appearance } from '@/src/store';

interface UseModeToggleReturn {
  isDark: boolean;
  mode: Appearance;
  setMode: (mode: Appearance) => void;
  currentMode: 'light' | 'dark';
  toggleMode: () => void;
}

/** Connects BNA UI's animated toggle to the app's persisted Zustand setting. */
export function useModeToggle(): UseModeToggleReturn {
  const mode = useAppStore((state) => state.appearance);
  const setAppearance = useAppStore((state) => state.setAppearance);
  const systemScheme = useSystemColorScheme();
  const scheme = mode === 'dark' || (mode === 'system' && systemScheme === 'dark') ? 'dark' : 'light';
  const setMode = (next: Appearance) => setAppearance(next);
  const toggleMode = () => setAppearance(scheme === 'dark' ? 'light' : 'dark');

  return {
    isDark: scheme === 'dark',
    mode,
    setMode,
    currentMode: scheme,
    toggleMode,
  };
}
