import { useRouter } from 'expo-router';
import { AppHeader, AppText, ActionButton, Screen } from '../src/components/ui';

export default function NotFoundScreen() {
  const router = useRouter();
  return (
    <Screen>
      <AppHeader title="पृष्ठ नहीं मिला" />
      <AppText size={16}>यह सामग्री उपलब्ध नहीं है।</AppText>
      <ActionButton title="होम पर जाएँ" onPress={() => router.replace('/(tabs)')} />
    </Screen>
  );
}
