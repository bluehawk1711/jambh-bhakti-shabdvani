import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type Appearance = 'system' | 'light' | 'dark';
export type AppLanguage = 'hi' | 'en';
export type FontSize = 'small' | 'medium' | 'large';

const localDay = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};

type AppState = {
  city: string;
  language: AppLanguage;
  appearance: Appearance;
  onboardingComplete: boolean;
  fontSize: FontSize;
  bookmarks: string[];
  readingPositions: Record<string, number>;
  reminders: Record<string, boolean>;
  japCount: number;
  malaCount: number;
  japGoal: 1 | 5 | 11;
  japDay: string;
  haptics: boolean;
  setCity: (city: string) => void;
  setLanguage: (language: AppLanguage) => void;
  setAppearance: (appearance: Appearance) => void;
  setOnboardingComplete: (complete: boolean) => void;
  setFontSize: (fontSize: FontSize) => void;
  setReadingPosition: (id: string, position: number) => void;
  toggleBookmark: (id: string) => void;
  setReminder: (id: string, enabled: boolean) => void;
  setJapGoal: (goal: 1 | 5 | 11) => void;
  setHaptics: (enabled: boolean) => void;
  addJap: () => boolean;
  subtractJap: () => void;
  resetJap: () => void;
};

function syncedDay(state: Pick<AppState, 'japDay' | 'japCount' | 'malaCount'>) {
  if (state.japDay === localDay()) return state;
  return { ...state, japDay: localDay(), japCount: 0, malaCount: 0 };
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      city: 'बीकानेर',
      language: 'hi',
      appearance: 'light',
      onboardingComplete: false,
      fontSize: 'medium',
      bookmarks: [],
      readingPositions: {},
      reminders: {},
      japCount: 0,
      malaCount: 0,
      japGoal: 5,
      japDay: localDay(),
      haptics: true,
      setCity: (city) => set({ city }),
      setLanguage: (language) => set({ language }),
      setAppearance: (appearance) => set({ appearance }),
      setOnboardingComplete: (onboardingComplete) => set({ onboardingComplete }),
      setFontSize: (fontSize) => set({ fontSize }),
      setReadingPosition: (id, position) => set((state) => ({ readingPositions: { ...state.readingPositions, [id]: position } })),
      toggleBookmark: (id) =>
        set((state) => ({
          bookmarks: state.bookmarks.includes(id)
            ? state.bookmarks.filter((saved) => saved !== id)
            : [...state.bookmarks, id],
        })),
      setReminder: (id, enabled) =>
        set((state) => ({ reminders: { ...state.reminders, [id]: enabled } })),
      setJapGoal: (japGoal) => set({ japGoal }),
      setHaptics: (haptics) => set({ haptics }),
      addJap: () => {
        const state = syncedDay(get());
        if (state.japCount >= 107) {
          set({ japDay: localDay(), japCount: 0, malaCount: state.malaCount + 1 });
          return true;
        }
        set({ japDay: localDay(), japCount: state.japCount + 1, malaCount: state.malaCount });
        return false;
      },
      subtractJap: () => {
        const state = syncedDay(get());
        set({ japDay: localDay(), japCount: Math.max(0, state.japCount - 1), malaCount: state.malaCount });
      },
      resetJap: () => set({ japDay: localDay(), japCount: 0 }),
    }),
    {
      name: 'jambh-bhakti-shabdvani-v1',
      storage: createJSONStorage(() => AsyncStorage),
      onRehydrateStorage: () => (_state, error) => {
        if (error) console.warn('Could not restore saved app preferences.', error);
      },
      partialize: (state) => ({
        city: state.city,
        language: state.language,
        appearance: state.appearance,
        onboardingComplete: state.onboardingComplete,
        fontSize: state.fontSize,
        bookmarks: state.bookmarks,
        readingPositions: state.readingPositions,
        reminders: state.reminders,
        japCount: state.japCount,
        malaCount: state.malaCount,
        japGoal: state.japGoal,
        japDay: state.japDay,
        haptics: state.haptics,
      }),
    },
  ),
);
