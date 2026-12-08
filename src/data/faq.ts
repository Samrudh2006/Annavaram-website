import type { BilingualText } from '../context/LanguageContext';

export interface FAQEntry {
  id: string;
  category: 'Darshan' | 'Sevas' | 'Accommodation' | 'Travel';
  question: BilingualText;
  answer: BilingualText;
  tenglishAnswer: string;
  keywords: string[];
}

export const FAQ_LIST: FAQEntry[] = [
  {
    id: 'faq-timings',
    category: 'Darshan',
    question: {
      en: 'What are the daily darshan timings at Annavaram Temple?',
      te: 'అన్నవరం ఆలయ రోజువారీ దర్శన సమయాలు ఏమిటి?',
    },
    answer: {
      en: 'The temple opens at 3:30 AM with Suprabhata Seva and closes at 9:30 PM. Sarva Darshanam (Free) runs from 6:00 AM to 12:00 PM and 12:30 PM to 9:00 PM, with a brief midday break for Rajabhoga Mahanivedana.',
      te: 'ఆలయం ఉదయం 3:30 గంటలకు సుప్రభాత సేవతో తెరుచుకుని రాత్రి 9:30 గంటలకు మూసివేయబడుతుంది. సర్వదర్శనం ఉదయం 6:00–12:00 మరియు మధ్యాహ్నం 12:30–రాత్రి 9:00 వరకు ఉంటుంది.',
    },
    tenglishAnswer:
      'Temple roju udayam 3:30 AM ki open avuthundi mariyu night 9:30 PM ki close avuthundi. Sarva Darshanam (Free) 6:00 AM–12:00 PM mariyu 12:30 PM–9:00 PM varaku untundi (madhyahnam Rajabhoga Nivedana break tharvatha).',
    keywords: ['timing', 'time', 'open', 'close', 'darshan', 'sarva', 'hours', 'samayam', 'epudu'],
  },
  {
    id: 'faq-vratham',
    category: 'Sevas',
    question: {
      en: 'What are the timings and ticket rates for Satyanarayana Swamy Vratham?',
      te: 'శ్రీ సత్యనారాయణ స్వామి వ్రతం సమయాలు మరియు టికెట్ ధరలు ఏమిటి?',
    },
    answer: {
      en: 'In-person Vratham batches run daily from 6:00 AM to 6:00 PM (~45–60 mins per batch). Standard Samoohika Vratham is ₹300, with special/AC hall tiers at ₹1,000, ₹1,500, and ₹2,000. Paroksha (Remote) Vratham is ₹1,116 via aptemples.ap.gov.in.',
      te: 'రోజూ ఉదయం 6:00 నుండి సాయంత్రం 6:00 వరకు బ్యాచ్‌లుగా వ్రతాలు జరుగుతాయి. సామూహిక వ్రతం ₹300, ప్రత్యేక శ్రేణులు ₹1,000 / ₹1,500 / ₹2,000. పరోక్ష వ్రతం ₹1,116 (aptemples.ap.gov.in ద్వారా).',
    },
    tenglishAnswer:
      'Satyanarayana Vratham roju 6:00 AM nundi 6:00 PM varaku batches lo jaruguthundi. Standard ticket ₹300, special/AC halls ₹1,000 / ₹1,500 / ₹2,000. Meeru ralekapothe Paroksha Vratham ₹1,116 ki aptemples.ap.gov.in lo book cheyochu.',
    keywords: ['vratham', 'vratam', 'price', 'rate', 'ticket', 'paroksha', '300', '1116', 'seva'],
  },
  {
    id: 'faq-seegra',
    category: 'Darshan',
    question: {
      en: 'How does Seegra / Pradakshina Darshanam work?',
      te: 'శీఘ్ర / ప్రదక్షిణ దర్శనం వివరాలు ఏమిటి?',
    },
    answer: {
      en: 'Seegra and Pradakshina Darshanam queues operate from 6:00 AM to 12:30 PM and 1:00 PM to 9:00 PM. Ticket rates range between ₹25 and ₹300 depending on the specific queue tier; please confirm the exact active tier at the temple counter or aptemples.ap.gov.in.',
      te: 'శీఘ్ర మరియు ప్రదక్షిణ దర్శనాలు ఉదయం 6:00–12:30 మరియు మధ్యాహ్నం 1:00–రాత్రి 9:00 వరకు ఉంటాయి. టికెట్ ధర ₹25 నుండి ₹300 వరకు శ్రేణిని బట్టి ఉంటుంది.',
    },
    tenglishAnswer:
      'Seegra / Pradakshina Darshanam 6:00 AM–12:30 PM & 1:00 PM–9:00 PM untundi. Queue tier batti ₹25 nundi ₹300 varaku untayi. Exact ticket official counter lo leda aptemples.ap.gov.in lo check cheyandi.',
    keywords: ['seegra', 'quick', 'pradakshina', 'vip', 'special', 'antaralayam', '25', '300'],
  },
  {
    id: 'faq-accommodation',
    category: 'Accommodation',
    question: {
      en: 'How can I book rooms or cottages atop Ratnagiri Hill?',
      te: 'రత్నగిరి కొండపై గదులు లేదా కాటేజీలు ఎలా బుక్ చేసుకోవాలి?',
    },
    answer: {
      en: 'Devasthanam manages guest houses including Sri Satyadeva Guest House, Prakash Sadan, Satya Niketan, Harihara Sadan, and Vishnu Sadan. Book via the Central Reservation Office (CRO: 08868-239173) or the official AP Endowments portal.',
      te: 'శ్రీ సత్యదేవ అతిథి గృహం, ప్రకాశ్ సదన్, సత్య నికేతన్, హరిహర సదన్, విష్ణు సదన్ వంటి వసతి గృహాలను CRO (08868-239173) లేదా ఏపీ ఎండోమెంట్స్ పోర్టల్ ద్వారా బుక్ చేసుకోవచ్చు.',
    },
    tenglishAnswer:
      'Ratnagiri hill paina Sri Satyadeva Guest House, Prakash Sadan, Satya Niketan, Harihara Sadan lanti rooms unnayi. Booking kosam CRO phone 08868-239173 ki call cheyandi leda aptemples.ap.gov.in lo chudandi.',
    keywords: ['room', 'stay', 'hotel', 'cottage', 'accommodation', 'guest house', 'cro', 'vasathi'],
  },
  {
    id: 'faq-travel',
    category: 'Travel',
    question: {
      en: 'What are the nearest railway station and airports to Annavaram?',
      te: 'అన్నవరానికి సమీప రైల్వే స్టేషన్ మరియు విమానాశ్రయాలు ఏవి?',
    },
    answer: {
      en: 'Annavaram Railway Station (ANV) is ~2–3 km from the hill on the Howrah–Chennai line. Rajahmundry Airport (RJA) is ~72–75 km away, and Visakhapatnam International Airport (VTZ) is ~110–115 km away via NH-16.',
      te: 'అన్నవరం రైల్వే స్టేషన్ (ANV) కొండ నుండి ~2–3 కి.మీ. దూరంలో ఉంది. రాజమండ్రి విమానాశ్రయం ~72–75 కి.మీ. మరియు విశాఖపట్నం విమానాశ్రయం ~110–115 కి.మీ. దూరంలో ఉన్నాయి.',
    },
    tenglishAnswer:
      'Annavaram Railway Station (ANV) hill nundi just 2–3 km dooram lo undi. Nearest airport Rajahmundry (RJA ~72–75 km) mariyu Visakhapatnam (VTZ ~110–115 km) via NH-16.',
    keywords: ['train', 'railway', 'airport', 'bus', 'reach', 'distance', 'kakinada', 'rajahmundry', 'vizag'],
  },
  {
    id: 'faq-prasadam',
    category: 'Sevas',
    question: {
      en: 'What is special about Annavaram Godhuma Ravva Prasadam?',
      te: 'అన్నవరం గోధుమ రవ్వ ప్రసాదం విశిష్టత ఏమిటి?',
    },
    answer: {
      en: 'Annavaram is renowned for its aromatic Godhuma Ravva (red broken wheat) Prasadam cooked with jaggery, pure ghee, cardamom, and dry fruits, offered as Naivedyam to the Lord.',
      te: 'ఎర్ర గోధుమ రవ్వ, బెల్లం, స్వచ్ఛమైన నెయ్యి, యాలకులు మరియు డ్రై ఫ్రూట్స్‌తో తయారయ్యే అన్నవరం ప్రసాదం స్వామివారికి నివేదించబడే విశిష్ట ప్రసాదం.',
    },
    tenglishAnswer:
      'Annavaram Godhuma Ravva Prasadam chala famous — red broken wheat, bellam (jaggery), pure ghee mariyu cardamom tho chestharu.',
    keywords: ['prasadam', 'prasad', 'godhuma', 'ravva', 'halwa', 'sweet'],
  },
];
