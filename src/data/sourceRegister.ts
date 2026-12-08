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
      en: 'Daily temple hours: 3:30 AM – 9:30 PM; Sarva Darshanam (Free) 6:00 AM–12:00 PM & 12:30 PM–9:00 PM.',
      te: 'రోజువారీ ఆలయ వేళలు: ఉదయం 3:30 – రాత్రి 9:30; సర్వదర్శనం (ఉచితం) 6:00–12:00 & 12:30–9:00.',
    },
    category: 'Darshan',
    status: 'Confirmed',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    verifiedDate: VERIFICATION_DATE,
  },
  {
    id: 'src-seegra',
    fact: {
      en: 'Seegra / Pradakshina Darshanam ticket range: ₹25 – ₹300 depending on queue/Antaralayam tier.',
      te: 'శీఘ్ర / ప్రదక్షిణ దర్శనం టికెట్లు ₹25 – ₹300 మధ్య శ్రేణిని బట్టి ఉంటాయి.',
    },
    category: 'Darshan',
    status: 'Range Flagged — Verify Tier',
    sourceUrl: OFFICIAL_PORTALS.apTemplesBooking,
    verifiedDate: VERIFICATION_DATE,
  },
  {
    id: 'src-vratham',
    fact: {
      en: 'Satyanarayana Swamy Vratham: ₹300 (Samoohika), ₹1,000 / ₹1,500 / ₹2,000 (Special/AC halls); Paroksha Vratham: ₹1,116.',
      te: 'సత్యనారాయణ వ్రతం: ₹300 (సామూహికం), ₹1,000 / ₹1,500 / ₹2,000 (ప్రత్యేక శ్రేణులు); పరోక్ష వ్రతం: ₹1,116.',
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
      en: 'Hilltop guest houses (Sri Satyadeva Guest House, Prakash Sadan, Satya Niketan, Harihara Sadan, Vishnu Sadan); CRO: 08868-239173.',
      te: 'కొండపై అతిథి గృహాలు (శ్రీ సత్యదేవ, ప్రకాశ్ సదన్, సత్య నికేతన్, హరిహర సదన్, విష్ణు సదన్); CRO: 08868-239173.',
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
