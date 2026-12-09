import type { BilingualText } from '../context/LanguageContext';
import { OFFICIAL_PORTALS, VERIFICATION_DATE } from './officialLinks';

export interface SourceRecord {
  id: string;
  fact: BilingualText;
  category: 'History' | 'Darshan' | 'Sevas' | 'Accommodation' | 'Travel';
  status: 'Confirmed' | 'Traditional Sthala Purana' | 'Range Flagged — Verify Tier';
  sourceUrl: string;
  verifiedDate: string;
}

export const SOURCE_REGISTER: SourceRecord[] = [
  {
    id: 'src-hours',
    fact: {
      en: 'Daily temple hours: 3:30 AM – 9:00 PM; Sarva Darshanam (Free) 6:00 AM–9:00 PM with a midday break (the official Darshan and Sevas pages give different break times).',
      te: 'రోజువారీ ఆలయ వేళలు: ఉదయం 3:30 – రాత్రి 9:00; సర్వదర్శనం (ఉచితం) ఉ. 6:00–రా. 9:00 (మధ్యాహ్న విరామ సమయాలు అధికారిక దర్శన, సేవల పేజీల్లో భిన్నంగా ఉన్నాయి).',
    },
    category: 'Darshan',
    status: 'Confirmed',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    verifiedDate: VERIFICATION_DATE,
  },
  {
    id: 'src-seegra',
    fact: {
      en: 'Official Darshan page: Seegra Darshanam ₹200, Pradakshina Darshanam ₹300, Yantralayam ₹50.',
      te: 'అధికారిక దర్శన పేజీ: శీఘ్ర దర్శనం ₹200, ప్రదక్షిణ దర్శనం ₹300, యంత్రాలయం ₹50.',
    },
    category: 'Darshan',
    status: 'Range Flagged — Verify Tier',
    sourceUrl: OFFICIAL_PORTALS.apTemplesBooking,
    verifiedDate: VERIFICATION_DATE,
  },
  {
    id: 'src-vratham',
    fact: {
      en: 'Satyanarayana Swamy Vratham: ₹300 (Vratham), ₹1,000 (Special), ₹1,500 (Visista); Paroksha Vratham: ₹1,116.',
      te: 'సత్యనారాయణ వ్రతం: ₹300 (వ్రతం), ₹1,000 (స్పెషల్), ₹1,500 (విశిష్ట); పరోక్ష వ్రతం: ₹1,116.',
    },
    category: 'Sevas',
    status: 'Confirmed',
    sourceUrl: OFFICIAL_PORTALS.apTemplesBooking,
    verifiedDate: VERIFICATION_DATE,
  },
  {
    id: 'src-1891',
    fact: {
      en: 'Consecrated in 1891 (Sravana Suddha Vidiya) with Zamindar Raja Inuganti Venkata Ramarayanam; idol discovery in dream attributed to Sri Eranki Prakasam.',
      te: '1891 శ్రావణ శుద్ధ విదియ నాడు జమీందార్ రాజా ఇనుగంటి వేంకట రామరాయణం గారి సహకారంతో ప్రతిష్ఠ; శ్రీ ఈరంకి ప్రకాశం గారికి స్వప్న దర్శనం.',
    },
    category: 'History',
    status: 'Traditional Sthala Purana',
    sourceUrl: OFFICIAL_PORTALS.utsavTourism,
    verifiedDate: VERIFICATION_DATE,
  },
  {
    id: 'src-sundial',
    fact: {
      en: 'Marble Sundial (Needa Gadiyaram) in courtyard, astronomical calculations refined around 1943.',
      te: 'ఆలయ ప్రాంగణంలోని పాలరాతి నీడ గడియారం (1943 ప్రాంతంలో ఖగోళ గణనలు శుద్ధీకరించబడ్డాయి).',
    },
    category: 'History',
    status: 'Confirmed',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    verifiedDate: VERIFICATION_DATE,
  },
  {
    id: 'src-cro',
    fact: {
      en: 'Hilltop guest houses and cottages (Sri Seetha Rama Choultry, Centenary Cottages, Prakash Sadan, Hari Hara Sadan, Siva Sadan, Satya Niketan); Central Information Center: +91-8868-239999.',
      te: 'కొండపై అతిథి గృహాలు, కాటేజీలు (శ్రీ సీతారామ సత్రం, సెంటినరీ కాటేజీలు, ప్రకాశ్ సదన్, హరిహర సదన్, శివ సదన్, సత్య నికేతన్); సెంట్రల్ ఇన్ఫర్మేషన్ సెంటర్: +91-8868-239999.',
    },
    category: 'Accommodation',
    status: 'Confirmed',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    verifiedDate: VERIFICATION_DATE,
  },
];

export const MISSING_ASSET_REQUIREMENTS = [
  {
    asset: 'Authentic Godhuma Ravva Prasadam Close-Up',
    currentFallback: 'Simhasana Mandapam photograph (simhasana-mandapam.webp)',
    note: 'Awaiting verified Devasthanam or user-supplied close-up photograph.',
  },
  {
    asset: 'Pampa River Kartika Teppotsavam (Hamsa Vahanam)',
    currentFallback: 'Pampa Reservoir photograph (pampa-dam-view.webp)',
    note: 'Awaiting verified festival night photograph or custom video.',
  },
];
