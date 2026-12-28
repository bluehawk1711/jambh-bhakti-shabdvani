import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Bell, Landmark } from 'lucide-react-native';
import { AppHeader, AppText, Card, Screen } from '../../src/components/ui';
import { DhamIllustration } from '../../src/components/dham-illustration';
import { events } from '../../src/content/data';
import { useAppStore } from '../../src/store';
import { useThemeColors } from '../../src/theme';
import { useToast } from 'panelui-native/components/toast';

export default function MelaDetailScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const { toast } = useToast();
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = events.find((item) => item.id === id);
  const reminder = useAppStore((state) => state.reminders[`event-${id}`] ?? false);
  const setReminder = useAppStore((state) => state.setReminder);
  if (!event) return <Screen><AppHeader title="मेला नहीं मिला" /><Card><AppText>मेला सूची से कोई आयोजन चुनें।</AppText></Card></Screen>;
  const toggleReminder = () => {
    const next = !reminder;
    setReminder(`event-${id}`, next);
    toast.show({ variant: 'success', label: next ? 'याद रखने की पसंद सहेजी गई' : 'याद रखने की पसंद हटाई गई', description: 'डेमो में वास्तविक सूचना शेड्यूल नहीं होती।' });
  };
  return (
    <Screen contentStyle={{ gap: 14 }}>
      <AppHeader title="मेला विवरण" />
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <DhamIllustration id={event.id.includes('mukam') ? 'mukam' : event.id.includes('jambholav') ? 'jambholav' : 'samrathal'} height={205} />
        <View style={{ padding: 15, gap: 6 }}>
          <AppText size={22} serif bold>{event.title}</AppText>
          <AppText size={13} color={colors.muted}>{event.kind} · नमूना आयोजन</AppText>
          <AppText size={14} color={colors.muted}>तिथि और स्थल की जानकारी नमूना है। यात्रा से पहले आयोजक समिति से पुष्टि करें।</AppText>
        </View>
      </Card>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <View style={{ padding: 14, gap: 4 }}><AppText size={12} color={colors.muted}>तारीख</AppText><AppText size={16} bold>{event.dateLabel}</AppText></View>
        <View style={{ height: 1, backgroundColor: colors.divider }} />
        <View style={{ padding: 14, gap: 4 }}><AppText size={12} color={colors.muted}>तिथि और स्थान</AppText><AppText size={15}>{event.detail}</AppText><AppText size={13} color={colors.muted}>{event.place}</AppText></View>
      </Card>
      <Pressable onPress={toggleReminder}><Card tone={reminder ? 'tint' : 'forest'} style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}><Bell size={18} color={reminder ? colors.primary : colors.onPrimary} /><AppText size={15} bold color={reminder ? colors.primary : colors.onPrimary}>{reminder ? 'याद रखने की पसंद सहेजी' : 'मुझे याद दिलाएँ'}</AppText></Card></Pressable>
      <Pressable onPress={() => router.push('/dham/mukam')}><Card><Landmark size={18} color={colors.primary} /><AppText size={15} bold>धाम की पूरी जानकारी</AppText></Card></Pressable>
      <AppText size={11} color={colors.muted}>पंचांग और आयोजन तिथि में अंतर हो सकता है। स्थानीय आयोजकों से पक्का करें।</AppText>
    </Screen>
  );
}
