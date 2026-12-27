import { useLocalSearchParams, useRouter } from 'expo-router';
import { ReaderLayout } from '../../src/components/reader';
import { sabads } from '../../src/content/data';

export default function SabadReaderScreen() {
  const router = useRouter();
  const { number: rawNumber } = useLocalSearchParams<{ number: string }>();
  const number = Number(rawNumber);
  const sabad = sabads[number - 1];
  if (!sabad || !Number.isInteger(number)) {
    return <ReaderLayout headerTitle="सबद नहीं मिला" contentTitle="यह सबद संख्या उपलब्ध नहीं है" eyebrow="शब्दवाणी" bookmarkId="invalid-sabad" source="1 से 120 के बीच कोई सबद चुनें।" />;
  }
  return (
    <ReaderLayout
      headerTitle={`सबद ${number}`}
      contentTitle={sabad.title}
      eyebrow={`सबद ${number} / 120${sabad.available ? '' : ' · शीर्षक उपलब्ध नहीं'}`}
      bookmarkId={sabad.id}
      source="गुरु जम्भेश्वर भगवान की शब्दवाणी · प्रमाणित मूल पाठ उपलब्ध होने पर जोड़ा जाएगा।"
      previous={number > 1 ? () => router.replace(`/shabdvani/${number - 1}`) : undefined}
      next={number < 120 ? () => router.replace(`/shabdvani/${number + 1}`) : undefined}
      previousLabel="‹ पिछला"
      nextLabel="अगला ›"
    />
  );
}
