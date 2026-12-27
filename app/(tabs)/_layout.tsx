import { Tabs } from 'expo-router';
import { BookOpen, CalendarDays, House, ListChecks, CircleDot } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColors } from '../../src/theme';
import { HI } from '../../src/i18n/hi';

const tabItems = [
  { name: 'index', title: HI.navigation.home, icon: House },
  { name: 'shabdvani', title: HI.navigation.sabad, icon: BookOpen },
  { name: 'jap', title: HI.navigation.jap, icon: CircleDot },
  { name: 'melas', title: HI.navigation.melas, icon: CalendarDays },
  { name: 'niyam', title: HI.navigation.rules, icon: ListChecks },
];

export default function TabLayout() {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontFamily: 'NotoSansBold', fontSize: 11, marginTop: -2 },
        tabBarStyle: {
          height: 61 + Math.max(insets.bottom, 7),
          paddingTop: 5,
          paddingBottom: Math.max(insets.bottom, 7),
          backgroundColor: colors.surface,
          borderTopColor: colors.divider,
          elevation: 0,
        },
        tabBarHideOnKeyboard: true,
      }}
    >
      {tabItems.map(({ name, title, icon: Icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarAccessibilityLabel: `${title} टैब`,
            tabBarIcon: ({ color, focused }) => <Icon size={21} color={color} strokeWidth={focused ? 2.4 : 1.8} />,
          }}
        />
      ))}
    </Tabs>
  );
}
