import { useLocalSearchParams, useRouter } from 'expo-router';
import { ReaderLayout } from '../../src/components/reader';
import { kathas } from '../../src/content/data';

export default function KathaDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = kathas.find((candidate) => candidate.id === id);
  const siblings = item ? kathas.filter((candidate) => candidate.series === item.series) : [];
  const index = item ? siblings.findIndex((candidate) => candidate.id === item.id) : -1;
  if (!item) return <ReaderLayout headerTitle="कथा नहीं मिली" contentTitle="यह कथा उपलब्ध नहीं है" eyebrow="कथा पाठक" bookmarkId="invalid-katha" source="कथा सूची से कोई भाग चुनें।" />;
  return <ReaderLayout
    headerTitle="कथा पाठक"
    contentTitle={item.title}
    eyebrow={`${item.series} श्रृंखला · भाग ${item.part}`}
    bookmarkId={`katha-${item.id}`}
    source="पूरा कथा-पाठ प्रमाणित प्रति उपलब्ध होने पर जोड़ा जाएगा।"
    previous={index > 0 ? () => router.replace(`/katha/${siblings[index - 1].id}`) : undefined}
    next={index >= 0 && index < siblings.length - 1 ? () => router.replace(`/katha/${siblings[index + 1].id}`) : undefined}
    previousLabel="‹ पिछला भाग"
    nextLabel="अगला भाग ›"
  />;
}
