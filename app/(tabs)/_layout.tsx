import { Tabs } from 'expo-router';
import { useReducedMotion } from 'react-native-reanimated';
import { HI } from '../../src/i18n/hi';
import { AnimatedTabBar } from '../../src/components/animated-tab-bar';

const tabItems = [
  { name: 'index', title: HI.navigation.home },
  { name: 'shabdvani', title: HI.navigation.sabad },
  { name: 'jap', title: HI.navigation.jap },
  { name: 'melas', title: HI.navigation.melas },
  { name: 'niyam', title: HI.navigation.rules },
];

export default function TabLayout() {
  const reducedMotion = useReducedMotion();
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
          options={{ title, tabBarAccessibilityLabel: `${title} टैब` }}
        />
      ))}
    </Tabs>
  );
}
