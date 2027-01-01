import type { AppLanguage } from '../store';
import { EN } from './en';

const DEVANAGARI_DIGITS = '०१२३४५६७८९';
const toLatinDigits = (text: string) => text.replace(/[०-९]/g, (digit) => String(DEVANAGARI_DIGITS.indexOf(digit)));

export function translate(text: string, language: AppLanguage = 'hi'): string {
  if (language !== 'en') return text;
  const input = toLatinDigits(text);
  const exact = EN[input];
  if (exact) return exact;

  const patterns: Array<[RegExp, string | ((text: string) => string)]> = [
    [/^राहुकाल · (.+)$/, 'Rahukaal · $1'],
    [/^फिर (.+)$/, 'Then $1'],
    [/^(.+) तक$/, 'Until $1'],
    [/^विक्रम संवत (.+) · (.+)$/, 'Vikram Samvat $1 · $2'],
    [/^सहेजे हुए \((\d+)\)$/, 'Saved ($1)'],
    [/^साखी (\d+)$/, 'Sakhi $1'],
    [/^सबद (\d+) \/ 120$/, 'Sabad $1 / 120'],
    [/^सबद (\d+) \/ 120 · शीर्षक उपलब्ध नहीं$/, 'Sabad $1 / 120 · Title unavailable'],
    [/^सबद (\d+)$/, 'Sabad $1'],
    [/^नियम (\d+)$/, 'Niyam $1'],
    [/^उनतीस नियम · (\d+) \/ 29$/, 'Twenty-nine Niyams · $1 / 29'],
    [/^शहर बदलें, (.+)$/, (text) => `Change city, ${translate(text.replace(/^शहर बदलें, /, ''), language)}`],
    [/^(\d+) में से (\d+)$/, '$2 of $1'],
    [/^(\d+) \/ (\d+) माला$/, '$1 / $2 malas'],
    [/^(\d+) \/ 108$/, '$1 / 108'],
    [/^(\d+) \/ 108 · पूरी माला: (\d+)$/, '$1 / 108 · Completed malas: $2'],
    [/^(\d+) विकल्प चालू$/, '$1 options on'],
    [/^(\d+) नतीजे$/, '$1 results'],
    [/^(\d+) विभाग मिले$/, '$1 sections found'],
    [/^(\d+) धाम मिले$/, '$1 Dhams found'],
    [/^(\d+) पर्व मिले$/, '$1 festivals found'],
    [/^(\d+) नियम मिले$/, '$1 Niyams found'],
    [/^(\d+) सबद मिले$/, '$1 Sabads found'],
    [/^(\d+) साखियाँ मिलीं$/, '$1 Sakhis found'],
    [/^सभी (\d+)$/, 'All $1'],
    [/^कुल (\d+)$/, 'Total $1'],
    [/^(\d+) सबद$/, '$1 Sabads'],
    [/^(\d+) नियम$/, '$1 Niyams'],
    [/^(\d+) माला$/, '$1 malas'],
    [/^निवण प्रणाम · (.+)$/, 'Nivan Pranam · $1'],
    [/^(.+) का विवरण खोलें$/, 'Open details for $1'],
    [/^(.+) का विवरण देखें$/, 'View details for $1'],
    [/^(.+) खोलें$/, (text) => `Open ${translate(text.replace(/ खोलें$/, ''), language)}`],
    [/^(.+) पढ़ें$/, (text) => `Read ${translate(text.replace(/ पढ़ें$/, ''), language)}`],
    [/^(.+) देखें$/, (text) => `View ${translate(text.replace(/ देखें$/, ''), language)}`],
    [/^(.+) सहेजें$/, (text) => `Save ${translate(text.replace(/ सहेजें$/, ''), language)}`],
    [/^(.+) हटाएँ$/, (text) => `Remove ${translate(text.replace(/ हटाएँ$/, ''), language)}`],
    [/^(.+) श्रृंखला · भाग (.+)$/, '$1 series · Part $2'],
    [/^(\d+) से (\d+)$/, '$1 to $2'],
    [/^(.+) · भाग (.+)$/, '$1 · Part $2'],
    [/^पंचांग · संवत (.+)$/, 'Panchang · Samvat $1'],
    [/^(\d+) · विक्रम संवत$/, '$1 · Vikram Samvat'],
    [/^(.+) · जल्द आ रहा है$/, '$1 · Coming soon'],
    [/^(.+) · जल्द$/, '$1 · Soon'],
    [/^(.*) खोजें…$/, 'Search $1…'],
  ];

  for (const [pattern, replacement] of patterns) {
    const match = input.match(pattern);
    if (!match) continue;
    if (typeof replacement === 'function') return replacement(input);
    return replacement.replace(/\$(\d)/g, (_, index: string) => match[Number(index)] ?? '');
  }

  // Translate date/weekday/month names embedded in longer content.
  return input
    .replace(/जनवरी/g, 'January').replace(/फ़रवरी/g, 'February').replace(/मार्च/g, 'March')
    .replace(/अप्रैल/g, 'April').replace(/मई/g, 'May').replace(/जून/g, 'June')
    .replace(/जुलाई/g, 'July').replace(/अगस्त/g, 'August').replace(/सितंबर/g, 'September')
    .replace(/अक्टूबर/g, 'October').replace(/नवंबर/g, 'November').replace(/दिसंबर/g, 'December')
    .replace(/रविवार/g, 'Sunday').replace(/सोमवार/g, 'Monday').replace(/मंगलवार/g, 'Tuesday')
    .replace(/बुधवार/g, 'Wednesday').replace(/गुरुवार/g, 'Thursday').replace(/शुक्रवार/g, 'Friday').replace(/शनिवार/g, 'Saturday')
    .replace(/बीकानेर/g, 'Bikaner').replace(/जोधपुर/g, 'Jodhpur').replace(/नागौर/g, 'Nagaur').replace(/फलौदी/g, 'Phalodi').replace(/नई दिल्ली/g, 'New Delhi');
}

export function formatNumber(value: number, language: AppLanguage = 'hi'): string {
  return new Intl.NumberFormat(language === 'en' ? 'en-IN' : 'hi-IN-u-nu-deva').format(value);
}
