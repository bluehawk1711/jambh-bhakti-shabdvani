export type ContentItem = {
  id: string;
  title: string;
  type: 'sabad' | 'rule' | 'bhakti' | 'katha' | 'dham' | 'mela';
  subtitle?: string;
  available: boolean;
};

const knownSabadTitles = [
  'गुरु चीन्हों गुरु चीन्ह् पुरोहित',
  'मोरे छया न माया लोही न मासूं',
  'मोरे अंग न अलसी तेल न मलियो',
  'जद पवन न होता पाणी न होता',
  'अइयालो अपरंपर बाणी',
  'भवन भवन म्हें एका जोती',
  'हिन्दू होय कै हरि क्यूं न जंप्यो',
  'सुण रे काजी सुण रे मुल्ला',
  'दिल साबत हज काबो नेड़ै',
  'विसमिल्ला रहमान रहीम',
];

export const sabads = Array.from({ length: 120 }, (_, index) => {
  const number = index + 1;
  return {
    id: `sabad-${number}`,
    number,
    title: knownSabadTitles[index] ?? `सबद ${number}`,
    available: Boolean(knownSabadTitles[index]),
  };
});

export const rules = [
  'जन्म के बाद तीस दिन सूतक रखना',
  'मासिक धर्म में पाँच दिन अलग रहना',
  'सुबह जल्दी स्नान करना',
  'शील का पालन करना',
  'संतोष रखना',
  'तन, मन और घर की पवित्रता रखना',
  'सुबह-शाम संध्या करना',
  'सांझ को आरती और हरि गुण गाना',
  'हवन करना',
  'पानी, ईंधन और दूध छानकर लेना',
  'वाणी सोच-समझकर बोलना',
  'क्षमा और दया रखना',
  'चोरी नहीं करना',
  'निंदा नहीं करना',
  'झूठ नहीं बोलना',
  'व्यर्थ वाद-विवाद नहीं करना',
  'अमावस्या का व्रत रखना',
  'विष्णु का भजन करना',
  'जीवों पर दया करना',
  'हरा पेड़ नहीं काटना',
  'विकारों पर काबू रखना',
  'रसोई अपने हाथ से बनाना',
  'पशु कसाई को नहीं देना',
  'बैल को बधिया नहीं कराना',
  'अमल (अफीम) नहीं लेना',
  'तंबाकू नहीं लेना',
  'भांग नहीं लेना',
  'शराब और मांस से दूर रहना',
  'नीला वस्त्र नहीं पहनना',
].map((title, index) => ({ id: `rule-${index + 1}`, number: index + 1, title }));

export const bhaktiCategories = [
  { id: 'aarti', title: 'आरती', count: 10, subtitle: 'जाम्भेश्वर आरती संग्रह' },
  { id: 'sakhi', title: 'साखी', count: 4, subtitle: 'जाम्भाणी साखियाँ' },
  { id: 'bhajan', title: 'भजन', count: 3, subtitle: 'जाम्भाणी और व्यापक भक्ति' },
  { id: 'mantra', title: 'मंत्र', count: 5, subtitle: 'बिश्नोई मंत्र और जाप' },
];

export const aartiTitles = [
  'आरती हो जी समराथल देव',
  'कु कु केरा चरण पधारो गुरु जम्भदेव',
  'आरती कीजै गुरु जंभ जती की',
  'आरती कीजै गुरु जंभ तुम्हारी',
  'आरती कीजै श्री जंभ गुरु देवा',
  'आरती जय जम्भेश्वर की',
  'आरती श्री महाविष्णु देवा',
  'आरती कीजै नरसिंह कंवर की',
  'जय गुरुदेव दयानिधि',
  'ओ३म् शब्द सोऽहं ध्यावे',
];

const categoryBhaktiItems = bhaktiCategories.flatMap((category) => {
  const titles = category.id === 'aarti' ? aartiTitles : Array.from({ length: category.count }, (_, i) => `${category.title} ${i + 1}`);
  return titles.map((title, index) => ({
    id: `${category.id}-${index + 1}`,
    title,
    type: category.id,
    category: category.title,
    author: category.id === 'aarti' && index === 0 ? 'ब्रह्मानंद' : undefined,
    available: false,
  }));
});

export const generalBhajans = [
  'जाम्भाणी भजन संग्रह',
  'भक्ति पद संग्रह',
  'हरि नाम स्मरण',
  'निवण प्रणाम',
].map((title, index) => ({
  id: `general-${index + 1}`,
  title,
  type: 'bhajan',
  category: 'व्यापक भक्ति',
  author: undefined,
  available: false,
}));

export const bhaktiItems = [...categoryBhaktiItems, ...generalBhajans];

export const kathas = [
  { id: 'samrathal-1', part: 1, series: 'समराथल', title: 'समराथल धोरे का इतिहास' },
  { id: 'samrathal-3', part: 3, series: 'समराथल', title: 'जम्भेश्वर भगवान की शिशु अवस्था' },
  { id: 'samrathal-4', part: 4, series: 'समराथल', title: 'गौचारण अवस्था' },
  { id: 'samrathal-5', part: 5, series: 'समराथल', title: 'बिश्नोई पंथ की स्थापना' },
  { id: 'samrathal-6', part: 6, series: 'समराथल', title: 'राजा लूणकरण और महमद खां' },
  { id: 'samrathal-7', part: 7, series: 'समराथल', title: 'जाट वर्ग और समराथल' },
  { id: 'samrathal-8', part: 8, series: 'समराथल', title: 'ऊदे का समराथल आगमन' },
  { id: 'jaitsi-mukam-1', part: 1, series: 'जैतसी', title: 'जैतसी का मुकाम मंदिर में आगमन' },
];

export type DhamDetail = {
  location: string;
  tag: string;
  darshanTime: string;
  fair: string;
  history: string;
  facilities: string[];
};

export type Dham = { id: string; name: string; subtitle: string; place: string; symbol: string; detail?: DhamDetail };

export const dhams: Dham[] = [
  {
    id: 'mukam',
    name: 'मुक्तिधाम मुकाम',
    subtitle: 'समाधि स्थल',
    place: 'नोखा',
    symbol: 'मुकाम',
    detail: {
      location: 'नोखा, बीकानेर, राजस्थान',
      tag: 'सर्वोच्च तीर्थ',
      darshanTime: '०५:०० – २१:००',
      fair: 'फाल्गुन व आसोज',
      history: 'मुकाम मुक्ति धाम में श्री गुरु जम्भेश्वर भगवान की पावन समाधि स्थित है। प्रत्येक अमावस्या तथा फाल्गुन व आश्विन के मेलों में लाखों श्रद्धालु हवन, पाहल एवं दर्शन के लिए यहां पधारते हैं।',
      facilities: ['प्रातः हवन', 'निःशुल्क प्रसादी', 'धर्मशाला आवास', 'नोखा से १६ किमी'],
    },
  },
  { id: 'samrathal', name: 'समराथल धोरा', subtitle: 'पंथ स्थापना स्थल', place: 'राजस्थान', symbol: 'समराथल' },
  { id: 'pipasar', name: 'पीपासर', subtitle: 'अवतार स्थल', place: 'नागौर', symbol: 'पीपासर' },
  { id: 'jambholav', name: 'जाम्भोलाव', subtitle: 'पवित्र स्थल', place: 'फलौदी', symbol: 'जाम्भोलाव' },
  { id: 'khejarli', name: 'खेजड़ली', subtitle: 'शहीदी स्थल', place: 'जोधपुर', symbol: 'खेजड़ली' },
  { id: 'lalasar', name: 'लालासर साथरी', subtitle: 'निर्वाण स्थल', place: 'बीकानेर', symbol: 'लालासर' },
  { id: 'janglu', name: 'जांगलू', subtitle: 'पवित्र स्थल', place: 'नोखा', symbol: 'जांगलू' },
];

export const events = [
  { id: 'paush-amavasya', title: 'पौष अमावस्या व्रत', date: '2027-01-06', dateLabel: '6 जनवरी 2027', place: '', detail: 'आरंभ 6 जनवरी, रात 11:14 · समाप्ति 8 जनवरी, रात 1:55', kind: 'अमावस्या' },
  { id: 'magh-amavasya', title: 'माघ (मौनी) अमावस्या मेला', date: '2027-02-06', dateLabel: '6 फ़रवरी 2027', place: 'कई धोरे और साथरियाँ', detail: 'तिथि और स्थान आयोजक समिति से जाँचें।', kind: 'मेला' },
  { id: 'mukam-phalguna', title: 'मुकाम मेला (फाल्गुन)', date: '2027-03-08', dateLabel: '8 मार्च 2027', place: 'मुकाम, समराथल, पीपासर', detail: 'फाल्गुन अमावस्या · तारीख और तिथि आयोजकों से जाँचें।', kind: 'मेला' },
  { id: 'jambholav', title: 'जाम्भोलाव मेला', date: '2027-04-06', dateLabel: '6 अप्रैल 2027', place: 'जाम्भोलाव धाम, फलौदी', detail: 'तिथि और स्थान आयोजक समिति से जाँचें।', kind: 'मेला' },
  { id: 'vielhoji-divas', title: 'वील्होजी परमधाम गमन दिवस', date: '2027-04-17', dateLabel: '17 अप्रैल 2027', place: 'रामड़ावास, जोधपुर', detail: 'परमधाम गमन दिवस · आयोजन की जानकारी आयोजकों से जाँचें।', kind: 'दिवस' },
  { id: 'mukam-asoja', title: 'मुकाम मेला (आसोज)', date: '2027-10-01', dateLabel: '1 अक्टूबर 2027', place: 'मुकाम', detail: 'तिथि और स्थान आयोजक समिति से जाँचें।', kind: 'मेला' },
];

export const panchangSnapshot = {
  date: '2026-12-27',
  dateLabel: 'रविवार, 27 दिसंबर 2026',
  paksha: 'पौष कृष्ण पक्ष',
  tithi: 'चतुर्थी',
  nextTithi: 'पंचमी',
  tithiUntil: 'शाम 5:15',
  samvat: '2083',
  city: 'बीकानेर',
  sunrise: 'सुबह 7:27',
  sunset: 'शाम 5:49',
  nakshatra: 'आश्लेषा',
  nakshatraUntil: 'शाम 6:05',
  yoga: 'विष्कुम्भ',
  moonSign: 'कर्क',
  rahukaal: '4:31 से 5:49',
  abhijit: '12:17 से 12:58',
};

export const contentIndex: ContentItem[] = [
  ...sabads.filter((item) => item.available).map((item) => ({ id: item.id, title: item.title, type: 'sabad' as const, subtitle: `सबद ${item.number}`, available: false })),
  ...rules.map((item) => ({ id: item.id, title: item.title, type: 'rule' as const, subtitle: `नियम ${item.number}`, available: false })),
  ...bhaktiItems.map((item) => ({ id: item.id, title: item.title, type: 'bhakti' as const, subtitle: item.category, available: false })),
  ...kathas.map((item) => ({ id: `katha-${item.id}`, title: item.title, type: 'katha' as const, subtitle: `${item.series} · भाग ${item.part}`, available: false })),
  ...dhams.map((item) => ({ id: `dham-${item.id}`, title: item.name, type: 'dham' as const, subtitle: item.subtitle, available: false })),
  ...events.map((item) => ({ id: `mela-${item.id}`, title: item.title, type: 'mela' as const, subtitle: item.place, available: false })),
];
