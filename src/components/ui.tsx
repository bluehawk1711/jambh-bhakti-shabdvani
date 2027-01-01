import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, useSegments, type Href } from 'expo-router';
import { ArrowLeft, ArrowRight, BookOpen, Bookmark, CalendarDays, CircleDot, House, ListChecks, Search, X, type LucideIcon } from 'lucide-react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { ReduceMotion, interpolateColor, runOnJS, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { useAppStore, type AppLanguage } from '../store';
import { translate } from '../i18n';
import { scaledFont, useThemeColors } from '../theme';
import { HI } from '../i18n/hi';
import { showActionToast } from '../feedback';

const rootTabNames = ['index', 'shabdvani', 'jap', 'melas', 'niyam'] as const;
const rootTabRoutes = ['/(tabs)', '/(tabs)/shabdvani', '/(tabs)/jap', '/(tabs)/melas', '/(tabs)/niyam'] as const;

type ReaderTextSize = 'small' | 'medium' | 'large';
const ReaderTextSizeContext = createContext<ReaderTextSize | null>(null);

export function ReaderTextSizeProvider({ size, children }: { size: ReaderTextSize; children: ReactNode }) {
  return <ReaderTextSizeContext.Provider value={size}>{children}</ReaderTextSizeContext.Provider>;
}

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

function translateChildren(children: ReactNode, language: AppLanguage): ReactNode {
  if (typeof children === 'string') return translate(children, language);
  if (typeof children === 'number') return children;
  if (Array.isArray(children)) {
    if (children.every((child) => typeof child === 'string' || typeof child === 'number')) {
      return translate(children.map(String).join(''), language);
    }
    return children.map((child) => translateChildren(child, language));
  }
  return children;
}

export function AppText({ children, size = 16, color, serif = false, bold = false, style, accessibilityLabel, ...rest }: AppTextProps) {
  const colors = useThemeColors();
  const language = useAppStore((state) => state.language);
  const readerTextSize = useContext(ReaderTextSizeContext);
  return (
    <Text
      {...rest}
      accessibilityLabel={accessibilityLabel ? translate(accessibilityLabel, language) : undefined}
      style={[
        {
          color: color ?? colors.ink,
          fontFamily: serif ? (bold ? 'NotoSerifBold' : 'NotoSerif') : (bold ? 'NotoSansBold' : 'NotoSans'),
          fontSize: readerTextSize ? scaledFont(size, readerTextSize) : size,
          // React Native scales both fontSize and lineHeight for system text size.
          lineHeight: readerTextSize ? scaledFont(Math.round(size * 1.7), readerTextSize) : Math.round(size * 1.7),
          flexShrink: 1,
          minWidth: 0,
          includeFontPadding: true,
        },
        style,
      ]}
    >
      {translateChildren(children, language)}
    </Text>
  );
}

export function Screen({ children, scroll = true, contentStyle, footer, masthead, mastheadTone = 'saffron' }: {
  children: ReactNode;
  scroll?: boolean;
  bottomInset?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  footer?: ReactNode;
  masthead?: ReactNode;
  mastheadTone?: 'saffron' | 'forest';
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

  const bodyStyle = [styles.content, contentStyle, canSwipeTabs && { paddingBottom: 84 + insets.bottom }];
  const pageSurface = { backgroundColor: colors.background };
  const body = masthead ? <>{masthead}<View style={bodyStyle}>{children}</View></> : children;

  return (
    <GestureDetector gesture={swipeTabs}>
      <SafeAreaView edges={canSwipeTabs || masthead ? ['top'] : ['top', 'bottom']} style={[styles.screen, { backgroundColor: masthead ? mastheadTone === 'forest' ? colors.forest : colors.heroBackground : colors.background }]}>
        {scroll ? (
          <ScrollView style={pageSurface} keyboardShouldPersistTaps="handled" contentContainerStyle={masthead ? undefined : bodyStyle}>
            {body}
          </ScrollView>
        ) : (
          <View style={masthead ? [styles.fill, pageSurface] : [bodyStyle, styles.fill]}>{body}</View>
        )}
        {footer}
        {masthead && !canSwipeTabs ? <View style={{ height: insets.bottom, backgroundColor: footer ? colors.surface : colors.background }} /> : null}
      </SafeAreaView>
    </GestureDetector>
  );
}

export function AppHeader({ title, subtitle, right, back = true, onBack, meta, actionsBelow = false, inset = false, feature, variant = 'compact', tone = 'saffron', brandSubtitle, position, toolbar }: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  back?: boolean;
  onBack?: () => void;
  meta?: ReactNode;
  actionsBelow?: boolean;
  inset?: boolean;
  feature?: ReactNode;
  variant?: 'compact' | 'masthead' | 'editorial';
  tone?: 'saffron' | 'forest';
  brandSubtitle?: string;
  position?: string;
  toolbar?: ReactNode;
}) {
  const router = useRouter();
  const colors = useThemeColors();
  const masthead = variant === 'masthead';
  const editorial = variant === 'editorial';
  const filled = masthead || editorial;
  const forest = tone === 'forest';
  const headerText = forest ? colors.forestText : colors.heroText;
  const headerMuted = forest ? colors.forestMuted : colors.heroMuted;
  const goBack = onBack ?? (() => (router.canGoBack() ? router.back() : router.replace('/(tabs)')));
  return (
    <View style={[
      styles.header,
      inset && styles.insetHeader,
      filled ? { backgroundColor: forest ? colors.forest : colors.heroBackground } : { borderColor: colors.divider },
      filled && styles.featureHeader,
    ]}>
      <View style={styles.headerRow}>
        {back ? <IconButton icon={ArrowLeft} label="पीछे जाएँ" onPress={goBack} quiet tone={filled ? forest ? 'forestAction' : 'masthead' : undefined} /> : null}
        {masthead ? (
          <View style={styles.brandLockup}>
            <Image source={require('../../assets/images/brand-diya.png')} style={styles.brandImage} accessible={false} />
            <View style={styles.headerTitle}>
              <AppText size={14} bold color={headerText}>जम्भ भक्ति</AppText>
              {brandSubtitle ? <AppText size={11} color={headerMuted}>{brandSubtitle}</AppText> : null}
            </View>
          </View>
        ) : editorial ? (
          <View style={styles.readerHeaderCenter}>
            {position ? <View style={[styles.readerPosition, { backgroundColor: forest ? colors.sage : colors.heroAccent }]}>
              <AppText size={12} bold color={forest ? colors.forestOnAccent : colors.heroOnAccent} style={styles.centerText}>{position}</AppText>
            </View> : null}
          </View>
        ) : <AppText accessibilityRole="header" size={back ? 23 : 27} serif bold style={styles.headerTitle}>{title}</AppText>}
        {right && !actionsBelow ? <View style={styles.headerActions}>{right}</View> : null}
      </View>
      {filled ? <View style={styles.featureBody}>
        <View style={styles.featureCopy}>
          <AppText accessibilityRole="header" size={23} serif bold color={headerText}>{title}</AppText>
          {subtitle ? <AppText size={12} color={headerMuted}>{subtitle}</AppText> : null}
          {meta}
        </View>
        {feature}
      </View> : subtitle || meta ? <View style={styles.headerMeta}>
        {subtitle ? <AppText size={13} color={colors.muted} style={styles.headerSubtitle}>{subtitle}</AppText> : null}
        {meta}
      </View> : null}
      {toolbar}
      {right && actionsBelow ? <View style={[styles.headerToolbar, { borderTopColor: filled ? (forest ? colors.forestMuted : colors.heroLine) : colors.divider }]}>{right}</View> : null}
    </View>
  );
}

export function IconButton({ icon: Icon, label, onPress, selected = false, quiet = false, round = false, tone = 'surface' }: {
  icon: LucideIcon;
  label: string;
  onPress: () => void;
  selected?: boolean;
  quiet?: boolean;
  round?: boolean;
  tone?: 'surface' | 'masthead' | 'mastheadAction' | 'mastheadSurface' | 'forestAction' | 'forestLight';
}) {
  const colors = useThemeColors();
  const onMasthead = tone !== 'surface';
  const foreground = tone === 'forestAction' || tone === 'forestLight' ? colors.forest : tone === 'mastheadSurface' ? colors.primary : tone === 'mastheadAction' ? colors.heroOnAccent : tone === 'masthead' ? colors.heroText : selected ? colors.primary : colors.ink;
  const background = tone === 'forestAction' ? colors.sage : tone === 'forestLight' ? colors.forestText : tone === 'mastheadSurface' ? colors.surface : tone === 'mastheadAction' ? colors.heroAccent : onMasthead ? colors.heroSurface : colors.surface;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={({ pressed }) => [styles.iconButton, (onMasthead || round) && styles.roundIcon, {
        borderWidth: quiet || onMasthead ? 0 : StyleSheet.hairlineWidth,
        borderColor: colors.divider,
        backgroundColor: onMasthead ? background : selected || pressed ? colors.tint : quiet ? 'transparent' : background,
        opacity: pressed ? 0.75 : 1,
      }]}
    >
      <Icon size={21} color={foreground} />
    </Pressable>
  );
}

export function Card({ children, style, tone = 'surface' }: { children: ReactNode; style?: StyleProp<ViewStyle>; tone?: 'surface' | 'tint' | 'forest' }) {
  const colors = useThemeColors();
  const backgroundColor = tone === 'tint' ? colors.tint : tone === 'forest' ? colors.forest : colors.surface;
  return <View style={[styles.card, { backgroundColor, borderColor: tone === 'forest' ? colors.forest : colors.divider }, style]}>{children}</View>;
}

export function InlineAction({ label, onPress, accessibilityLabel }: { label: string; onPress: () => void; accessibilityLabel?: string }) {
  const colors = useThemeColors();
  const language = useAppStore((state) => state.language);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={translate(accessibilityLabel ?? label, language)}
      onPress={onPress}
      style={({ pressed }) => [styles.inlineAction, { backgroundColor: colors.accentTint, borderColor: colors.divider, opacity: pressed ? 0.7 : 1 }]}
    >
      <AppText size={13} bold color={colors.primary}>{label}</AppText>
      <ArrowRight size={14} color={colors.primary} />
    </Pressable>
  );
}

export function SectionHeading({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={styles.sectionHeading}>
      <AppText size={20} bold style={{ flex: 1, minWidth: 0 }}>{title}</AppText>
      {action && onAction ? <InlineAction label={action} onPress={onAction} /> : null}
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

export type SegmentOption = { value: string; label: string; icon?: LucideIcon; disabled?: boolean; accessibilityLabel?: string };

export function AnimatedSegmentedControl({
  options,
  value,
  onChange,
  label,
  tone = 'surface',
}: {
  options: SegmentOption[];
  value: string;
  onChange: (value: string) => void;
  label: string;
  tone?: 'surface' | 'masthead' | 'forest';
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
      style={[styles.segmentedControl, tone !== 'surface' && styles.mastheadSegments, {
        backgroundColor: tone === 'masthead' ? colors.heroSurface : tone === 'forest' ? colors.sage : colors.tint,
        borderColor: tone === 'masthead' ? colors.heroSurface : tone === 'forest' ? colors.sage : colors.divider,
      }]}
    >
      {width > 0 ? (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.segmentIndicator,
            tone !== 'surface' && styles.mastheadIndicator,
            { width: Math.max(segmentWidth - 6, 0), backgroundColor: tone === 'masthead' ? colors.heroAccent : tone === 'forest' ? colors.sageTint : colors.surface },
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
            tone={tone}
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
  tone,
}: {
  option: SegmentOption;
  selected: boolean;
  Icon?: LucideIcon;
  onPress: () => void;
  tone: 'surface' | 'masthead' | 'forest';
}) {
  const colors = useThemeColors();
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const foreground = tone === 'forest'
    ? selected ? colors.ink : option.disabled ? colors.forest : colors.forestOnAccent
    : tone === 'masthead'
      ? selected ? colors.heroOnAccent : option.disabled ? colors.heroMuted : colors.heroText
      : selected ? colors.primary : colors.muted;
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={option.accessibilityLabel ?? option.label}
      accessibilityState={{ selected, disabled: option.disabled }}
      aria-selected={selected}
      disabled={option.disabled}
      onPress={onPress}
      onPressIn={() => { scale.value = withSpring(0.97, { damping: 22, stiffness: 280, reduceMotion: ReduceMotion.System }); }}
      onPressOut={() => { scale.value = withSpring(1, { damping: 22, stiffness: 280, reduceMotion: ReduceMotion.System }); }}
      style={styles.segmentItem}
    >
      <Animated.View style={[styles.segmentItemContent, animatedStyle]}>
        {Icon ? <Icon size={14} color={foreground} /> : null}
        <AppText size={13} bold={selected} color={foreground} style={styles.segmentLabel}>
          {option.label}
        </AppText>
      </Animated.View>
    </Pressable>
  );
}

export function SearchField({ value, onChangeText, placeholder, accessibilityLabel = 'खोजें', onSubmitEditing, actionButton = false, autoFocus = false }: {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  accessibilityLabel?: string;
  onSubmitEditing?: () => void;
  actionButton?: boolean;
  autoFocus?: boolean;
}) {
  const colors = useThemeColors();
  const language = useAppStore((state) => state.language);
  return (
    <View style={[styles.search, actionButton && styles.searchPill, { backgroundColor: colors.surface, borderColor: colors.divider }]}>
      {!actionButton ? <Search size={19} color={colors.muted} /> : null}
      <TextInput
        accessibilityLabel={translate(accessibilityLabel, language)}
        value={value}
        onChangeText={onChangeText}
        placeholder={translate(placeholder, language)}
        placeholderTextColor={colors.muted}
        style={{ flex: 1, minWidth: 0, color: colors.ink, fontFamily: 'NotoSans', fontSize: 15, paddingVertical: 8 }}
        returnKeyType="search"
        onSubmitEditing={onSubmitEditing}
        autoFocus={autoFocus}
        autoCorrect={false}
      />
      {actionButton ? <Pressable
        accessibilityRole="button"
        accessibilityLabel={translate('सबद खोजें', language)}
        onPress={onSubmitEditing}
        style={({ pressed }) => [styles.searchAction, { backgroundColor: colors.primary, opacity: pressed ? 0.75 : 1 }]}
      ><Search size={19} color={colors.onPrimary} /></Pressable> : null}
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

export function BookmarkAction({ id, title, tone = 'surface' }: { id: string; title?: string; tone?: 'surface' | 'masthead' | 'forest' }) {
  const colors = useThemeColors();
  const saved = useAppStore((state) => state.bookmarks.includes(id));
  const toggle = useAppStore((state) => state.toggleBookmark);
  const filled = tone !== 'surface';
  const color = tone === 'forest' || (tone === 'masthead' && saved) ? colors.forest : tone === 'masthead' ? colors.heroOnAccent : saved ? colors.primary : colors.ink;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title ? `${title} ${saved ? 'सहेजे हुए से हटाएँ' : 'सहेजें'}` : saved ? 'सहेजना हटाएँ' : 'सहेजें'}
      accessibilityState={{ selected: saved }}
      onPress={() => {
        toggle(id);
        showActionToast(saved ? 'सहेजे हुए पाठ से हटाया' : 'पाठ सहेजा गया');
      }}
      style={({ pressed }) => [
        styles.iconButton,
        filled && [styles.roundIcon, { backgroundColor: tone === 'forest' || saved ? colors.sage : colors.heroAccent }],
        pressed && { opacity: 0.66 },
      ]}
    >
      <Bookmark size={21} color={color} fill={saved ? color : 'transparent'} />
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
  const language = useAppStore((state) => state.language);
  return (
    <View style={[styles.bottomNav, { backgroundColor: colors.surface, borderTopColor: colors.divider }]}>
      {mainTabs.map(({ title, route, icon: Icon }) => {
        const selected = active === title;
        const translatedTitle = translate(title, language);
        return (
          <Pressable key={title} accessibilityRole="tab" accessibilityLabel={language === 'en' ? `${translatedTitle} tab` : `${title} टैब`} accessibilityState={{ selected }} onPress={() => router.replace(route)} style={styles.bottomNavItem}>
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
  featureHeader: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 18, borderBottomWidth: 0, borderBottomLeftRadius: 24, borderBottomRightRadius: 24, gap: 12 },
  readerHeaderCenter: { flex: 1, minWidth: 0, alignItems: 'center' },
  readerPosition: { borderRadius: 16, paddingHorizontal: 12, paddingVertical: 2 },
  centerText: { textAlign: 'center' },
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
  roundIcon: { borderRadius: 22 },
  card: { borderWidth: 1, borderRadius: 18, padding: 16, gap: 10 },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginTop: 4 },
  inlineAction: { minHeight: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, borderWidth: 1, borderRadius: 22, paddingHorizontal: 11, flexShrink: 0 },
  action: { minHeight: 48, borderWidth: 1, borderRadius: 13, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  chip: { minHeight: 44, paddingHorizontal: 14, borderWidth: 1, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  segmentedControl: { minHeight: 54, borderWidth: 1, borderRadius: 16, padding: 4, flexDirection: 'row', position: 'relative' },
  mastheadSegments: { borderRadius: 26 },
  mastheadIndicator: { borderRadius: 22 },
  segmentIndicator: { position: 'absolute', top: 4, bottom: 4, borderRadius: 11 },
  segmentItem: { flex: 1, minWidth: 0, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  segmentItemContent: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, paddingHorizontal: 3, maxWidth: '100%' },
  segmentLabel: { textAlign: 'center' },
  search: { minHeight: 50, borderWidth: 1, borderRadius: 16, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 9 },
  searchPill: { borderRadius: 28, paddingRight: 3, paddingVertical: 2 },
  searchAction: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth },
  rowMain: { flex: 1, minWidth: 0, minHeight: 56, paddingVertical: 9, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 11 },
  rowLeading: { minWidth: 30, alignItems: 'center' },
  rowText: { flex: 1, minWidth: 0, gap: 2 },
  bottomNav: { minHeight: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', borderTopWidth: StyleSheet.hairlineWidth },
  bottomNavItem: { flex: 1, minWidth: 0, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
});
