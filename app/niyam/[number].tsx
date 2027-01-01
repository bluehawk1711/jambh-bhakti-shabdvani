import { useLocalSearchParams, useRouter } from 'expo-router';
import { ReaderLayout, ReaderUnavailable } from '../../src/components/reader';
import { rules } from '../../src/content/data';
import { createNiyamShareUrl } from '../../src/links/deep-links';

export default function RuleDetailScreen() {
  const router = useRouter();
  const { number: rawNumber } = useLocalSearchParams<{ number: string }>();
  const number = Number(rawNumber);
  const rule = rules[number - 1];
  if (!rule || !Number.isInteger(number)) {
    return <ReaderUnavailable title="नियम नहीं मिला" message="१ से २९ तक कोई नियम चुनें।" action="सभी नियम देखें" onPress={() => router.replace('/(tabs)/niyam')} />;
  }
  return (
    <ReaderLayout
      headerTitle={`नियम ${number}`}
      contentTitle={rule.title}
      eyebrow={`उनतीस नियम · ${number} / 29`}
      bookmarkId={rule.id}
      contentLabel="नियम"
      shareUrl={createNiyamShareUrl(number)}
      source="समराथल धोरे पर बताए गए उनतीस नियमों में यह पारंपरिक धार्मिक विधान है। प्रमाणित टीका उपलब्ध होने पर जोड़ी जाएगी।"
      previous={number > 1 ? () => router.replace(`/niyam/${number - 1}`) : undefined}
      next={number < 29 ? () => router.replace(`/niyam/${number + 1}`) : undefined}
    />
  );
}
