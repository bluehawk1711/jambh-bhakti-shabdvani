import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, type Href } from 'expo-router';
import { ArrowLeft, BookOpen, Bookmark, CalendarDays, CircleDot, House, ListChecks, Search, type LucideIcon } from 'lucide-react-native';
import { useAppStore } from '../store';
import { scaledFont, useThemeColors } from '../theme';
import { HI } from '../i18n/hi';

type AppTextProps = {
  children: ReactNode;
  size?: number;
  color?: string;
  serif?: boolean;
  bold?: boolean;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
  accessibilityLabel?: string;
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
          lineHeight: scaledFont(Math.round(size * 1.55), fontSize),
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

export function Screen({ children, scroll = true, bottomInset = false, contentStyle, footer }: {
  children: ReactNode;
  scroll?: boolean;
  bottomInset?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  footer?: ReactNode;
}) {
  const colors = useThemeColors();
  return (
    <SafeAreaView edges={bottomInset || footer ? ['top', 'bottom'] : ['top']} style={[styles.screen, { backgroundColor: colors.background }]}>
      {scroll ? (
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[styles.content, contentStyle]}>
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.content, styles.fill, contentStyle]}>{children}</View>
      )}
      {footer}
    </SafeAreaView>
  );
}

export function AppHeader({ title, subtitle, right, back = true, onBack }: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  back?: boolean;
  onBack?: () => void;
}) {
  const router = useRouter();
  const colors = useThemeColors();
  return (
    <View style={[styles.header, { borderBottomColor: colors.divider }]}>
      {back ? (
        <Pressable accessibilityRole="button" accessibilityLabel="पीछे जाएँ" onPress={onBack ?? (() => (router.canGoBack() ? router.back() : router.replace('/(tabs)')))} style={styles.iconButton}>
          <ArrowLeft size={23} color={colors.ink} />
        </Pressable>
      ) : null}
      <View style={styles.headerTitle}>
        <AppText size={20} bold numberOfLines={1}>{title}</AppText>
        {subtitle ? <AppText size={13} color={colors.muted} numberOfLines={1}>{subtitle}</AppText> : null}
      </View>
      {right}
    </View>
  );
}

export function IconButton({ icon: Icon, label, onPress, selected = false }: {
  icon: LucideIcon;
  label: string;
  onPress: () => void;
  selected?: boolean;
}) {
  const colors = useThemeColors();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.iconButton, selected && { backgroundColor: colors.tint }]}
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
      <AppText size={20} bold>{title}</AppText>
      {action && onAction ? <Pressable onPress={onAction} accessibilityRole="button" style={styles.inlineAction}><AppText size={14} bold color={colors.primary}>{action}</AppText></Pressable> : null}
    </View>
  );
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
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: Boolean(selected) }}
      onPress={onPress}
      style={[styles.chip, { backgroundColor: selected ? colors.primary : colors.surface, borderColor: selected ? colors.primary : colors.divider }]}
    >
      <AppText size={13} bold={selected} color={selected ? colors.onPrimary : colors.ink}>{label}</AppText>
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

export function ItemRow({ title, subtitle, leading, trailing, onPress, accessibilityLabel }: {
  title: string;
  subtitle?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  onPress?: () => void;
  accessibilityLabel?: string;
}) {
  const colors = useThemeColors();
  const content = (
    <View style={[styles.row, { borderBottomColor: colors.divider }]}>
      {leading ? <View style={styles.rowLeading}>{leading}</View> : null}
      <View style={styles.rowText}>
        <AppText size={16} bold={Boolean(subtitle)}>{title}</AppText>
        {subtitle ? <AppText size={13} color={colors.muted}>{subtitle}</AppText> : null}
      </View>
      {trailing ?? null}
    </View>
  );
  return onPress ? <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel ?? title} onPress={onPress}>{content}</Pressable> : content;
}

export function BookmarkAction({ id }: { id: string }) {
  const colors = useThemeColors();
  const saved = useAppStore((state) => state.bookmarks.includes(id));
  const toggle = useAppStore((state) => state.toggleBookmark);
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={saved ? 'सहेजना हटाएँ' : 'सहेजें'} accessibilityState={{ selected: saved }} onPress={() => toggle(id)} style={styles.iconButton}>
      <Bookmark size={21} color={saved ? colors.primary : colors.ink} fill={saved ? colors.primary : 'transparent'} />
    </Pressable>
  );
}

export function Divider() {
  const colors = useThemeColors();
  return <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: colors.divider }} />;
}

const mainTabs = [
  { title: HI.navigation.home, route: '/(tabs)/index' as Href, icon: House },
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
  content: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 30, gap: 16 },
  header: { minHeight: 62, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, gap: 6, borderBottomWidth: StyleSheet.hairlineWidth },
  headerTitle: { flex: 1, paddingHorizontal: 6, justifyContent: 'center' },
  iconButton: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  card: { borderWidth: 1, borderRadius: 18, padding: 16, gap: 10 },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginTop: 4 },
  inlineAction: { minHeight: 40, justifyContent: 'center', paddingHorizontal: 4 },
  action: { minHeight: 48, borderWidth: 1, borderRadius: 13, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  chip: { minHeight: 40, paddingHorizontal: 14, borderWidth: 1, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  search: { minHeight: 50, borderWidth: 1, borderRadius: 16, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 9 },
  row: { minHeight: 56, paddingVertical: 9, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 11, borderBottomWidth: StyleSheet.hairlineWidth },
  rowLeading: { minWidth: 30, alignItems: 'center' },
  rowText: { flex: 1, gap: 2 },
  bottomNav: { height: 61, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', borderTopWidth: StyleSheet.hairlineWidth },
  bottomNavItem: { minWidth: 54, minHeight: 48, alignItems: 'center', justifyContent: 'center', gap: 0 },
});
