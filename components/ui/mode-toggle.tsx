import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Platform } from 'react-native';
import { Moon, Sun } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useModeToggle } from '@/hooks/useModeToggle';
import { useThemeColors } from '@/src/theme';
import { showActionToast } from '@/src/feedback';

type Props = { haptic?: boolean };

/** BNA UI's animated mode-toggle, connected to the persisted app theme. */
export const ModeToggle = ({ haptic = true }: Props) => {
  const { toggleMode, isDark } = useModeToggle();
  const colors = useThemeColors();
  const rotation = useSharedValue(0);
  const scale = useSharedValue(1);
  const [showIcon, setShowIcon] = useState<'sun' | 'moon'>(isDark ? 'moon' : 'sun');

  useEffect(() => {
    scale.value = withTiming(0, { duration: 150 }, () => {
      runOnJS(setShowIcon)(isDark ? 'moon' : 'sun');
      scale.value = withTiming(1, { duration: 150 });
    });
    if (!isDark) rotation.value = withTiming(rotation.value + 180, { duration: 300 });
  }, [isDark, rotation, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: showIcon === 'sun' ? `${rotation.value}deg` : '0deg' },
      { scale: scale.value },
    ],
  }));
  const Icon = showIcon === 'moon' ? Moon : Sun;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={isDark ? 'दिन मोड चालू करें' : 'रात मोड चालू करें'}
      accessibilityState={{ selected: isDark }}
      onPress={() => {
        if (haptic && Platform.OS !== 'web') void Haptics.selectionAsync();
        toggleMode();
        showActionToast(isDark ? 'दिन मोड चालू हुआ' : 'रात मोड चालू हुआ');
      }}
      style={({ pressed }) => [styles.button, { backgroundColor: colors.surface, borderColor: colors.divider, opacity: pressed ? 0.82 : 1 }]}
    >
      <Animated.View style={animatedStyle}><Icon size={21} color={colors.primary} strokeWidth={2} /></Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: { width: 44, height: 44, borderWidth: 1, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});
