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
    name: { en: 'Prakash Sadan & Satya Niketan', te: 'ప్రకాశ్ సదన్ & సత్య నికేతన్' },
    location: { en: 'Ratnagiri Hilltop', te: 'రత్నగిరి కొండపై' },
    bookingNote: { en: 'Family rooms & pilgrim suites; see the official tariff below.', te: 'కుటుంబ గదులు; ప్రస్తుత అద్దె వివరాలను దిగువ అధికారిక జాబితాలో తనిఖీ చేయండి.' },
  },
  {
    name: { en: 'Hari Hara Sadan & Siva Sadan', te: 'హరిహర సదన్ & శివ సదన్' },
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
      en: 'Located on the major Howrah–Chennai mainline, about 3 km (two miles) from Ratnagiri Hill, as the official How to Reach page says. Trains connect from Visakhapatnam, Rajahmundry and Kakinada via Samalkot; the Devasthanam does not publish journey times.',
      te: 'హౌరా–చెన్నై ప్రధాన రైల్వే మార్గంలో, కొండ నుండి సుమారు 3 కి.మీ. (రెండు మైళ్లు) దూరంలో ఉంది (అధికారిక How to Reach పేజీ). విశాఖపట్నం, రాజమండ్రి, కాకినాడ (సామర్లకోట మీదుగా) నుండి రైళ్లు ఉన్నాయి; ప్రయాణ సమయం దేవస్థానం ప్రచురించలేదు.',
    },
    distance: '~3 km from Hill',
  },
  {
    mode: 'Air',
    title: { en: 'Rajahmundry (RJA) & Visakhapatnam (VTZ)', te: 'రాజమండ్రి (RJA) & విశాఖపట్నం (VTZ) విమానాశ్రయాలు' },
    details: {
      en: 'Rajahmundry Airport (RJA) is the nearest, about 1 hr by road; Visakhapatnam Airport (VTZ) is about 2 hrs by road, as the official How to Reach page says. Airport road distances are not published by the Devasthanam.',
      te: 'సమీప విమానాశ్రయం రాజమండ్రి (RJA), రోడ్డు మార్గంలో సుమారు 1 గంట; విశాఖపట్నం (VTZ) సుమారు 2 గంటలు (అధికారిక How to Reach పేజీ). విమానాశ్రయాల రోడ్డు దూరం దేవస్థానం ప్రచురించలేదు.',
    },
    distance: '1 hr / 2 hrs by road',
  },
  {
    mode: 'Road',
    title: { en: 'National Highway 16 & APSRTC Buses', te: 'జాతీయ రహదారి 16 & ఏపీఎస్‌ఆర్టీసీ బస్సులు' },
    details: {
      en: 'Situated right off NH-16 between Kathipudi and Tuni. Frequent APSRTC buses operate from Kakinada (~50–51 km), Rajahmundry (~72–80 km; the two official pages differ) and Visakhapatnam (~120 km). Ghat road and stone steps lead up Ratnagiri Hill.',
      te: 'కఠిపూడి, తుని మధ్య NH-16 కి ఆనుకుని ఉంది. కాకినాడ (~50–51 కి.మీ.), రాజమండ్రి (~72–80 కి.మీ.; అధికారిక పేజీలు భిన్నంగా ఉన్నాయి), విశాఖపట్నం (~120 కి.మీ.) నుండి తరచుగా బస్సులు ఉన్నాయి.',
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
  {
    id: 'vana-durga',
    name: { en: 'Sri Vana Durga Ammavaru Temple', te: 'శ్రీ వనదుర్గా అమ్మవారి ఆలయం' },
    category: 'Landmark',
    lat: 17.28234,
    lng: 82.40383,
    description: {
      en: 'Shrine of Goddess Vana Durga on the way up Ratnagiri; special alankarams during Devi Navaratri.',
      te: 'రత్నగిరి మార్గంలోని శ్రీ వనదుర్గా అమ్మవారి ఆలయం; శరన్నవరాత్రుల్లో విశేష అలంకారాలు.',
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
    roadDistance: '~50–51 km',
    railTime: { en: '~1 – 1.5 hrs — estimate, check before you travel', te: '~1 – 1.5 గంటలు — అంచనా, ప్రయాణానికి ముందు నిర్ధారించుకోండి' },
    roadTime: { en: '~45 – 60 mins — estimate, check before you travel', te: '~45 – 60 నిమిషాలు — అంచనా, ప్రయాణానికి ముందు నిర్ధారించుకోండి' },
  },
  {
    city: { en: 'Rajahmundry & Airport (RJY / RJA)', te: 'రాజమండ్రి & విమానాశ్రయం' },
    roadDistance: '~72–80 km',
    railTime: { en: '~1 – 1.25 hrs — estimate, check before you travel', te: '~1 – 1.25 గంటలు — అంచనా, ప్రయాణానికి ముందు నిర్ధారించుకోండి' },
    roadTime: { en: '~1.5 – 2 hrs — estimate, check before you travel', te: '~1.5 – 2 గంటలు — అంచనా, ప్రయాణానికి ముందు నిర్ధారించుకోండి' },
  },
  {
    city: { en: 'Visakhapatnam & Airport (VSKP / VTZ)', te: 'విశాఖపట్నం & విమానాశ్రయం' },
    roadDistance: '~120 km',
    railTime: { en: '~1.5 – 2.5 hrs — estimate, check before you travel', te: '~1.5 – 2.5 గంటలు — అంచనా, ప్రయాణానికి ముందు నిర్ధారించుకోండి' },
    roadTime: { en: '~2 – 2.5 hrs — estimate, check before you travel', te: '~2 – 2.5 గంటలు — అంచనా, ప్రయాణానికి ముందు నిర్ధారించుకోండి' },
  },
];

export interface NearbySpot {
  name: BilingualText;
  description: BilingualText;
}

// Nearby spots and in-complex facilities; all from this site's verified data (src/data).
export const NEARBY_SPOTS: NearbySpot[] = [
  {
    name: { en: 'Sri Vana Durga Ammavaru Temple', te: 'శ్రీ వనదుర్గా అమ్మవారి ఆలయం' },
    description: {
      en: 'Shrine of Goddess Vana Durga on the path up Ratnagiri (shown on the map); special alankarams and Kumkumarchana during Sarannavarathrulu.',
      te: 'రత్నగిరి మార్గంలోని అమ్మవారి ఆలయం (మ్యాప్‌లో చూపబడింది); శరన్నవరాత్రుల్లో విశేష అలంకారాలు, కుంకుమార్చనలు.',
    },
  },
  {
    name: { en: 'Sri Gokulam (Temple Goshala)', te: 'శ్రీ గోకులం (గోశాల)' },
    description: {
      en: 'Northeast of the main temple; shelters diverse cow breeds around Lord Gopala Krishna. Gopooja ₹116 per person.',
      te: 'ప్రధాన ఆలయానికి ఈశాన్యంలో ఉన్న గోశాల; శ్రీ గోపాలకృష్ణ స్వామి సన్నిధిలో గోపూజ ₹116.',
    },
  },
  {
    name: { en: 'Needa Gadiyaram (1943 Sundial)', te: 'నీడ గడియారం (1943)' },
    description: {
      en: 'Historic marble sundial in the temple courtyard, refined around 1943, that tells local solar time by shadow.',
      te: 'ఆలయ ప్రాంగణంలోని చారిత్రక పాలరాతి నీడ గడియారం; సూర్యుని నీడతో సమయం చూపుతుంది.',
    },
  },
  {
    name: { en: 'Yantralayam', te: 'యంత్రాలయం' },
    description: {
      en: 'Ground level beneath the main Garbhalaya, with the Srimathripathvibhutiti Vykunta Maha Narayana Yantra and Panchayatana deities. Entry ₹50 (official Darshan page).',
      te: 'ప్రధాన గర్భాలయానికి దిగువ అంతస్తులో శ్రీమత్త్రిపాద్విభూతి వైకుంఠ మహా నారాయణ యంత్రం. ప్రవేశం ₹50.',
    },
  },
  {
    name: { en: 'Pampa River & Reservoir', te: 'పంపా నది & జలాశయం' },
    description: {
      en: 'Sacred river at the foothills (shown on the map); venue of the Kartika Masam Teppotsavam boat festival.',
      te: 'కొండ పాదాల వద్ద ప్రవహించే పవిత్ర నది (మ్యాప్‌లో చూపబడింది); కార్తీక మాస తెప్పోత్సవ స్థలం.',
    },
  },
  {
    name: { en: 'Kesakandana Shala, Lockers & Canteen', te: 'కేశఖండన శాల, లాకర్లు & భోజనశాల' },
    description: {
      en: 'Hilltop tonsure hall, luggage lockers for day visitors, and the pilgrim canteen near the main complex.',
      te: 'కొండపై కేశఖండన శాల, పగటి సందర్శకుల లాకర్లు మరియు యాత్రికుల భోజనశాల.',
    },
  },
];

export interface AccessTip {
  title: BilingualText;
  detail: BilingualText;
}

// Senior-citizen and accessibility guidance; every point from this site's verified data.
export const SENIOR_ACCESS_TIPS: AccessTip[] = [
  {
    title: { en: 'Skip the steps, take the Ghat Road', te: 'మెట్లకు బదులు ఘట్ రోడ్' },
    detail: {
      en: 'Vehicles can drive right up Ratnagiri Hill via the Ghat Road, so the long stone steps are optional.',
      te: 'ఘట్ రోడ్ ద్వారా వాహనాలు నేరుగా కొండపైకి వెళ్తాయి; రాతి మెట్లు ఎక్కాల్సిన అవసరం లేదు.',
    },
  },
  {
    title: { en: 'Free shuttle from the station', te: 'స్టేషన్ నుండి ఉచిత బస్సు' },
    detail: {
      en: 'Devasthanam shuttle buses run from Annavaram station (ANV) to the hilltop for every train, so there is no climb from the station side either.',
      te: 'ప్రతి రైలుకు అనుగుణంగా అన్నవరం స్టేషన్ నుండి కొండపైకి దేవస్థానం బస్సులు ఉంటాయి.',
    },
  },
  {
    title: { en: 'Shorter queue with Seegra Darshan', te: 'శీఘ్ర దర్శనంతో చిన్న క్యూ' },
    detail: {
      en: 'Seegra Darshanam (₹200, includes 150g prasadam) is the expedited queue for pilgrims with limited waiting time, as the official Darshan page describes.',
      te: 'శీఘ్ర దర్శనం (₹200, 150 గ్రా. ప్రసాదంతో) తక్కువ నిరీక్షణ సమయం ఉన్న భక్తులకు అనుకూలమైన క్యూ.',
    },
  },
  {
    title: { en: 'Plan around the midday break', te: 'మధ్యాహ్న విరామాన్ని గమనించండి' },
    detail: {
      en: 'Darshan pauses around midday (about 12:00–1:00 PM depending on the official page), a natural window to rest. Free Nitya Annadanam meals are served daily on the hill.',
      te: 'మధ్యాహ్నం సుమారు 12:00–1:00 మధ్య దర్శనం విరామం, విశ్రాంతికి అనుకూలమైన సమయం. కొండపై రోజూ ఉచిత నిత్యాన్నదానం జరుగుతుంది.',
    },
  },
  {
    title: { en: 'Free dispensary on the hill', te: 'కొండపై ఉచిత డిస్పెన్సరీ' },
    detail: {
      en: 'The Sri Satya Deva Free Dispensary provides free medicines, and a 40-bedded nature cure hospital serves pilgrims.',
      te: 'శ్రీ సత్యదేవ ఉచిత డిస్పెన్సరీలో ఉచిత మందులు దొరుకుతాయి; 40 పడకల ప్రకృతి చికిత్సా ఆసుపత్రి కూడా ఉంది.',
    },
  },
  {
    title: { en: 'Store bags in the lockers', te: 'సామాన్లు లాకర్లలో ఉంచండి' },
    detail: {
      en: 'Lockers are available for day visitors to keep luggage, so you need not carry bags through the queue.',
      te: 'పగటి సందర్శకుల కోసం లాకర్లు ఉన్నాయి; క్యూలో భారమైన సామాన్లు మోయాల్సిన అవసరం లేదు.',
    },
  },
  {
    title: { en: 'Call ahead for help', te: 'సహాయం కోసం ముందుగా కాల్ చేయండి' },
    detail: {
      en: 'For accommodation or darshan assistance, or any special help for elderly pilgrims, call the Central Information Center (+91-8868-239999) or General Enquiry (08868-238121 / 238125 / 238163) before you travel.',
      te: 'వసతి లేదా దర్శన సహాయం, లేదా వృద్ధ యాత్రికులకు ప్రత్యేక సహాయం కోసం సెంట్రల్ ఇన్ఫర్మేషన్ సెంటర్ (+91-8868-239999) లేదా సాధారణ విచారణ (08868-238121 / 238125 / 238163) కు ముందుగా కాల్ చేయండి.',
    },
  },
  {
    title: { en: 'Use this site’s accessibility panel', te: 'ఈ సైట్ యాక్సెసిబిలిటీ ప్యానెల్ వాడండి' },
    detail: {
      en: 'The small ॐ button (bottom-left on every page) offers larger text, high contrast and reduced motion.',
      te: 'ప్రతి పేజీలో దిగువ ఎడమవైపు ఉన్న చిన్న ॐ బటన్ ద్వారా పెద్ద అక్షరాలు, హై కాంట్రాస్ట్, తగ్గించిన కదలికలు అందుబాటులో ఉన్నాయి.',
    },
  },
];
