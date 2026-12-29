// Educational positions in a lunar cycle, not dated ephemeris predictions.
// Phase order and descriptions: https://science.nasa.gov/moon/moon-phases/
export const moonPhases = [
  { phase: 0, title: 'अमावस्या', short: 'अमावस्या', side: 'चक्र का आरंभ', description: 'चंद्रमा का प्रकाशित भाग पृथ्वी की ओर नहीं होता, इसलिए हमें उसका उजला भाग दिखाई नहीं देता।' },
  { phase: 0.125, title: 'बढ़ती चंद्र कला', short: 'बढ़ती कला', side: 'शुक्ल पक्ष', description: 'अमावस्या के बाद चंद्रमा का पतला उजला भाग दिखाई देने लगता है। अगले चरणों में यह भाग बढ़ता है।' },
  { phase: 0.25, title: 'बढ़ता अर्ध चंद्र', short: 'अर्ध चंद्र', side: 'शुक्ल पक्ष', description: 'चंद्रमा के दिखाई देने वाले चक्र का आधा भाग प्रकाशित दिखता है। इसे प्रथम चतुर्थांश भी कहते हैं।' },
  { phase: 0.375, title: 'बढ़ता चंद्र', short: 'बढ़ता चंद्र', side: 'शुक्ल पक्ष', description: 'आधे से अधिक चंद्रमा प्रकाशित दिखाई देता है। उसका उजला भाग पूर्णिमा की ओर बढ़ता जाता है।' },
  { phase: 0.5, title: 'पूर्णिमा', short: 'पूर्णिमा', side: 'पूरा प्रकाशित चक्र', description: 'पृथ्वी की ओर दिखने वाला चंद्रमा का पूरा भाग प्रकाशित नज़र आता है।' },
  { phase: 0.625, title: 'घटता चंद्र', short: 'घटता चंद्र', side: 'कृष्ण पक्ष', description: 'पूर्णिमा के बाद प्रकाशित भाग कम होने लगता है। इस चरण में आधे से अधिक चंद्रमा उजला दिखता है।' },
  { phase: 0.75, title: 'घटता अर्ध चंद्र', short: 'अर्ध चंद्र', side: 'कृष्ण पक्ष', description: 'चंद्रमा का आधा भाग प्रकाशित दिखाई देता है। इसे अंतिम चतुर्थांश भी कहते हैं।' },
  { phase: 0.875, title: 'घटती चंद्र कला', short: 'घटती कला', side: 'कृष्ण पक्ष', description: 'अमावस्या से पहले केवल एक पतला उजला भाग दिखाई देता है। फिर चंद्र कलाओं का नया चक्र शुरू होता है।' },
] as const;

const tithis = ['प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पंचमी', 'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी', 'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी'];

export function moonPhaseForTithi(paksha: string, tithi: string): number | null {
  if (tithi.includes('अमावस्या')) return 0;
  if (tithi.includes('पूर्णिमा')) return 0.5;
  const index = tithis.findIndex((name) => tithi.includes(name));
  if (index < 0 || (!paksha.includes('शुक्ल') && !paksha.includes('कृष्ण'))) return null;
  // A tithi covers 12° of elongation; its midpoint provides a schematic glyph only.
  return (index + 0.5 + (paksha.includes('कृष्ण') ? 15 : 0)) / 30;
}

export function closestMoonPhase(phase: number) {
  return Math.min(moonPhases.length - 1, Math.round(Math.max(0, Math.min(0.999, phase)) * moonPhases.length));
}
