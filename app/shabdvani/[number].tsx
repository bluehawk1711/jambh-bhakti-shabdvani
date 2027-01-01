import { useLocalSearchParams, useRouter } from 'expo-router';
import { ReaderLayout, ReaderUnavailable } from '../../src/components/reader';
import { sabads } from '../../src/content/data';
import { createSabadShareUrl } from '../../src/links/deep-links';

export default function SabadReaderScreen() {
  const router = useRouter();
  const { number: rawNumber } = useLocalSearchParams<{ number: string }>();
  const number = Number(rawNumber);
  const sabad = sabads[number - 1];
  if (!sabad || !Number.isInteger(number)) {
    return <ReaderUnavailable title="सबद नहीं मिला" message="१ से १२० तक कोई सबद चुनें।" action="शब्दवाणी खोलें" onPress={() => router.replace('/(tabs)/shabdvani')} />;
  }
  return (
    <ReaderLayout
      headerTitle={`सबद ${number}`}
      presentation="sabad"
      contentTitle={sabad.title}
      subtitle={sabad.available ? 'गुरु जम्भेश्वर भगवान की शब्दवाणी' : 'इस सबद का शीर्षक उपलब्ध नहीं है'}
      eyebrow={`सबद ${number} / 120${sabad.available ? '' : ' · शीर्षक उपलब्ध नहीं'}`}
      bookmarkId={sabad.id}
      source="स्रोत · गुरु जम्भेश्वर भगवान की शब्दवाणी"
      shareUrl={createSabadShareUrl(number)}
      excerpt={number === 1 ? `${sabad.title}…` : undefined}
      explanation={number === 1 ? 'सच्चे गुरु को पहचानो और उसी के बताए धर्म की बात करो। गुरु का गहना उसका सहज स्वभाव, शील और ज्ञान है। जैसे कच्चे घड़े में पानी नहीं ठहरता, वैसे ही सच्चे उपदेश के बिना मन नहीं ठहरता।' : undefined}
      context={number === 1 ? 'यह पहला सबद जाम्भोजी ने बाल्यकाल में पुरोहित खेमनराय से कहा, ऐसा टीका में बताया गया है।' : undefined}
      glossary={number === 1 ? [
        { term: 'चीन्हों', meaning: 'पहचानो' },
        { term: 'बखाणी', meaning: 'बखान करना, बताना' },
        { term: 'हुतासण', meaning: 'अग्नि' },
      ] : []}
      positionLabel={`${number} / 120`}
      previous={number > 1 ? () => router.replace(`/shabdvani/${number - 1}`) : undefined}
      next={number < 120 ? () => router.replace(`/shabdvani/${number + 1}`) : undefined}
      previousLabel="‹ पिछला"
      nextLabel="अगला सबद"
    />
  );
}
