import { Tabs } from 'expo-router';
import { useReducedMotion } from 'react-native-reanimated';
import { HI } from '../../src/i18n/hi';
import { translate } from '../../src/i18n';
import { useAppStore } from '../../src/store';
import { AnimatedTabBar } from '../../src/components/animated-tab-bar';

const tabRoutes = [
  { name: 'index', title: HI.navigation.home },
  { name: 'shabdvani', title: HI.navigation.sabad },
  { name: 'jap', title: HI.navigation.jap },
  { name: 'melas', title: HI.navigation.melas },
  { name: 'niyam', title: HI.navigation.rules },
];

export default function TabLayout() {
  const reducedMotion = useReducedMotion();
  const language = useAppStore((state) => state.language);
  const tabItems = tabRoutes.map((item) => ({ ...item, title: translate(item.title, language) }));
  return (
    <Tabs
      tabBar={(props) => <AnimatedTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        animation: reducedMotion ? 'none' : 'shift',
        tabBarHideOnKeyboard: true,
      }}
    >
      {tabItems.map(({ name, title }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{ title, tabBarAccessibilityLabel: language === 'en' ? `${title} tab` : `${title} टैब` }}
        />
      ))}
    </Tabs>
  );
}
