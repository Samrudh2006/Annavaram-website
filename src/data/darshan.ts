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
      en: '6:00 AM – 12:00 PM & 12:30 PM – 9:00 PM (Midday break for Rajabhoga Nivedana)',
      te: 'ఉదయం 6:00 – మధ్యాహ్నం 12:00 & మధ్యాహ్నం 12:30 – రాత్రి 9:00 (రాజభోగ నివేదన విరామం)',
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
      en: 'Seegra / Pradakshina Darshanam',
      te: 'శీఘ్ర / ప్రదక్షిణ దర్శనం',
    },
    badge: {
      en: 'Priority Queue',
      te: 'ప్రత్యేక క్యూ',
    },
    timings: {
      en: '6:00 AM – 12:30 PM & 1:00 PM – 9:00 PM',
      te: 'ఉదయం 6:00 – మధ్యాహ్నం 12:30 & మధ్యాహ్నం 1:00 – రాత్రి 9:00',
    },
    rate: {
      en: '₹25 – ₹300 (Varies by queue tier)',
      te: '₹25 – ₹300 (టికెట్ రకాన్ని బట్టి)',
    },
    rateNote: {
      en: 'Source note: Public temple references list ₹25–₹300 across Seegra, Pradakshina, and Antaralayam tiers; confirm exact active tier at the official counter or aptemples.ap.gov.in.',
      te: 'గమనిక: శీఘ్ర, ప్రదక్షిణ, అంతరాలయ దర్శన టికెట్ ధరలు ₹25 నుండి ₹300 వరకు వివిధ శ్రేణులలో ఉంటాయి. ఖచ్చితమైన ధరను అధికారిక పోర్టల్‌లో తనిఖీ చేయండి.',
    },
    description: {
      en: 'Expedited darshan queue designed for pilgrims with limited time, seniors, and families wishing for closer sanctum access.',
      te: 'తక్కువ సమయంలో త్వరితగతిన స్వామివారి దర్శనం చేసుకోవాలనుకునే భక్తులు, వృద్ధులు మరియు కుటుంబాల కోసం ప్రత్యేక శీఘ్ర దర్శన క్యూ.',
    },
    accessDetails: {
      en: 'Tickets available at Devasthanam counters and online via AP Endowments portal.',
      te: 'దేవస్థానం కౌంటర్లు మరియు ఏపీ ఎండోమెంట్స్ అధికారిక పోర్టల్ ద్వారా టికెట్లు లభిస్తాయి.',
    },
    bookingUrl: OFFICIAL_PORTALS.apTemplesBooking,
    image: '/images/temple/complex-view.webp',
    sourceUrl: OFFICIAL_PORTALS.apTemplesBooking,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'yantralayam-darshan',
    name: {
      en: 'Yantralayam & Panchayatana Darshan',
      te: 'యంత్రాలయం & పంచాయతన దర్శనం',
    },
    badge: {
      en: 'Ground Sanctum',
      te: 'క్రింది అంతస్తు',
    },
    timings: {
      en: 'Open during main temple hours (3:30 AM – 9:30 PM, excluding ritual breaks)',
      te: 'ఆలయ సమయాలలో (ఉదయం 3:30 – రాత్రి 9:30 మధ్య నివేదన విరామాలు మినహా)',
    },
    rate: {
      en: 'Included with Main Darshan / Special Archana',
      te: 'ప్రధాన దర్శనంలో భాగం / ప్రత్యేక అర్చనలు',
    },
    description: {
      en: 'Located on the ground level beneath the main sanctum, Yantralayam houses the sacred Srimathripathvibhutiti Vykunta Maha Narayana Yantra flanked by the Panchayatana deities: Ganapathi, Surya, Bala Tripurasundari, Satyanarayana Swamy, and Maheshwara.',
      te: 'ప్రధాన గర్భాలయానికి దిగువన ఉన్న యంత్రాలయంలో శ్రీమత్త్రిపాద్విభూతి వైకుంఠ మహా నారాయణ యంత్రం మరియు పంచాయతన దేవతలు (గణపతి, సూర్య, బాలా త్రిపురసుందరి, సత్యనారాయణ స్వామి, మహేశ్వర) కొలువై ఉన్నారు.',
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
    notes: { en: 'Continuous batches (~45–60 mins each)', te: 'నిరంతరాయంగా వ్రత బ్యాచ్‌లు' },
  },
  {
    time: '09:30 AM',
    ritual: { en: 'Sri Vari Nitya Kalyanam', te: 'శ్రీ వారి నిత్య కల్యాణం' },
    notes: { en: 'Daily celestial wedding ritual', te: 'ప్రతిరోజూ నిర్వహించే కల్యాణోత్సవం' },
  },
  {
    time: '12:00 PM – 12:30 PM',
    ritual: { en: 'Rajabhoga Mahanivedana', te: 'రాజభోగ మహానివేదన' },
    notes: { en: 'Brief midday darshan pause', te: 'మధ్యాహ్న నివేదన విరామం' },
  },
  {
    time: '08:30 PM – 09:00 PM',
    ritual: { en: 'Sri Ammavarla Ekanta Seva', te: 'శ్రీ అమ్మవార్ల ఏకాంత సేవ' },
    notes: { en: 'Evening lullaby & closing ritual', te: 'రాత్రి ఏకాంత సేవ' },
  },
  {
    time: '09:30 PM',
    ritual: { en: 'Temple Closes (Kavaata Bandhanam)', te: 'ఆలయ ద్వార బంధనం' },
    notes: { en: 'Concludes daily darshan', te: 'రోజువారీ దర్శన సమాప్తి' },
  },
];
