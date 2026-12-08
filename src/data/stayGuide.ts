import type { BilingualText } from '../context/LanguageContext';

export interface GuestHouse {
  name: BilingualText;
  location: BilingualText;
  bookingNote: BilingualText;
}

export interface TravelMode {
  mode: 'Rail' | 'Air' | 'Road';
  title: BilingualText;
  details: BilingualText;
  distance: string;
}

export interface MapMarker {
  id: string;
  name: BilingualText;
  category: 'Sanctum' | 'Landmark' | 'Transit' | 'Facility';
  lat: number;
  lng: number;
  description: BilingualText;
}

export const GUEST_HOUSES: GuestHouse[] = [
  {
    name: { en: 'Sri Satyadeva Guest House', te: 'శ్రీ సత్యదేవ అతిథి గృహం' },
    location: { en: 'Ratnagiri Hilltop', te: 'రత్నగిరి కొండపై' },
    bookingNote: { en: 'Book via CRO Counter (08868-239173) or official AP Temples portal.', te: 'CRO కౌంటర్ (08868-239173) లేదా అధికారిక పోర్టల్ ద్వారా.' },
  },
  {
    name: { en: 'Prakash Sadan & Satya Niketan', te: 'ప్రకాశ్ సదన్ & సత్య నికేతన్' },
    location: { en: 'Ratnagiri Hilltop', te: 'రత్నగిరి కొండపై' },
    bookingNote: { en: 'Family rooms & pilgrim suites; verify current tariff at CRO.', te: 'కుటుంబ గదులు; ప్రస్తుత అద్దె వివరాలను CRO వద్ద తనిఖీ చేయండి.' },
  },
  {
    name: { en: 'Harihara Sadan & Vishnu Sadan', te: 'హరిహర సదన్ & విష్ణు సదన్' },
    location: { en: 'Ratnagiri Temple Precinct', te: 'ఆలయ ప్రాంగణ సమీపంలో' },
    bookingNote: { en: 'Choultries & cottages managed by Devasthanam.', te: 'దేవస్థానం నిర్వహణలోని సత్రాలు మరియు కాటేజీలు.' },
  },
];

export const DRESS_CODE_AND_ETIQUETTE = {
  dressCode: {
    en: 'Traditional, modest attire is strongly encouraged. For special sevas and Vrathams, men are advised to wear dhoti/kurta or formal trousers, and women saree, salwar kameez, or traditional half-saree.',
    te: 'సంప్రదాయ మరియు మర్యాదపూర్వకమైన వస్త్రధారణ సూచించబడుతుంది. ప్రత్యేక వ్రతాలు మరియు సేవలలో పురుషులు పంచె/కుర్తా, మహిళలు చీర లేదా సల్వార్ కమీజ్ ధరించడం శ్రేయస్కరం.',
  },
  etiquette: [
    {
      en: 'Remove footwear at designated stands before entering the temple prakaram.',
      te: 'ఆలయ ప్రాకారంలోకి ప్రవేశించే ముందు నిర్దేశిత స్టాండ్ల వద్ద పాదరక్షలు వదలండి.',
    },
    {
      en: 'Photography and mobile phone usage are strictly prohibited inside the Garbhalaya and Yantralayam.',
      te: 'గర్భాలయం మరియు యంత్రాలయం లోపల ఫోటోగ్రఫీ మరియు మొబైల్ ఫోన్ల వినియోగం నిషేధించబడింది.',
    },
    {
      en: 'Carry valid government photo ID for advance seva and accommodation check-ins.',
      te: 'ముందస్తు సేవలు మరియు వసతి చెక్-ఇన్ కోసం చెల్లుబాటు అయ్యే ప్రభుత్వ గుర్తింపు కార్డును వెంట ఉంచుకోండి.',
    },
  ],
};

export const TRAVEL_CONNECTIVITY: TravelMode[] = [
  {
    mode: 'Rail',
    title: { en: 'Annavaram Railway Station (ANV)', te: 'అన్నవరం రైల్వే స్టేషన్ (ANV)' },
    details: {
      en: 'Located on the major Howrah–Chennai mainline (~2–3 km from Ratnagiri Hill). Regular trains connect directly from Visakhapatnam (1.5–2.5 hrs), Rajahmundry (~1–1.25 hrs), and Kakinada via Samalkot.',
      te: 'హౌరా–చెన్నై ప్రధాన రైల్వే మార్గంలో (కొండ నుండి ~2–3 కి.మీ.) ఉంది. విశాఖపట్నం, రాజమండ్రి, కాకినాడ నుండి నిరంతర రైలు సదుపాయం కలదు.',
    },
    distance: '~3 km from Hill',
  },
  {
    mode: 'Air',
    title: { en: 'Rajahmundry (RJA) & Visakhapatnam (VTZ)', te: 'రాజమండ్రి (RJA) & విశాఖపట్నం (VTZ) విమానాశ్రయాలు' },
    details: {
      en: 'Rajahmundry Airport (RJA) is the nearest domestic airport (~72–75 km). Visakhapatnam International Airport (VTZ) is ~110–115 km away via NH-16.',
      te: 'సమీప దేశీయ విమానాశ్రయం రాజమండ్రి (సుమారు 72–75 కి.మీ.). అంతర్జాతీయ విమానాశ్రయం విశాఖపట్నం (సుమారు 110–115 కి.మీ.).',
    },
    distance: '72 km / 110 km',
  },
  {
    mode: 'Road',
    title: { en: 'National Highway 16 & APSRTC Buses', te: 'జాతీయ రహదారి 16 & ఏపీఎస్‌ఆర్టీసీ బస్సులు' },
    details: {
      en: 'Situated right off NH-16. Frequent APSRTC buses operate from Kakinada (~45 km), Rajahmundry (~82 km), and Visakhapatnam (~102–113 km). Ghat road and stone steps lead up Ratnagiri Hill.',
      te: 'NH-16 జాతీయ రహదారికి ఆనుకుని ఉంది. కాకినాడ (~45 కి.మీ.), రాజమండ్రి (~82 కి.మీ.), విశాఖపట్నం (~102–113 కి.మీ.) నుండి తరచుగా బస్సులు ఉన్నాయి.',
    },
    distance: 'On NH-16',
  },
];

export const VERIFIED_MAP_MARKERS: MapMarker[] = [
  {
    id: 'main-temple',
    name: { en: 'Sri Veera Venkata Satyanarayana Swamy Temple', te: 'శ్రీ సత్యనారాయణ స్వామి ప్రధాన ఆలయం' },
    category: 'Sanctum',
    lat: 17.2839,
    lng: 82.4048,
    description: {
      en: 'Main chariot-shaped temple atop Ratnagiri Hill (~300 ft elevation).',
      te: 'రత్నగిరి కొండపై రథాకృతి ప్రధాన ఆలయం.',
    },
  },
  {
    id: 'pampa-river',
    name: { en: 'Pampa River & Reservoir', te: 'పంపా నది & జలాశయం' },
    category: 'Landmark',
    lat: 17.2795,
    lng: 82.3985,
    description: {
      en: 'Sacred river flowing at the foothills of Ratnagiri; venue for Kartika Teppotsavam.',
      te: 'రత్నగిరి కొండ పాదాల వద్ద ప్రవహించే పవిత్ర పంపా నది.',
    },
  },
  {
    id: 'anv-station',
    name: { en: 'Annavaram Railway Station (ANV)', te: 'అన్నవరం రైల్వే స్టేషన్ (ANV)' },
    category: 'Transit',
    lat: 17.2812,
    lng: 82.4216,
    description: {
      en: 'Major railway station on the Howrah–Chennai line with autos and buses to the hill.',
      te: 'హౌరా–చెన్నై మార్గంలోని ప్రధాన రైల్వే స్టేషన్.',
    },
  },
];

export interface TravelMatrixRow {
  city: BilingualText;
  roadDistance: string;
  railTime: BilingualText;
  roadTime: BilingualText;
}

export const DISTANCE_MATRIX: TravelMatrixRow[] = [
  {
    city: { en: 'Kakinada (CCT / COA)', te: 'కాకినాడ (CCT / COA)' },
    roadDistance: '~45 km',
    railTime: { en: '1 – 1.5 hrs (via Samalkot / Direct)', te: '1 – 1.5 గంటలు' },
    roadTime: { en: '45 – 60 mins', te: '45 – 60 నిమిషాలు' },
  },
  {
    city: { en: 'Rajahmundry & Airport (RJY / RJA)', te: 'రాజమండ్రి & విమానాశ్రయం' },
    roadDistance: '~72–82 km',
    railTime: { en: '1 – 1.25 hrs (Direct Express)', te: '1 – 1.25 గంటలు' },
    roadTime: { en: '1.5 – 2 hrs (via NH-16)', te: '1.5 – 2 గంటలు' },
  },
  {
    city: { en: 'Visakhapatnam & Airport (VSKP / VTZ)', te: 'విశాఖపట్నం & విమానాశ్రయం' },
    roadDistance: '~102–115 km',
    railTime: { en: '1.5 – 2.5 hrs (15+ daily trains)', te: '1.5 – 2.5 గంటలు' },
    roadTime: { en: '2 – 2.5 hrs (via NH-16)', te: '2 – 2.5 గంటలు' },
  },
];
