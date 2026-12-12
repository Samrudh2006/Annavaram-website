import type { BilingualText } from '../context/LanguageContext';
import { OFFICIAL_PORTALS, VERIFICATION_DATE } from './officialLinks';

export interface DarshanOption {
  id: string;
  name: BilingualText;
  badge: BilingualText;
  timings: BilingualText;
  rate: BilingualText;
  rateNote?: BilingualText;
  description: BilingualText;
  accessDetails: BilingualText;
  bookingUrl: string;
  image: string;
  sourceUrl: string;
  lastVerified: string;
}

export interface DailyScheduleItem {
  time: string;
  ritual: BilingualText;
  notes: BilingualText;
}

export const DARSHAN_OPTIONS: DarshanOption[] = [
  {
    id: 'sarva-darshan',
    name: {
      en: 'Sarva Darshanam',
      te: 'సర్వ దర్శనం (ఉచిత దర్శనం)',
    },
    badge: {
      en: 'Free Entry',
      te: 'ఉచితం',
    },
    timings: {
      en: 'Official Darshan page: 6:00 AM–12:30 PM and 1:00 PM–9:00 PM. Official Sevas page: 6:00 AM–12:00 PM and 12:30 PM–9:00 PM. The two official pages differ at midday; confirm at the temple.',
      te: 'అధికారిక దర్శన పేజీ: ఉ. 6:00–మ. 12:30 మరియు మ. 1:00–రా. 9:00. అధికారిక సేవల పేజీ: ఉ. 6:00–మ. 12:00 మరియు మ. 12:30–రా. 9:00. మధ్యాహ్న సమయంలో రెండు పేజీలు భిన్నంగా ఉన్నాయి; ఆలయంలో నిర్ధారించుకోండి.',
    },
    rate: {
      en: 'Free (₹0)',
      te: 'ఉచితం (₹0)',
    },
    description: {
      en: 'Open complimentary queue for all devotees to have sacred darshan of Sri Veera Venkata Satyanarayana Swamy, Anantha Lakshmi Satyavati Ammavaru, and Lord Shiva in the main sanctum.',
      te: 'అందరు భక్తులకు ఉచితంగా శ్రీ వీర వేంకట సత్యనారాయణ స్వామి, అనంతలక్ష్మీ సత్యవతి అమ్మవారు మరియు పరమశివుని దర్శనం కల్పించే ప్రధాన క్యూ.',
    },
    accessDetails: {
      en: 'Direct queue entry at the main temple complex atop Ratnagiri Hill.',
      te: 'రత్నగిరి కొండపై ప్రధాన ఆలయ ప్రాంగణం నుండి నేరుగా క్యూ ప్రవేశం.',
    },
    bookingUrl: OFFICIAL_PORTALS.devasthanamHome,
    image: '/images/temple/east-gopuram-01.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'seegra-darshan',
    name: {
      en: 'Seegra Darshanam',
      te: 'శీఘ్ర దర్శనం',
    },
    badge: {
      en: 'Priority Queue · ₹200',
      te: 'శీఘ్ర దర్శనం · ₹200',
    },
    timings: {
      en: '6:00 AM – 12:30 PM & 1:00 PM – 9:00 PM',
      te: 'ఉదయం 6:00 – మధ్యాహ్నం 12:30 & మధ్యాహ్నం 1:00 – రాత్రి 9:00',
    },
    rate: {
      en: '₹200 per head (Includes 150g Bhogam / Bhangi Prasadam)',
      te: '₹200 ఒక్కొక్కరికి (150 గ్రా. భోగం ప్రసాదంతో)',
    },
    rateNote: {
      en: 'Source note (official Darshan page): Seegra Darshanam ₹200 (with 150g Bhangi Prasadam), listed separately from Pradakshina Darshanam at ₹300. The official Sevas page also lists Darbaru Mandapam ₹40 and Yantralayam Abhishekam ₹100.',
      te: 'గమనిక (అధికారిక దర్శన పేజీ): శీఘ్ర దర్శనం ₹200 (150 గ్రా. ప్రసాదంతో), ప్రదక్షిణ దర్శనం వేరుగా ₹300. అధికారిక సేవల పేజీలో దర్బారు మండపం ₹40, యంత్రాలయం అభిషేకం ₹100 కూడా ఉన్నాయి.',
    },
    description: {
      en: 'Expedited darshan queue designed for pilgrims with limited waiting time, including one packet (150 gms) of sacred Bhogam (Bhangi Prasadam).',
      te: 'తక్కువ సమయంలో దర్శనం కోసం ప్రత్యేక శీఘ్ర దర్శన క్యూ; టికెట్‌తో పాటు 150 గ్రా. భోగం ప్రసాదం అందజేయబడుతుంది.',
    },
    accessDetails: {
      en: 'Tickets available at Devasthanam counters and online via AP Endowments portal.',
      te: 'దేవస్థానం కౌంటర్లు మరియు ఏపీ ఎండోమెంట్స్ అధికారిక పోర్టల్ ద్వారా టికెట్లు లభిస్తాయి.',
    },
    bookingUrl: OFFICIAL_PORTALS.apTemplesBooking,
    image: '/images/temple/complex-view.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'pradakshina-darshan',
    name: {
      en: 'Pradakshina Darshanam',
      te: 'ప్రదక్షిణ దర్శనం',
    },
    badge: {
      en: 'Priority Queue · ₹300',
      te: 'ప్రదక్షిణ దర్శనం · ₹300',
    },
    timings: {
      en: '6:00 AM – 12:30 PM & 1:00 PM – 9:00 PM',
      te: 'ఉదయం 6:00 – మధ్యాహ్నం 12:30 & మధ్యాహ్నం 1:00 – రాత్రి 9:00',
    },
    rate: {
      en: '₹300 per head',
      te: '₹300 ఒక్కొక్కరికి',
    },
    rateNote: {
      en: 'The official Darshan page lists Pradakshina Darshanam as a separate ticket at ₹300, alongside Seegra Darshanam at ₹200.',
      te: 'అధికారిక దర్శన పేజీలో ప్రదక్షిణ దర్శనం ₹300 గా, శీఘ్ర దర్శనం ₹200 గా విడివిడిగా ఉన్నాయి.',
    },
    description: {
      en: 'Priority darshan ticket listed separately from Seegra Darshanam on the official Darshan page, in the same darshan timings through a different queue.',
      te: 'అధికారిక దర్శన పేజీలో శీఘ్ర దర్శనం నుండి వేరుగా ఉన్న ప్రాధాన్య దర్శన టికెట్; దర్శన సమయాలు ఒకటే, క్యూ వేరు.',
    },
    accessDetails: {
      en: 'Tickets available at Devasthanam counters and online via AP Endowments portal.',
      te: 'దేవస్థానం కౌంటర్లు మరియు ఏపీ ఎండోమెంట్స్ అధికారిక పోర్టల్ ద్వారా టికెట్లు లభిస్తాయి.',
    },
    bookingUrl: OFFICIAL_PORTALS.apTemplesBooking,
    image: '/images/temple/complex-view.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'yantralayam-darshan',
    name: {
      en: 'Sri Swamy Vari Yantralayam',
      te: 'శ్రీ స్వామివారి యంత్రాలయం',
    },
    badge: {
      en: 'Ground Sanctum · ₹50',
      te: 'యంత్రాలయం · ₹50',
    },
    timings: {
      en: '6:00 AM – 12:30 PM & 1:00 PM – 9:00 PM',
      te: 'ఉదయం 6:00 – మధ్యాహ్నం 12:30 & మధ్యాహ్నం 1:00 – రాత్రి 9:00',
    },
    rate: {
      en: '₹50 per head (Darshan) · ₹100 (Abhishekam 8:00 AM–12:00 PM)',
      te: '₹50 దర్శనం · ₹100 అభిషేకం (ఉదయం 8:00–12:00)',
    },
    description: {
      en: 'Located on the ground level beneath the main sanctum, Yantralayam houses the sacred Srimathripathvibhutiti Vykunta Maha Narayana Yantra flanked by the Panchayatana deities: Ganapathi, Suryanarayanaswamy, Bala Tripurasundari, and Maheswaraswamy.',
      te: 'ప్రధాన గర్భాలయానికి దిగువన ఉన్న యంత్రాలయంలో శ్రీమత్త్రిపాద్విభూతి వైకుంఠ మహా నారాయణ యంత్రం మరియు పంచాయతన దేవతలు (గణపతి, సూర్యనారాయణస్వామి, బాలా త్రిపురసుందరి, మహేశ్వరస్వామి) కొలువై ఉన్నారు.',
    },
    accessDetails: {
      en: 'Accessible directly beneath the upper Garbhalaya mandapam.',
      te: 'పై అంతస్తు గర్భాలయ మండపానికి దిగువన నేరుగా ప్రవేశం ఉంటుంది.',
    },
    bookingUrl: OFFICIAL_PORTALS.utsavTourism,
    image: '/images/temple/vana-durga-temple.webp',
    sourceUrl: OFFICIAL_PORTALS.utsavTourism,
    lastVerified: VERIFICATION_DATE,
  },
];

export const DAILY_TEMPLE_SCHEDULE: DailyScheduleItem[] = [
  {
    time: '03:30 AM',
    ritual: { en: 'Temple Opens & Suprabhata Seva', te: 'ఆలయ ద్వారోద్ఘాటన & సుప్రభాత సేవ' },
    notes: { en: 'Sacred awakening hymns', te: 'ప్రభాత మంగళ వాయిద్యాలు' },
  },
  {
    time: '04:00 AM – 05:15 AM',
    ritual: { en: 'Abhishekam & Archana', te: 'అభిషేకం & అర్చన' },
    notes: { en: 'Morning sanctum ablutions', te: 'ప్రాతఃకాల అభిషేక సేవ' },
  },
  {
    time: '05:15 AM – 05:30 AM',
    ritual: { en: 'Balabogam, Panchaharathulu & Mantra Pushpam', te: 'బాలభోగం, పంచహారతులు & మంత్రపుష్పం' },
    notes: { en: 'Early morning naivedyam', te: 'ఉదయ నివేదన' },
  },
  {
    time: '06:00 AM – 06:00 PM',
    ritual: { en: 'Sri Satyanarayana Swamy Vratham (Batches)', te: 'శ్రీ సత్యనారాయణ స్వామి వ్రతాలు' },
    notes: { en: 'Continuous batches (around 1 hour each)', te: 'నిరంతరాయంగా వ్రత బ్యాచ్‌లు' },
  },
  {
    time: '09:30 AM',
    ritual: { en: 'Sri Vari Nitya Kalyanam', te: 'శ్రీ వారి నిత్య కల్యాణం',
  hi: 'श्री वारि नित्य कल्याणम्' },
    notes: { en: 'Daily celestial wedding ritual', te: 'ప్రతిరోజూ నిర్వహించే కల్యాణోత్సవం' },
  },
  {
    time: '12:30 PM – 1:00 PM',
    ritual: { en: 'Rajabhoga Mahanivedana', te: 'రాజభోగ మహానివేదన' },
    notes: { en: 'Time as on the official Sevas page. The official Darshan and Sevas pages differ on the midday darshan pause; confirm at the temple.', te: 'అధికారిక సేవల పేజీ ప్రకారం సమయం. మధ్యాహ్న దర్శన విరామంపై అధికారిక దర్శన, సేవల పేజీలు భిన్నంగా ఉన్నాయి; ఆలయంలో నిర్ధారించుకోండి.' },
  },
  {
    time: '08:30 PM – 09:00 PM',
    ritual: { en: 'Sri Ammavarla Ekanta Seva', te: 'శ్రీ అమ్మవార్ల ఏకాంత సేవ' },
    notes: { en: 'Evening lullaby & closing ritual', te: 'రాత్రి ఏకాంత సేవ' },
  },
  {
    time: '09:00 PM',
    ritual: { en: 'Temple Doors Close (Kavaata Bandhanam)', te: 'ఆలయ ద్వార బంధనం' },
    notes: { en: 'Concludes daily darshan', te: 'రోజువారీ దర్శన సమాప్తి' },
  },
];
