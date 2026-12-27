import { useLocalSearchParams, useRouter } from 'expo-router';
import { ReaderLayout } from '../../../src/components/reader';
import { bhaktiItems } from '../../../src/content/data';

export default function BhaktiReaderScreen() {
  const router = useRouter();
  const { type, id } = useLocalSearchParams<{ type: string; id: string }>();
  const item = bhaktiItems.find((candidate) => candidate.id === id && candidate.type === type);
  const siblings = bhaktiItems.filter((candidate) => candidate.type === type);
  const index = item ? siblings.findIndex((candidate) => candidate.id === item.id) : -1;
  if (!item) return <ReaderLayout headerTitle="पाठ नहीं मिला" contentTitle="यह पाठ उपलब्ध नहीं है" eyebrow="भक्ति संग्रह" bookmarkId="invalid-bhakti" source="सूची से कोई पाठ चुनें।" />;
  return <ReaderLayout
    headerTitle={item.category}
    contentTitle={item.title}
    eyebrow={`${item.category} · ${index + 1} / ${siblings.length}`}
    bookmarkId={item.id}
    source={item.author ? `रचना: ${item.author} · पूरा पाठ प्रमाणित प्रति से जोड़ा जाएगा।` : `${item.category} · पूरा पाठ प्रमाणित प्रति से जोड़ा जाएगा।`}
    previous={index > 0 ? () => router.replace(`/bhakti/${type}/${siblings[index - 1].id}`) : undefined}
    next={index >= 0 && index < siblings.length - 1 ? () => router.replace(`/bhakti/${type}/${siblings[index + 1].id}`) : undefined}
  />;
}
