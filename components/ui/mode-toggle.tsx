import { useEffect } from 'react';
import { Pressable, StyleSheet, Platform } from 'react-native';
import { Moon, Sun } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import Animated, {
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useModeToggle } from '@/hooks/useModeToggle';
import { useThemeColors } from '@/src/theme';
import { showActionToast } from '@/src/feedback';

type Props = { haptic?: boolean; round?: boolean };

/** BNA UI's animated mode-toggle, connected to the persisted app theme. */
export const ModeToggle = ({ haptic = true, round = false }: Props) => {
  const { toggleMode, isDark } = useModeToggle();
  const colors = useThemeColors();
  const rotation = useSharedValue(isDark ? 180 : 0);

  useEffect(() => {
    rotation.value = withTiming(isDark ? 180 : 0, { duration: 240, reduceMotion: ReduceMotion.System });
  }, [isDark, rotation]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));
  const Icon = isDark ? Moon : Sun;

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
      style={({ pressed }) => [styles.button, { borderRadius: round ? 22 : 14, backgroundColor: colors.surface, borderColor: colors.divider, opacity: pressed ? 0.82 : 1 }]}
    >
      <Animated.View style={animatedStyle}><Icon size={21} color={colors.primary} strokeWidth={2} /></Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: { width: 44, height: 44, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});
