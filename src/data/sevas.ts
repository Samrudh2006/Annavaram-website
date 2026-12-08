import type { BilingualText } from '../context/LanguageContext';
import { OFFICIAL_PORTALS, VERIFICATION_DATE } from './officialLinks';

export interface SevaItem {
  id: string;
  title: BilingualText;
  category: BilingualText;
  description: BilingualText;
  rate: BilingualText;
  timing: BilingualText;
  bookingUrl: string;
  image: string;
  sourceUrl: string;
  lastVerified: string;
}

export const SEVAS_LIST: SevaItem[] = [
  {
    id: 'satyanarayana-vratham',
    title: {
      en: 'Sri Satyanarayana Swamy Vratham',
      te: 'శ్రీ సత్యనారాయణ స్వామి వ్రతం',
    },
    category: { en: 'Signature Vratam', te: 'ప్రధాన వ్రతం' },
    description: {
      en: 'The iconic five-chapter sacred vow and katha performed by devotees and families atop Ratnagiri Hill for truth, peace, and prosperity. Conducted in organized batches throughout the day.',
      te: 'సత్యం, శాంతి మరియు కుటుంబ శ్రేయస్సు కోసం భక్తులు రత్నగిరిపై ఆచరించే పవిత్ర పంచాధ్యాయి వ్రత కథా పూజ. రోజంతా బ్యాచ్‌లుగా నిర్వహించబడుతుంది.',
    },
    rate: {
      en: '₹300 (Samoohika) | ₹1,000 / ₹1,500 / ₹2,000 (Special / AC Hall tiers)',
      te: '₹300 (సామూహిక వ్రతం) | ₹1,000 / ₹1,500 / ₹2,000 (ప్రత్యేక / ఏసీ మండప శ్రేణులు)',
    },
    timing: {
      en: '6:00 AM – 6:00 PM Daily (~45–60 mins per batch)',
      te: 'ఉదయం 6:00 – సాయంత్రం 6:00 (సుమారు 45–60 నిమిషాలు)',
    },
    bookingUrl: OFFICIAL_PORTALS.apTemplesBooking,
    image: '/images/official/SriSwamyVariVratham.webp',
    sourceUrl: OFFICIAL_PORTALS.apTemplesBooking,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'paroksha-vratham',
    title: {
      en: 'Paroksha (Remote) Vratham',
      te: 'పరోక్ష సత్యనారాయణ వ్రతం',
    },
    category: { en: 'Remote e-Seva', te: 'ఆన్‌లైన్ సేవ' },
    description: {
      en: 'For devotees unable to travel to Annavaram in person. Temple priests perform the Vratham in your name and gotram, and sacred Godhuma Ravva Prasadam is dispatched by post.',
      te: 'అన్నవరం రాలేని భక్తుల పేరు, గోత్రాలతో ఆలయ అర్చకులు వ్రతం నిర్వహించి, పవిత్ర ప్రసాదాన్ని పోస్ట్ ద్వారా పంపిస్తారు.',
    },
    rate: {
      en: '₹1,116',
      te: '₹1,116',
    },
    timing: {
      en: 'Scheduled via AP Endowments Portal',
      te: 'ఏపీ ఎండోమెంట్స్ పోర్టల్ ద్వారా షెడ్యూల్ చేయబడుతుంది',
    },
    bookingUrl: OFFICIAL_PORTALS.apTemplesTms,
    image: '/images/temple/simhasana-mandapam.webp',
    sourceUrl: OFFICIAL_PORTALS.apTemplesBooking,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'nitya-kalyanam',
    title: {
      en: 'Sri Vari Nitya Kalyanam',
      te: 'శ్రీ వారి నిత్య కల్యాణం',
    },
    category: { en: 'Daily Utsavam', te: 'నిత్య సేవ' },
    description: {
      en: 'The sacred daily celestial wedding of Lord Veera Venkata Satyanarayana Swamy and Goddess Anantha Lakshmi Satyavati Ammavaru, performed with Vedic chants.',
      te: 'శ్రీ వీర వేంకట సత్యనారాయణ స్వామి మరియు అనంతలక్ష్మీ సత్యవతి అమ్మవారి నిత్య కల్యాణోత్సవం వేద మంత్రోచ్ఛారణల మధ్య నిర్వహించబడుతుంది.',
    },
    rate: {
      en: 'Verify current ticket tier at Official Portal / CRO',
      te: 'ప్రస్తుత టికెట్ వివరాలను అధికారిక పోర్టల్‌లో తనిఖీ చేయండి',
    },
    timing: {
      en: '9:30 AM Daily',
      te: 'ప్రతిరోజూ ఉదయం 9:30 గంటలకు',
    },
    bookingUrl: OFFICIAL_PORTALS.devasthanamHome,
    image: '/images/official/SriSwamyVariKalyana.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'suprabhata-seva',
    title: {
      en: 'Suprabhata Seva & Abhishekam',
      te: 'సుప్రభాత సేవ & అభిషేకం',
    },
    category: { en: 'Dawn Seva', te: 'ప్రాతఃకాల సేవ' },
    description: {
      en: 'Begin the day atop Ratnagiri with sacred awakening hymns followed by early morning Abhishekam, Archana, and Panchaharathulu.',
      te: 'రత్నగిరి కొండపై ఉదయ సుప్రభాత సేవ, అభిషేకం, అర్చన మరియు పంచహారతులతో దైవదర్శనం.',
    },
    rate: {
      en: 'Verify ticket availability at Official Counter',
      te: 'టికెట్ వివరాలను అధికారిక కౌంటర్‌లో తనిఖీ చేయండి',
    },
    timing: {
      en: '3:30 AM – 5:30 AM Daily',
      te: 'ప్రతిరోజూ ఉదయం 3:30 – 5:30',
    },
    bookingUrl: OFFICIAL_PORTALS.devasthanamHome,
    image: '/images/official/SwamiVeriAbhishekam.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'ayushya-homam',
    title: {
      en: 'Ayushya Homam & Veda Parayanam',
      te: 'ఆయుష్య హోమం & వేద పారాయణం',
    },
    category: { en: 'Vedic Homam', te: 'వైదిక హోమం' },
    description: {
      en: 'Vedic fire ritual dedicated to longevity, health, and spiritual well-being, conducted by temple Vedic pandits at the Yagasala.',
      te: 'ఆయురారోగ్యాలు మరియు ఆధ్యాత్మిక శుభం కోసం ఆలయ యాగశాలలో వేద పండితులచే నిర్వహించబడే పవిత్ర హోమం.',
    },
    rate: {
      en: 'Verify current rate at Vrathams Section (08868-239111)',
      te: 'ప్రస్తుత రుసుము కోసం వ్రతాల విభాగం (08868-239111) సంప్రదించండి',
    },
    timing: {
      en: 'Morning hours (Confirm slot at temple counter)',
      te: 'ఉదయం వేళలు (కౌంటర్‌లో సమయం నిర్ధారించుకోండి)',
    },
    bookingUrl: OFFICIAL_PORTALS.devasthanamHome,
    image: '/images/official/AyushyaHomam.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'ekanta-seva',
    title: {
      en: 'Sri Ammavarla Ekanta Seva',
      te: 'శ్రీ అమ్మవార్ల ఏకాంత సేవ',
    },
    category: { en: 'Evening Seva', te: 'రాత్రి సేవ' },
    description: {
      en: 'The tranquil night-closing ritual honoring Goddess Anantha Lakshmi Satyavati Ammavaru before Kavaata Bandhanam.',
      te: 'ఆలయ ద్వార బంధనానికి ముందు శ్రీ అమ్మవారికి నిర్వహించే ప్రశాంత రాత్రి ఏకాంత సేవ.',
    },
    rate: {
      en: 'Verify at Official Counter',
      te: 'అధికారిక కౌంటర్‌లో తనిఖీ చేయండి',
    },
    timing: {
      en: '8:30 PM – 9:00 PM Daily',
      te: 'ప్రతిరోజూ రాత్రి 8:30 – 9:00',
    },
    bookingUrl: OFFICIAL_PORTALS.devasthanamHome,
    image: '/images/temple/sunset-ratnagiri.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
];
