import { useLocalSearchParams, useRouter } from 'expo-router';
import { ReaderLayout } from '../../src/components/reader';
import { rules } from '../../src/content/data';

export default function RuleDetailScreen() {
  const router = useRouter();
  const { number: rawNumber } = useLocalSearchParams<{ number: string }>();
  const number = Number(rawNumber);
  const rule = rules[number - 1];
  if (!rule || !Number.isInteger(number)) {
    return <ReaderLayout headerTitle="नियम नहीं मिला" contentTitle="यह नियम संख्या उपलब्ध नहीं है" eyebrow="उनतीस नियम" bookmarkId="invalid-rule" source="1 से 29 के बीच कोई नियम चुनें।" />;
  }
  return (
    <ReaderLayout
      headerTitle={`नियम ${number}`}
      contentTitle={rule.title}
      eyebrow={`उनतीस नियम · ${number} / 29`}
      bookmarkId={rule.id}
      contentLabel="नियम"
      source="समराथल धोरे पर बताए गए उनतीस नियमों में यह पारंपरिक धार्मिक विधान है। प्रमाणित टीका उपलब्ध होने पर जोड़ी जाएगी।"
      previous={number > 1 ? () => router.replace(`/niyam/${number - 1}`) : undefined}
      next={number < 29 ? () => router.replace(`/niyam/${number + 1}`) : undefined}
    />
  );
}
