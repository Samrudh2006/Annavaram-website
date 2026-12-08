import type { BilingualText } from '../context/LanguageContext';
import { OFFICIAL_PORTALS, VERIFICATION_DATE } from './officialLinks';

export interface FestivalItem {
  id: string;
  name: BilingualText;
  lunarTiming: BilingualText;
  season: 'Spring-Summer' | 'Monsoon' | 'Autumn-Winter';
  highlight: boolean;
  description: BilingualText;
  image: string;
  sourceUrl: string;
  lastVerified: string;
}

export const FESTIVALS_LIST: FestivalItem[] = [
  {
    id: 'kalyana-mahotsavam',
    name: {
      en: 'Sri Swamyvari Kalyana Mahotsavam',
      te: 'శ్రీ స్వామివారి దివ్య కల్యాణ మహోత్సవం',
    },
    lunarTiming: {
      en: 'Vaishakha Masam (April–May · 5 to 7 Days)',
      te: 'వైశాఖ మాసం (ఏప్రిల్–మే · 5 నుండి 7 రోజులు)',
    },
    season: 'Spring-Summer',
    highlight: true,
    description: {
      en: 'The grand annual celestial wedding festival of Lord Satyanarayana Swamy and Goddess Anantha Lakshmi Satyavati Ammavaru, featuring Rathotsavam, Vahana Sevas, and Vedic scholars from across Andhra Pradesh.',
      te: 'వైశాఖ మాసంలో అత్యంత వైభవంగా జరిగే స్వామివారి వార్షిక కల్యాణ మహోత్సవాలు. రథోత్సవం, వాహన సేవలు మరియు వేద పారాయణాలతో రత్నగిరి శోభిల్లుతుంది.',
    },
    image: '/images/official/kalyanam-utsav-1.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'kartika-teppotsavam',
    name: {
      en: 'Kartika Masam & Pampa Teppotsavam',
      te: 'కార్తీక మాసం & పంపా నది తెప్పోత్సవం',
    },
    lunarTiming: {
      en: 'Kshiraabdhi Dwadashi & Kartika Pournami (Oct–Nov)',
      te: 'క్షీరాబ్ది ద్వాదశి & కార్తీక పౌర్ణమి (అక్టోబర్–నవంబర్)',
    },
    season: 'Autumn-Winter',
    highlight: true,
    description: {
      en: 'During the sacred month of Kartika, thousands undertake Giri Pradakshina around Ratnagiri Hill, light Jwala Toranam bonfires, and witness the illuminated Hamsa Vahanam boat festival on the Pampa River.',
      te: 'పవిత్ర కార్తీక మాసంలో భక్తులు రత్నగిరి గిరిప్రదక్షిణ, జ్వాలా తోరణం మరియు పంపా నదిలో హంస వాహనంపై జరిగే తెప్పోత్సవాన్ని దర్శిస్తారు.',
    },
    image: '/images/official/festival-lighting-5.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'sri-jayanthi',
    name: {
      en: 'Sri Jayanthi (Pratishtha Anniversary)',
      te: 'శ్రీ జయంతి (ఆలయ ఆవిర్భావ దినోత్సవం)',
    },
    lunarTiming: {
      en: 'Sravana Suddha Vidiya (July–August)',
      te: 'శ్రావణ శుద్ధ విదియ (జూలై–ఆగస్టు)',
    },
    season: 'Monsoon',
    highlight: false,
    description: {
      en: 'Commemorating the sacred 1891 discovery and consecration of Lord Satyanarayana Swamy’s idol atop Ratnagiri Hill.',
      te: '1891లో శ్రావణ శుద్ధ విదియ నాడు రత్నగిరిపై స్వామివారి విగ్రహ ఆవిర్భావ మరియు ప్రతిష్ఠాపనను స్మరించుకునే పవిత్రోత్సవం.',
    },
    image: '/images/temple/complex-view.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'sarannavarathrulu',
    name: {
      en: 'Sarannavarathrulu (Devi Navaratri)',
      te: 'శరన్నవరాత్రులు (దసరా మహోత్సవాలు)',
    },
    lunarTiming: {
      en: 'Ashwayuja Masam (September–October)',
      te: 'ఆశ్వయుజ మాసం (సెప్టెంబర్–అక్టోబర్)',
    },
    season: 'Autumn-Winter',
    highlight: false,
    description: {
      en: 'Nine sacred nights dedicated to Goddess Anantha Lakshmi Satyavati Ammavaru and Vana Durga Ammavaru with special alankarams and Kumkumarchana.',
      te: 'తొమ్మిది రోజుల పాటు శ్రీ అనంతలక్ష్మీ సత్యవతి అమ్మవారు మరియు వనదుర్గా అమ్మవారికి విశేష అలంకారాలు, కుంకుమార్చనలు నిర్వహించబడతాయి.',
    },
    image: '/images/temple/vana-durga-temple.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'kanaka-durgamma-jatara',
    name: {
      en: 'Kanaka Durgamma Jatara & Sri Rama Navami',
      te: 'కనకదుర్గమ్మ జాతర & శ్రీరామ నవమి',
    },
    lunarTiming: {
      en: 'Chaitra & Vaishakha Masam (March–May)',
      te: 'చైత్ర & వైశాఖ మాసాలు (మార్చి–మే)',
    },
    season: 'Spring-Summer',
    highlight: false,
    description: {
      en: 'Traditional spring festivals marked by Sita Rama Kalyanam, Panchanga Sravanam on Ugadi, and the regional Kanaka Durgamma Jatara.',
      te: 'ఉగాది పంచాంగ శ్రవణం, శ్రీ సీతారామ కల్యాణం మరియు సంప్రదాయ కనకదుర్గమ్మ జాతర భక్తిశ్రద్ధలతో జరుగుతాయి.',
    },
    image: '/images/official/kanaka-durga-temple.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'maha-shivaratri',
    name: {
      en: 'Maha Shivaratri & Deepavali Deepotsavam',
      te: 'మహా శివరాత్రి & దీపావళి దీపోత్సవం',
    },
    lunarTiming: {
      en: 'Magha & Kartika Masam (Oct–Feb)',
      te: 'మాఘ & కార్తీక మాసాలు (అక్టోబర్–ఫిబ్రవరి)',
    },
    season: 'Autumn-Winter',
    highlight: false,
    description: {
      en: 'Honoring the Trimurtyatmaka sanctum, Maha Shivaratri features Rudrabhishekam and Bilwarchana for Lord Shiva, while Deepavali illuminates Ratnagiri with earthen lamps.',
      te: 'త్రిమూర్త్యాత్మక క్షేత్రంలో పరమశివునికి మహాశివరాత్రి నాడు రుద్రాభిషేకం, బిల్వార్చన మరియు దీపావళి నాడు రత్నగిరిపై దీపోత్సవం నిర్వహిస్తారు.',
    },
    image: '/images/official/festival-lighting-4.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
];
