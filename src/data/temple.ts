import type { BilingualText } from '../context/LanguageContext';

export interface TimelineEntry {
  year: string;
  title: BilingualText;
  description: BilingualText;
}

export interface ArchitectureFeature {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  image: string;
}

export const TEMPLE_HERO = {
  teluguTitle: 'శ్రీ వీర వేంకట సత్యనారాయణ స్వామి వారి దేవస్థానం',
  englishTitle: 'Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam',
  location: {
    en: 'Annavaram, Ratnagiri, Andhra Pradesh',
    te: 'అన్నవరం, రత్నగిరి, ఆంధ్రప్రదేశ్',
  },
  sourceUrl: 'https://www.annavaramdevasthanam.nic.in/',
};

export const TEMPLE_INTRO = {
  eyebrow: {
    en: 'DIVYA KSHETRAM OF RATNAGIRI',
    te: 'రత్నగిరి దివ్య క్షేత్రం',
  },
  heading: {
    en: 'Where Truth, Dharma, and Sacred River Converge',
    te: 'సత్యం, ధర్మం మరియు పవిత్ర పంపానది సంగమించే పుణ్యక్షేత్రం',
  },
  paragraphs: [
    {
      en: 'Described in the Revakhanda of Skandapuranam and celebrated as one of Andhra Pradesh’s foremost sacred shrines, Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam crowns Ratnagiri Hill—named after Ratnakara, son of Mount Meru. Embraced by the sacred Pampa River at its foothills, the temple is a timeless sanctuary of truth (Satya), devotion, and unbroken Vedic ritual.',
      te: 'స్కందపురాణంలోని రేవాఖండంలో కీర్తించబడిన ఈ క్షేత్రం, మేరు పర్వత పుత్రుడైన రత్నాకరుని పేరుమీదుగా వెలసిన రత్నగిరి కొండపై కొలువై ఉంది. కొండ పాదాల వద్ద ప్రవహించే పవిత్ర పంపానది ఈ క్షేత్రానికి మరింత శోభను చేకూరుస్తుంది.',
    },
    {
      en: 'Inside the sanctum sanctorum, Lord Satyanarayana Swamy manifests in the rare Trimurtyatmaka form—embodying Brahma, Vishnu, and Shiva—flanked by Goddess Anantha Lakshmi Satyavati Ammavaru and Lord Shiva. Each day, thousands of families gather atop Ratnagiri to perform the sacred Satyanarayana Swamy Vratham, seeking harmony, righteousness, and grace.',
      te: 'గర్భాలయంలో శ్రీ సత్యనారాయణ స్వామి వారు బ్రహ్మ, విష్ణు, మహేశ్వరుల త్రిమూర్త్యాత్మక స్వరూపంగా అనంతలక్ష్మీ సత్యవతి అమ్మవారు మరియు పరమశివునితో కొలువై ఉన్నారు. ప్రతిరోజూ వేలాది మంది భక్తులు సత్యనారాయణ స్వామి వ్రతాన్ని ఆచరించి స్వామి వారి కృపకు పాత్రులవుతారు.',
    },
    {
      en: 'Architecturally, the temple is celebrated for its monumental two-tier chariot (Ratha) design supported by four carved stone wheels representing the seven Lokas. Beneath the upper Garbhalaya lies the Yantralayam enshrining the Srimathripathvibhutiti Vykunta Maha Narayana Yantra, while the courtyard preserves a calibrated 1943 astronomical sundial and kitchens preparing the beloved Godhuma Ravva Prasadam.',
      te: 'నాలుగు రాతి చక్రాలతో ఏడు లోకాలను సూచించే రెండు అంతస్తుల రథాకృతి నిర్మాణం ఈ ఆలయ ప్రత్యేకత. క్రింది అంతస్తులో శ్రీమత్త్రిపాద్విభూతి వైకుంఠ మహా నారాయణ యంత్రం, ప్రాంగణంలో 1943 నాటి నీడ గడియారం మరియు భక్తులకు ఎంతో ప్రీతికరమైన గోధుమ రవ్వ ప్రసాదం ఈ క్షేత్ర వైభవాన్ని చాటుతాయి.',
    },
  ],
};

export interface VerifiedStat {
  value: number;
  suffix: string;
  label: BilingualText;
}

export const VERIFIED_TEMPLE_STATS: VerifiedStat[] = [
  {
    value: 1891,
    suffix: '',
    label: { en: 'Year of Consecration', te: 'ఆలయ ప్రతిష్ఠా సంవత్సరం' },
  },
  {
    value: 300,
    suffix: ' ft',
    label: { en: 'Ratnagiri Hill Elevation', te: 'రత్నగిరి కొండ ఎత్తు' },
  },
  {
    value: 18,
    suffix: ' hrs',
    label: { en: 'Daily Temple Hours (3:30 AM–9:00 PM)', te: 'రోజువారీ ఆలయ వేళలు' },
  },
  {
    value: 1943,
    suffix: '',
    label: { en: 'Sundial Year - not published by the Devasthanam', te: 'నీడ గడియారం సంవత్సరం - దేవస్థానం ప్రచురించలేదు' },
  },
];

export const RATNAGIRI_STORY = {
  heading: {
    en: 'The Sacred Legacy of Ratnagiri & Pampa',
    te: 'రత్నగిరి మరియు పంపానది పవిత్ర చరిత్ర',
  },
  lead: {
    en: 'From a divine dream in 1891 to an enduring beacon of Sanatana Dharma overlooking the Pampa River.',
    te: '1891 నాటి దివ్య స్వప్నం నుండి పంపానది తీరాన వెలుగులీనుతున్న సనాతన ధర్మ దీపిక వరకు.',
  },
  pampaNote: {
    en: 'The sacred Pampa River winds along the foot of Ratnagiri Hill, lending serene waters for ritual snanam and hosting the illuminated Hamsa Vahanam during the annual Kartika Teppotsavam.',
    te: 'రత్నగిరి కొండ పాదాల చెంత ప్రవహించే పవిత్ర పంపానది భక్తుల పుణ్యస్నానాలకు మరియు కార్తీక మాసంలో జరిగే హంసవాహన తెప్పోత్సవానికి వేదికగా నిలుస్తుంది.',
  },
  timeline: [
    {
      year: '1891',
      title: {
        en: 'Divine Discovery on Sravana Suddha Vidiya',
        te: 'శ్రావణ శుద్ధ విదియ నాడు దివ్య విగ్రహ ఆవిర్భావం',
      },
      description: {
        en: 'According to the Sthala Purana, Lord Satyanarayana Swamy appeared in a dream to a pious Brahmin, Sri Eranki Prakasam, revealing His hidden idol atop Ratnagiri Hill. With the patronage of Zamindar Raja Inuganti Venkata Ramarayanam of Gorsa and Kirlampudi estates, the idol was traced and formally consecrated in 1891.',
        te: 'స్థల పురాణం ప్రకారం, శ్రావణ శుద్ధ విదియ నాడు భక్తుడైన శ్రీ ఈరంకి ప్రకాశం గారికి స్వామివారు కలలో కనిపించి రత్నగిరి కొండపై తన విగ్రహం ఉన్నట్లు తెలిపారు. గోర్సా, కిర్లంపూడి జమీందార్ రాజా ఇనుగంటి వేంకట రామరాయణం గారి సహకారంతో 1891లో ఆలయ ప్రతిష్ఠ జరిగింది.',
      },
    },
    {
      year: 'Chariot Design',
      title: {
        en: 'The Cosmic Ratha & Seven Lokas',
        te: 'దివ్య రథాకృతి ఆలయ నిర్మాణం',
      },
      description: {
        en: 'The main shrine is uniquely sculpted as a monumental four-wheeled chariot (Ratha), symbolizing eternal movement through time and representing the seven Lokas (cosmos), with the Garbhalaya anchored at the center.',
        te: 'ప్రధాన ఆలయం నాలుగు రాతి చక్రాలతో కూడిన దివ్య రథం ఆకారంలో నిర్మించబడింది. ఇది కాలగమనాన్ని మరియు ఏడు లోకాలను సూచిస్తూ, మధ్యలో గర్భాలయాన్ని కలిగి ఉంటుంది.',
      },
    },
    {
      year: '1943',
      title: {
        en: 'Phalabha Yantram (Astronomical Sundial)',
        te: 'ఫలభా యంత్రం (చారిత్రక నీడ గడియారం)',
      },
      description: {
        en: 'Rebuilt in July 1943 by Raja Sri Inuganti Venkata Rajagopala Rama Suryaprakash Rayani Bahadur and calibrated on milk-stone by Daivajna Sarvabhauma Jyotishacharya Brahma Sri Pidaparthi Krishnamurti Shastri of Rajahmundry. These names and the 1943 date are not in the Devasthanam published history - check before relying on them.',
        te: '1943 జూలైలో రాజా శ్రీ ఇనుగంటి వేంకట రాజగోపాల రామ సూర్యప్రకాశ రాయని బహదూర్ గారిచే పునర్నిర్మించబడి, రాజమండ్రి జ్యోతిషాచార్య శ్రీ పిడపర్తి కృష్ణమూర్తి శాస్త్రి గారిచే పాలరాతిపై ఖగోళ గణనలతో అమర్చబడింది. ఈ పేర్లు, 1943 సంవత్సరం దేవస్థానం ప్రచురిత చరిత్రలో లేవు - నమ్మే ముందు నిర్ధారించుకోండి.',
      },
    },
    {
      year: 'Living Heritage',
      title: {
        en: 'Yantralayam & Daily Vratam Tradition',
        te: 'యంత్రాలయం మరియు నిత్య వ్రత సంప్రదాయం',
      },
      description: {
        en: 'The ground-floor Yantralayam enshrines the Srimathripathvibhutiti Vykunta Maha Narayana Yantra alongside Panchayatana deities, while continuous batches of Satyanarayana Swamy Vratham welcome pilgrims daily.',
        te: 'క్రింది అంతస్తులోని యంత్రాలయంలో శ్రీమత్త్రిపాద్విభూతి వైకుంఠ మహా నారాయణ యంత్రం మరియు పంచాయతన దేవతలు కొలువై ఉన్నారు. ప్రతిరోజూ నిరంతరాయంగా సత్యనారాయణ వ్రతాలు నిర్వహించబడతాయి.',
      },
    },
  ] as TimelineEntry[],
};

export const ARCHITECTURE_FEATURES: ArchitectureFeature[] = [
  {
    id: 'chariot-sanctum',
    title: {
      en: 'Chariot-Shaped Main Shrine',
      te: 'రథాకృతి ప్రధాన ఆలయం',
    },
    subtitle: {
      en: 'Four Stone Wheels & Seven Lokas',
      te: 'నాలుగు రాతి చక్రాలు & సప్తలోక ప్రతీక',
    },
    description: {
      en: 'Designed as a grand cosmic chariot drawn across eternity, the main temple rests on carved stone wheels, placing the Trimurtyatmaka sanctum at the heart of the universe.',
      te: 'నాలుగు మూలలా చెక్కబడిన రాతి చక్రాలతో మహా రథాన్ని పోలి ఉండే ప్రధాన ఆలయం, విశ్వచక్రానికి అధిపతి అయిన స్వామివారి తత్త్వాన్ని చాటుతుంది.',
    },
    image: '/images/temple/complex-view.webp',
  },
  {
    id: 'raja-gopuram',
    title: {
      en: 'East Raja Gopuram',
      te: 'తూర్పు రాజగోపురం',
    },
    subtitle: {
      en: 'Gateway of Sacred Ascent',
      te: 'రత్నగిరి మహాద్వారం',
    },
    description: {
      en: 'Towering above the Ratnagiri courtyard, the ornate East Gopuram welcomes devotees ascending via the traditional stone steps or the ghat road.',
      te: 'రత్నగిరి ప్రాంగణానికి మకుటాయమానంగా నిలిచే తూర్పు రాజగోపురం భక్తులకు దివ్య దర్శన ద్వారంగా స్వాగతం పలుకుతుంది.',
    },
    image: '/images/temple/east-gopuram-01.webp',
  },
  {
    id: 'sundial',
    title: {
      en: 'Historic Sundial (Needa Gadiyaram)',
      te: 'చారిత్రక నీడ గడియారం',
    },
    subtitle: {
      en: 'Heritage Solar Timekeeping',
      te: 'చారిత్రక సూర్యగమన కాలగణన',
    },
    description: {
      en: 'Set on a carved marble pedestal in the temple courtyard, this heritage sundial accurately indicates local solar time from sunrise to sunset.',
      te: 'ఆలయ ప్రాంగణంలో పాలరాతి పీఠంపై ఏర్పాటు చేయబడిన ఈ నీడ గడియారం సూర్యోదయం నుండి సూర్యాస్తమయం వరకు కచ్చితమైన సమయాన్ని సూచిస్తుంది.',
    },
    image: '/images/official/sundialMain.webp',
  },
  {
    id: 'prasadam',
    title: {
      en: 'Godhuma Ravva Prasadam',
      te: 'గోధుమ రవ్వ ప్రసాదం',
    },
    subtitle: {
      en: 'Signature Sacred Offering of Annavaram',
      te: 'అన్నవరం క్షేత్ర విశిష్ట ప్రసాదం',
    },
    description: {
      en: 'Prepared with red broken wheat (Godhuma Ravva), jaggery, generous pure ghee, cardamom, and dry fruits, Annavaram’s signature prasadam is cherished across India for its unmistakable aroma and purity.',
      te: 'ఎర్ర గోధుమ రవ్వ, బెల్లం, స్వచ్ఛమైన ఆవు నెయ్యి, యాలకులు మరియు జీడిపప్పులతో తయారు చేయబడే అన్నవరం ప్రసాదం దేశవ్యాప్తంగా ఎంతో ప్రసిద్ధి చెందింది.',
    },
    image: '/images/official/prasadam.webp',
  },
];
