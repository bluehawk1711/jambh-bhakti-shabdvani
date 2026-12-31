import { useEffect, useState, type ReactNode } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, useSegments, type Href } from 'expo-router';
import { ArrowLeft, BookOpen, Bookmark, CalendarDays, CircleDot, House, ListChecks, Search, X, type LucideIcon } from 'lucide-react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { ReduceMotion, interpolateColor, runOnJS, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { useAppStore } from '../store';
import { scaledFont, useThemeColors } from '../theme';
import { HI } from '../i18n/hi';
import { showActionToast } from '../feedback';

const rootTabNames = ['index', 'shabdvani', 'jap', 'melas', 'niyam'] as const;
const rootTabRoutes = ['/(tabs)', '/(tabs)/shabdvani', '/(tabs)/jap', '/(tabs)/melas', '/(tabs)/niyam'] as const;

type AppTextProps = {
  children: ReactNode;
  size?: number;
  color?: string;
  serif?: boolean;
  bold?: boolean;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
  maxFontSizeMultiplier?: number;
  accessibilityLabel?: string;
  selectable?: boolean;
  accessibilityRole?: 'header';
};

export function AppText({ children, size = 16, color, serif = false, bold = false, style, ...rest }: AppTextProps) {
  const colors = useThemeColors();
  const fontSize = useAppStore((state) => state.fontSize);
  return (
    <Text
      {...rest}
      style={[
        {
          color: color ?? colors.ink,
          fontFamily: serif ? (bold ? 'NotoSerifBold' : 'NotoSerif') : (bold ? 'NotoSansBold' : 'NotoSans'),
          fontSize: scaledFont(size, fontSize),
          // React Native scales both fontSize and lineHeight for system text size.
          lineHeight: scaledFont(Math.round(size * 1.7), fontSize),
          flexShrink: 1,
          minWidth: 0,
          includeFontPadding: true,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export function Screen({ children, scroll = true, contentStyle, footer }: {
  children: ReactNode;
  scroll?: boolean;
  bottomInset?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  footer?: ReactNode;
}) {
  const colors = useThemeColors();
  const router = useRouter();
  const segments = useSegments() as string[];
  const insets = useSafeAreaInsets();
  const currentTab = segments[1] ?? 'index';
  const tabIndex = segments[0] === '(tabs)' && segments.length <= 2 ? rootTabNames.indexOf(currentTab as (typeof rootTabNames)[number]) : -1;
  const canSwipeTabs = tabIndex >= 0;
  const changeTab = (direction: number) => {
    const next = rootTabRoutes[tabIndex + direction];
    if (next) router.navigate(next as Href);
  };
  const swipeTabs = Gesture.Pan()
    .enabled(canSwipeTabs)
    .activeOffsetX([-36, 36])
    .failOffsetY([-20, 20])
    .onEnd((event) => {
      const horizontal = Math.abs(event.translationX);
      if (horizontal < 76 || horizontal < Math.abs(event.translationY) * 1.25) return;
      // A left swipe advances to the next tab; a right swipe returns to the previous tab.
      runOnJS(changeTab)(event.translationX < 0 ? 1 : -1);
    });

  return (
    <GestureDetector gesture={swipeTabs}>
      <SafeAreaView edges={canSwipeTabs ? ['top'] : ['top', 'bottom']} style={[styles.screen, { backgroundColor: colors.background }]}>
        {scroll ? (
          <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[styles.content, contentStyle, canSwipeTabs && { paddingBottom: 84 + insets.bottom }]}>
            {children}
          </ScrollView>
        ) : (
          <View style={[styles.content, styles.fill, contentStyle, canSwipeTabs && { paddingBottom: 84 + insets.bottom }]}>{children}</View>
        )}
        {footer}
      </SafeAreaView>
    </GestureDetector>
  );
}

export function AppHeader({ title, subtitle, right, back = true, onBack, meta, actionsBelow = false, inset = false, feature }: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  back?: boolean;
  onBack?: () => void;
  meta?: ReactNode;
  actionsBelow?: boolean;
  inset?: boolean;
  feature?: ReactNode;
}) {
  const router = useRouter();
  const colors = useThemeColors();
  const home = Boolean(feature);
  const goBack = onBack ?? (() => (router.canGoBack() ? router.back() : router.replace('/(tabs)')));
  return (
    <View style={[
      styles.header,
      inset && styles.insetHeader,
      home ? { backgroundColor: colors.heroBackground } : { borderColor: colors.divider },
      home && styles.featureHeader,
    ]}>
      <View style={styles.headerRow}>
        {back ? <IconButton icon={ArrowLeft} label="पीछे जाएँ" onPress={goBack} quiet /> : null}
        {home ? (
          <View style={styles.brandLockup}>
            <Image source={require('../../assets/images/brand-diya.png')} style={styles.brandImage} accessible={false} />
            <AppText size={15} bold color={colors.heroText}>जम्भ भक्ति</AppText>
          </View>
        ) : <AppText accessibilityRole="header" size={back ? 23 : 27} serif bold style={styles.headerTitle}>{title}</AppText>}
        {right && !actionsBelow ? <View style={styles.headerActions}>{right}</View> : null}
      </View>
      {home ? <View style={styles.featureBody}>
        <View style={styles.featureCopy}>
          <AppText accessibilityRole="header" size={25} serif bold color={colors.heroText}>{title}</AppText>
          {subtitle ? <AppText size={12} color={colors.heroMuted}>{subtitle}</AppText> : null}
          {meta}
        </View>
        {feature}
      </View> : subtitle || meta ? <View style={styles.headerMeta}>
        {subtitle ? <AppText size={13} color={colors.muted} style={styles.headerSubtitle}>{subtitle}</AppText> : null}
        {meta}
      </View> : null}
      {right && actionsBelow ? <View style={[styles.headerToolbar, { borderTopColor: colors.divider }]}>{right}</View> : null}
    </View>
  );
}

export function IconButton({ icon: Icon, label, onPress, selected = false, quiet = false }: {
  icon: LucideIcon;
  label: string;
  onPress: () => void;
  selected?: boolean;
  quiet?: boolean;
}) {
  const colors = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [styles.iconButton, { borderWidth: quiet ? 0 : StyleSheet.hairlineWidth, borderColor: colors.divider, backgroundColor: selected || pressed ? colors.tint : quiet ? 'transparent' : colors.surface, opacity: pressed ? 0.75 : 1 }]}
    >
      <Icon size={21} color={selected ? colors.primary : colors.ink} />
    </Pressable>
  );
}

export function Card({ children, style, tone = 'surface' }: { children: ReactNode; style?: StyleProp<ViewStyle>; tone?: 'surface' | 'tint' | 'forest' }) {
  const colors = useThemeColors();
  const backgroundColor = tone === 'tint' ? colors.tint : tone === 'forest' ? colors.forest : colors.surface;
  return <View style={[styles.card, { backgroundColor, borderColor: tone === 'forest' ? colors.forest : colors.divider }, style]}>{children}</View>;
}

export function SectionHeading({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  const colors = useThemeColors();
  return (
    <View style={styles.sectionHeading}>
      <AppText size={20} bold style={{ flex: 1, minWidth: 0 }}>{title}</AppText>
      {action && onAction ? <Pressable onPress={onAction} accessibilityRole="button" style={styles.inlineAction}><AppText size={14} bold color={colors.primary}>{action}</AppText></Pressable> : null}
    </View>
  );
}

export function SheetHeading({ title, description, onClose }: { title: string; description: string; onClose: () => void }) {
  const colors = useThemeColors();
  return <View style={styles.sheetHeading}>
    <View style={styles.headerTitle}>
      <AppText size={19} serif bold accessibilityRole="header">{title}</AppText>
      <AppText size={13} color={colors.muted}>{description}</AppText>
    </View>
    <IconButton icon={X} label="चयन बंद करें" onPress={onClose} quiet />
  </View>;
}

export function ActionButton({ title, onPress, icon: Icon, secondary = false, disabled = false }: {
  title: string;
  onPress: () => void;
  icon?: LucideIcon;
  secondary?: boolean;
  disabled?: boolean;
}) {
  const colors = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.action, {
        backgroundColor: secondary ? colors.tint : colors.primary,
        borderColor: secondary ? colors.divider : colors.primary,
        opacity: disabled ? 0.48 : pressed ? 0.84 : 1,
      }]}
    >
      {Icon ? <Icon size={18} color={secondary ? colors.primary : colors.onPrimary} /> : null}
      <AppText size={15} bold color={secondary ? colors.primary : colors.onPrimary}>{title}</AppText>
    </Pressable>
  );
}

export function Chip({ label, selected, onPress }: { label: string; selected?: boolean; onPress: () => void }) {
  const colors = useThemeColors();
  const selection = useSharedValue(selected ? 1 : 0);
  const scale = useSharedValue(1);
  useEffect(() => {
    selection.value = withTiming(selected ? 1 : 0, { duration: 180, reduceMotion: ReduceMotion.System });
  }, [selected, selection]);
  const chipStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(selection.value, [0, 1], [colors.surface, colors.primary]),
    borderColor: interpolateColor(selection.value, [0, 1], [colors.divider, colors.primary]),
    transform: [{ scale: scale.value }],
  }));
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: Boolean(selected) }}
      onPress={() => {
        onPress();
        if (!selected) showActionToast('चयन अपडेट हुआ', label, 'info');
      }}
      onPressIn={() => { scale.value = withSpring(0.96, { damping: 22, stiffness: 280, reduceMotion: ReduceMotion.System }); }}
      onPressOut={() => { scale.value = withSpring(1, { damping: 22, stiffness: 280, reduceMotion: ReduceMotion.System }); }}
    >
      <Animated.View style={[styles.chip, chipStyle]}>
        <AppText size={13} bold={selected} color={selected ? colors.onPrimary : colors.ink}>{label}</AppText>
      </Animated.View>
    </Pressable>
  );
}

export type SegmentOption = { value: string; label: string; icon?: LucideIcon };

export function AnimatedSegmentedControl({
  options,
  value,
  onChange,
  label,
}: {
  options: SegmentOption[];
  value: string;
  onChange: (value: string) => void;
  label: string;
}) {
  const colors = useThemeColors();
  const [width, setWidth] = useState(0);
  const indicatorX = useSharedValue(4);
  const selectedIndex = Math.max(0, options.findIndex((option) => option.value === value));
  const segmentWidth = Math.max(0, width - 10) / Math.max(options.length, 1);

  useEffect(() => {
    indicatorX.value = withSpring(selectedIndex * segmentWidth + 5, {
      damping: 24,
      stiffness: 270,
      mass: 0.7,
      reduceMotion: ReduceMotion.System,
    });
  }, [indicatorX, segmentWidth, selectedIndex]);

  const indicatorStyle = useAnimatedStyle(() => ({ transform: [{ translateX: indicatorX.value }] }));

  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={label}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      style={[styles.segmentedControl, { backgroundColor: colors.tint, borderColor: colors.divider }]}
    >
      {width > 0 ? (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.segmentIndicator,
            { width: Math.max(segmentWidth - 6, 0), backgroundColor: colors.surface },
            indicatorStyle,
          ]}
        />
      ) : null}
      {options.map((option) => {
        const selected = option.value === value;
        const Icon = option.icon;
        return (
          <SegmentItem
            key={option.value}
            option={option}
            selected={selected}
            Icon={Icon}
            onPress={() => {
              if (selected) return;
              onChange(option.value);
              showActionToast('दृश्य बदल गया', option.label, 'info');
            }}
          />
        );
      })}
    </View>
  );
}

function SegmentItem({
  option,
  selected,
  Icon,
  onPress,
}: {
  option: SegmentOption;
  selected: boolean;
  Icon?: LucideIcon;
  onPress: () => void;
}) {
  const colors = useThemeColors();
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected }}
      aria-selected={selected}
      onPress={onPress}
      onPressIn={() => { scale.value = withSpring(0.97, { damping: 22, stiffness: 280, reduceMotion: ReduceMotion.System }); }}
      onPressOut={() => { scale.value = withSpring(1, { damping: 22, stiffness: 280, reduceMotion: ReduceMotion.System }); }}
      style={styles.segmentItem}
    >
      <Animated.View style={[styles.segmentItemContent, animatedStyle]}>
        {Icon ? <Icon size={14} color={selected ? colors.primary : colors.muted} /> : null}
        <AppText size={13} bold={selected} color={selected ? colors.primary : colors.muted} style={styles.segmentLabel}>
          {option.label}
        </AppText>
      </Animated.View>
    </Pressable>
  );
}

export function SearchField({ value, onChangeText, placeholder, accessibilityLabel = 'खोजें', onSubmitEditing }: {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  accessibilityLabel?: string;
  onSubmitEditing?: () => void;
}) {
  const colors = useThemeColors();
  return (
    <View style={[styles.search, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
      <Search size={19} color={colors.muted} />
      <TextInput
        accessibilityLabel={accessibilityLabel}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        style={{ flex: 1, color: colors.ink, fontFamily: 'NotoSans', fontSize: 15, paddingVertical: 8 }}
        returnKeyType="search"
        onSubmitEditing={onSubmitEditing}
        autoCorrect={false}
      />
    </View>
  );
}

export function ItemRow({ title, subtitle, leading, trailing, accessory, onPress, accessibilityLabel }: {
  title: string;
  subtitle?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  accessory?: ReactNode;
  onPress?: () => void;
  accessibilityLabel?: string;
}) {
  const colors = useThemeColors();
  const content = (
    <>
      {leading ? <View style={styles.rowLeading}>{leading}</View> : null}
      <View style={styles.rowText}>
        <AppText size={16} bold={Boolean(subtitle)}>{title}</AppText>
        {subtitle ? <AppText size={13} color={colors.muted}>{subtitle}</AppText> : null}
      </View>
      {trailing ?? null}
    </>
  );
  return <View style={[styles.row, { borderBottomColor: colors.divider }]}>
    {onPress ? <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel ?? title} onPress={onPress} style={({ pressed }) => [styles.rowMain, pressed && { backgroundColor: colors.tint }]}>{content}</Pressable> : <View style={styles.rowMain}>{content}</View>}
    {accessory}
  </View>;
}

export function BookmarkAction({ id }: { id: string }) {
  const colors = useThemeColors();
  const saved = useAppStore((state) => state.bookmarks.includes(id));
  const toggle = useAppStore((state) => state.toggleBookmark);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={saved ? 'सहेजना हटाएँ' : 'सहेजें'}
      accessibilityState={{ selected: saved }}
      onPress={() => {
        toggle(id);
        showActionToast(saved ? 'सहेजे हुए पाठ से हटाया' : 'पाठ सहेजा गया');
      }}
      style={styles.iconButton}
    >
      <Bookmark size={21} color={saved ? colors.primary : colors.ink} fill={saved ? colors.primary : 'transparent'} />
    </Pressable>
  );
}

export function Divider() {
  const colors = useThemeColors();
  return <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: colors.divider }} />;
}

const mainTabs = [
  { title: HI.navigation.home, route: '/(tabs)' as Href, icon: House },
  { title: HI.navigation.sabad, route: '/(tabs)/shabdvani' as Href, icon: BookOpen },
  { title: HI.navigation.jap, route: '/(tabs)/jap' as Href, icon: CircleDot },
  { title: HI.navigation.melas, route: '/(tabs)/melas' as Href, icon: CalendarDays },
  { title: HI.navigation.rules, route: '/(tabs)/niyam' as Href, icon: ListChecks },
];

export function BottomNav({ active }: { active?: string }) {
  const router = useRouter();
  const colors = useThemeColors();
  return (
    <View style={[styles.bottomNav, { backgroundColor: colors.surface, borderTopColor: colors.divider }]}>
      {mainTabs.map(({ title, route, icon: Icon }) => {
        const selected = active === title;
        return (
          <Pressable key={title} accessibilityRole="tab" accessibilityLabel={`${title} टैब`} accessibilityState={{ selected }} onPress={() => router.replace(route)} style={styles.bottomNavItem}>
            <Icon size={20} color={selected ? colors.primary : colors.muted} strokeWidth={selected ? 2.4 : 1.8} />
            <AppText size={11} bold={selected} color={selected ? colors.primary : colors.muted}>{title}</AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  fill: { flex: 1 },
  content: { width: '100%', maxWidth: '100%', boxSizing: 'border-box', alignSelf: 'stretch', paddingHorizontal: 16, paddingTop: 6, paddingBottom: 44, gap: 16 },
  header: { paddingBottom: 10, borderBottomWidth: StyleSheet.hairlineWidth, gap: 3 },
  insetHeader: { paddingTop: 5, paddingHorizontal: 16 },
  featureHeader: { marginHorizontal: -16, paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 0, borderBottomLeftRadius: 20, borderBottomRightRadius: 20, gap: 12 },
  headerRow: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 8 },
  brandLockup: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: 9 },
  brandImage: { width: 40, height: 40, borderRadius: 20 },
  featureBody: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  featureCopy: { flex: 1, minWidth: 0, alignItems: 'flex-start', gap: 5 },
  headerTitle: { flex: 1, minWidth: 0 },
  headerActions: { flexShrink: 0, maxWidth: '52%', flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerMeta: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  headerSubtitle: { minWidth: 0, flex: 1 },
  headerToolbar: { flexDirection: 'row', justifyContent: 'flex-start', paddingTop: 5 },
  sheetHeading: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, paddingHorizontal: 14, paddingBottom: 10 },
  iconButton: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  card: { borderWidth: 1, borderRadius: 18, padding: 16, gap: 10 },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginTop: 4 },
  inlineAction: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 },
  action: { minHeight: 48, borderWidth: 1, borderRadius: 13, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  chip: { minHeight: 44, paddingHorizontal: 14, borderWidth: 1, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  segmentedControl: { minHeight: 54, borderWidth: 1, borderRadius: 16, padding: 4, flexDirection: 'row', position: 'relative' },
  segmentIndicator: { position: 'absolute', top: 4, bottom: 4, borderRadius: 11 },
  segmentItem: { flex: 1, minWidth: 0, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  segmentItemContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, paddingHorizontal: 3, maxWidth: '100%' },
  segmentLabel: { textAlign: 'center' },
  search: { minHeight: 50, borderWidth: 1, borderRadius: 16, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 9 },
  row: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth },
  rowMain: { flex: 1, minWidth: 0, minHeight: 56, paddingVertical: 9, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 11 },
  rowLeading: { minWidth: 30, alignItems: 'center' },
  rowText: { flex: 1, minWidth: 0, gap: 2 },
  bottomNav: { minHeight: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', borderTopWidth: StyleSheet.hairlineWidth },
  bottomNavItem: { flex: 1, minWidth: 0, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
});
