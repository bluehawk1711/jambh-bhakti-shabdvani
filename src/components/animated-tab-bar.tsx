import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { JSTabsProps } from 'expo-router/js-tabs';
import { BookOpen, CalendarDays, CircleDot, House, ListChecks } from 'lucide-react-native';
import Animated, { ReduceMotion, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { AppText } from './ui';
import { useThemeColors } from '../theme';

const icons = {
  index: House,
  shabdvani: BookOpen,
  jap: CircleDot,
  melas: CalendarDays,
  niyam: ListChecks,
} as const;

const spring = { damping: 24, stiffness: 260, mass: 0.72, reduceMotion: ReduceMotion.System };
type TabBarProps = Parameters<NonNullable<JSTabsProps['tabBar']>>[0];

export function AnimatedTabBar({ state, descriptors, emitter, navigateToTab, insets }: TabBarProps) {
  const colors = useThemeColors();
  const [barWidth, setBarWidth] = useState(0);
  const indicatorX = useSharedValue(0);
  const cellWidth = barWidth / Math.max(state.routes.length, 1);

  useEffect(() => {
    indicatorX.value = withSpring(state.index * cellWidth + 4, spring);
  }, [cellWidth, indicatorX, state.index]);

  const indicatorStyle = useAnimatedStyle(() => ({ transform: [{ translateX: indicatorX.value }] }));
  const safeBottom = Math.max(insets.bottom, 8);

  return (
    <View
      onLayout={(event) => setBarWidth(event.nativeEvent.layout.width)}
      style={[
        styles.bar,
        {
          height: 68 + safeBottom,
          paddingBottom: safeBottom,
          backgroundColor: colors.surface,
          borderTopColor: colors.divider,
        },
      ]}
    >
      {barWidth > 0 ? (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.indicator,
            {
              left: 0,
              width: Math.max(0, cellWidth - 8),
              backgroundColor: colors.accentTint,
              borderColor: colors.divider,
            },
            indicatorStyle,
          ]}
        />
      ) : null}
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const selected = state.index === index;
        const Icon = icons[route.name as keyof typeof icons] ?? CircleDot;
        const title = options.title ?? route.name;
        const accessibilityLabel = options.tabBarAccessibilityLabel ?? `${title} टैब`;

        return (
          <TabItem
            key={route.key}
            title={title}
            Icon={Icon}
            selected={selected}
            accessibilityLabel={accessibilityLabel}
            onPress={() => {
              const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
              if (!selected && !event.defaultPrevented) navigateToTab(route.key);
            }}
            onLongPress={() => emitter.emit({ type: 'tabLongPress', target: route.key })}
          />
        );
      })}
    </View>
  );
}

function TabItem({
  title,
  Icon,
  selected,
  accessibilityLabel,
  onPress,
  onLongPress,
}: {
  title: string;
  Icon: typeof House;
  selected: boolean;
  accessibilityLabel: string;
  onPress: () => void;
  onLongPress: () => void;
}) {
  const colors = useThemeColors();
  const pressScale = useSharedValue(1);
  const itemStyle = useAnimatedStyle(() => ({ transform: [{ scale: pressScale.value }] }));

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected }}
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={() => { pressScale.value = withSpring(0.95, spring); }}
      onPressOut={() => { pressScale.value = withSpring(1, spring); }}
      style={styles.item}
    >
      <Animated.View style={[styles.itemContent, itemStyle]}>
        <Icon size={20} color={selected ? colors.primary : colors.muted} strokeWidth={selected ? 2.35 : 1.8} />
        <AppText
          size={11}
          bold={selected}
          color={selected ? colors.primary : colors.muted}
          numberOfLines={1}
          maxFontSizeMultiplier={1.3}
          style={styles.label}
        >
          {title}
        </AppText>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingTop: 4,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    elevation: 5,
    overflow: 'hidden',
  },
  indicator: {
    position: 'absolute',
    top: 4,
    height: 56,
    borderRadius: 15,
    borderWidth: StyleSheet.hairlineWidth,
  },
  item: { flex: 1, minWidth: 0, minHeight: 58, alignItems: 'center', justifyContent: 'center' },
  itemContent: { width: '100%', minHeight: 54, alignItems: 'center', justifyContent: 'center', gap: 1 },
  label: { width: '100%', minWidth: 0, paddingHorizontal: 2, lineHeight: 18, textAlign: 'center' },
});
