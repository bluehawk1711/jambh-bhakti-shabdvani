import { useLayoutEffect, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useIsFocused } from 'expo-router/react-navigation';
import Animated, { Easing, ReduceMotion, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

type Motion = 'push' | 'lift' | 'fade';

export function WebRouteTransition({ children, motion, duration }: { children: ReactNode; motion: Motion; duration: number }) {
  const focused = useIsFocused();
  const reducedMotion = useReducedMotion();
  const progress = useSharedValue(1);
  const motionStyle = useAnimatedStyle(() => {
    const remaining = 1 - progress.value;
    return {
      opacity: 1 - remaining * 0.42,
      transform: [
        { translateX: motion === 'push' ? remaining * 18 : 0 },
        { translateY: motion === 'lift' ? remaining * 28 : 0 },
      ],
    };
  });

  useLayoutEffect(() => {
    if (!focused || reducedMotion) {
      progress.value = 1;
      return;
    }
    progress.value = 0;
    progress.value = withTiming(1, {
      duration,
      easing: Easing.out(Easing.cubic),
      reduceMotion: ReduceMotion.System,
    });
  }, [duration, focused, motion, progress, reducedMotion]);

  return (
    <View style={styles.viewport}>
      <Animated.View style={[styles.content, motionStyle]}>{children}</Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  viewport: { flex: 1, minWidth: 0, overflow: 'hidden' },
  content: { flex: 1, minWidth: 0 },
});
