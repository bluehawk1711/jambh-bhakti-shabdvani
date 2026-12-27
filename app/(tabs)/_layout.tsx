import { Tabs } from 'expo-router';
import { BookOpen, CalendarDays, House, ListChecks, CircleDot } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from '../../src/components/ui';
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
        tabBarLabelStyle: { fontSize: 11, marginTop: 1 },
        tabBarItemStyle: { paddingTop: 3, paddingBottom: 1 },
        tabBarStyle: {
          height: 70 + Math.max(insets.bottom, 8),
          paddingTop: 4,
          paddingBottom: Math.max(insets.bottom, 8),
          backgroundColor: colors.surface,
          borderTopColor: colors.divider,
          borderTopLeftRadius: 18,
          borderTopRightRadius: 18,
          elevation: 8,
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
            tabBarLabel: ({ focused }) => (
              <AppText size={11} bold={focused} color={focused ? colors.primary : colors.muted} style={{ lineHeight: 14 }}>
                {title}
              </AppText>
            ),
            tabBarIcon: ({ color, focused }) => (
              <View style={[styles.iconPill, focused && { backgroundColor: colors.tint }]}>
                <Icon size={20} color={color} strokeWidth={focused ? 2.5 : 1.8} />
              </View>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconPill: {
    width: 44,
    height: 29,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
