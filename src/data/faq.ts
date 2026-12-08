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
    keywords: ['timing', 'time', 'open', 'close', 'hours', 'samayam', 'epudu', 'rajabhoga'],
  },
  {
    id: 'faq-sarva-darshan',
    category: 'Darshan',
    question: {
      en: 'Is Sarva Darshanam free and how do I enter?',
      te: 'సర్వదర్శనం ఉచితమా మరియు ఎలా ప్రవేశించాలి?',
    },
    answer: {
      en: 'Yes, Sarva Darshanam is completely free (₹0) for all devotees from 6:00 AM–12:00 PM and 12:30 PM–9:00 PM via the main queue complex atop Ratnagiri Hill.',
      te: 'అవును, సర్వదర్శనం పూర్తిగా ఉచితం (₹0). ఉదయం 6:00–12:00 మరియు మధ్యాహ్నం 12:30–రాత్రి 9:00 వరకు రత్నగిరి ప్రధాన క్యూ ద్వారా ప్రవేశించవచ్చు.',
    },
    tenglishAnswer:
      'Avunu, Sarva Darshanam completely free (₹0). Ratnagiri hill paina main queue complex nundi 6:00 AM–12:00 PM & 12:30 PM–9:00 PM vellochu.',
    keywords: ['sarva', 'free', 'uchitam', 'queue', 'darshan'],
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
    id: 'faq-yantralayam',
    category: 'Darshan',
    question: {
      en: 'What is Yantralayam at Annavaram Temple?',
      te: 'అన్నవరం ఆలయంలోని యంత్రాలయం విశిష్టత ఏమిటి?',
    },
    answer: {
      en: 'Located on the ground level beneath the main Garbhalaya, Yantralayam houses the sacred Srimathripathvibhutiti Vykunta Maha Narayana Yantra flanked by Panchayatana deities: Ganapathi, Surya, Bala Tripurasundari, Satyanarayana Swamy, and Maheshwara.',
      te: 'ప్రధాన గర్భాలయానికి దిగువన ఉన్న యంత్రాలయంలో శ్రీమత్త్రిపాద్విభూతి వైకుంఠ మహా నారాయణ యంత్రం మరియు పంచాయతన దేవతలు కొలువై ఉన్నారు.',
    },
    tenglishAnswer:
      'Main Garbhalaya kindha ground floor lo Yantralayam untundi. Akkada Srimathripathvibhutiti Vykunta Maha Narayana Yantra mariyu Panchayatana deities darshanam chesukovachu.',
    keywords: ['yantralayam', 'yantra', 'panchayatana', 'ground', 'lower', 'shiva', 'trimurti'],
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
    id: 'faq-nitya-kalyanam',
    category: 'Sevas',
    question: {
      en: 'When are Suprabhata Seva, Nitya Kalyanam, and Ekanta Seva held?',
      te: 'సుప్రభాత సేవ, నిత్య కల్యాణం మరియు ఏకాంత సేవ ఎప్పుడు జరుగుతాయి?',
    },
    answer: {
      en: 'Suprabhata Seva begins at 3:30 AM (followed by Abhishekam & Archana 4:00–5:15 AM). Sri Vari Nitya Kalyanam is performed daily at 9:30 AM, and Sri Ammavarla Ekanta Seva runs from 8:30 PM to 9:00 PM.',
      te: 'సుప్రభాత సేవ ఉదయం 3:30కు, అభిషేకం 4:00–5:15కు, శ్రీ వారి నిత్య కల్యాణం ఉదయం 9:30కు మరియు ఏకాంత సేవ రాత్రి 8:30–9:00కు జరుగుతాయి.',
    },
    tenglishAnswer:
      'Suprabhata Seva udayam 3:30 AM ki, Abhishekam 4:00–5:15 AM, Sri Vari Nitya Kalyanam roju 9:30 AM ki, mariyu Ekanta Seva night 8:30–9:00 PM ki jaruguthayi.',
    keywords: ['kalyanam', 'suprabhata', 'abhishekam', 'ekanta', 'nitya', 'homam', 'ayushya'],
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
    keywords: ['prasadam', 'prasad', 'godhuma', 'ravva', 'halwa', 'sweet', 'naivedyam'],
  },
  {
    id: 'faq-sundial',
    category: 'Darshan',
    question: {
      en: 'What is the historic Sundial (Needa Gadiyaram) at Annavaram?',
      te: 'అన్నవరంలోని చారిత్రక నీడ గడియారం గురించి తెలపండి?',
    },
    answer: {
      en: 'Installed on a marble block in the temple courtyard, the historic Sundial (Needa Gadiyaram) measures local solar time by shadow alignment; its astronomical calculations were refined around 1943.',
      te: 'ఆలయ ప్రాంగణంలో పాలరాతి పీఠంపై ఉన్న నీడ గడియారం సూర్యుని నీడ ఆధారంగా సమయాన్ని చూపుతుంది; 1943 ప్రాంతంలో దీని ఖగోళ గణనలు శుద్ధీకరించబడ్డాయి.',
    },
    tenglishAnswer:
      'Temple courtyard lo marble Sundial (Needa Gadiyaram) undi — 1943 lo calibrate chesina astronomical clock idi, sun shadow tho exact time chupisthundi.',
    keywords: ['sundial', 'needa', 'gadiyaram', 'clock', '1943', 'history', '1891', 'chariot'],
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
    id: 'faq-dress-code',
    category: 'Accommodation',
    question: {
      en: 'Is there a dress code or temple etiquette to follow?',
      te: 'ఆలయంలో వస్త్రధారణ మరియు నియమాలు ఏమిటి?',
    },
    answer: {
      en: 'Traditional, modest attire is strongly encouraged (dhoti/kurta or formal wear for men; saree or salwar kameez for women). Footwear must be left at designated stands, and photography/phones are prohibited inside the Garbhalaya and Yantralayam.',
      te: 'సంప్రదాయ వస్త్రధారణ (పురుషులు పంచె/కుర్తా, మహిళలు చీర/సల్వార్ కమీజ్) సూచించబడుతుంది. గర్భాలయం మరియు యంత్రాలయంలో ఫోటోగ్రఫీ మరియు మొబైల్ ఫోన్లు అనుమతించబడవు.',
    },
    tenglishAnswer:
      'Traditional dress (dhoti/kurta, saree/salwar) best. Garbhalaya mariyu Yantralayam lopala mobile phones & cameras strictly prohibited.',
    keywords: ['dress', 'clothes', 'etiquette', 'rules', 'mobile', 'camera', 'photo', 'footwear'],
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
    keywords: ['train', 'railway', 'airport', 'bus', 'reach', 'distance', 'kakinada', 'rajahmundry', 'vizag', 'anv'],
  },
  {
    id: 'faq-festivals',
    category: 'Sevas',
    question: {
      en: 'What are the major annual festivals at Annavaram?',
      te: 'అన్నవరంలో జరిగే ప్రధాన వార్షిక ఉత్సవాలు ఏవి?',
    },
    answer: {
      en: 'Major festivals include Sri Swamyvari Kalyana Mahotsavam (Vaishakha Masam, 5–7 days), Kartika Masam Pampa Teppotsavam & Giri Pradakshina, Sri Jayanthi (Sravana Suddha Vidiya), Sarannavarathrulu, Sri Rama Navami, and Maha Shivaratri.',
      te: 'వైశాఖ కల్యాణ మహోత్సవం, కార్తీక మాస పంపా నది తెప్పోత్సవం & గిరిప్రదక్షిణ, శ్రీ జయంతి, శరన్నవరాత్రులు, శ్రీరామ నవమి మరియు మహాశివరాత్రి ప్రధాన ఉత్సవాలు.',
    },
    tenglishAnswer:
      'Vaishakha lo 5–7 days Kalyana Mahotsavam, Kartika Masam lo Pampa Teppotsavam & Giri Pradakshina, Sri Jayanthi, Dasara Navaratrulu main festivals.',
    keywords: ['festival', 'kalyana', 'kartika', 'teppotsavam', 'giri', 'utsavam', 'jayanthi', 'dasara'],
  },
  {
    id: 'faq-contacts',
    category: 'Accommodation',
    question: {
      en: 'What are the official Annavaram Devasthanam helpline numbers?',
      te: 'అన్నవరం దేవస్థానం అధికారిక ఫోన్ నంబర్లు ఏవి?',
    },
    answer: {
      en: 'General Enquiry: 08868-238121 / 238125 / 238163 | CRO Accommodation: 08868-239173 | PRO / Info Centre: 08868-239119 | Vrathams Section: 08868-239111.',
      te: 'సాధారణ విచారణ: 08868-238121 / 238125 / 238163 | CRO వసతి: 08868-239173 | PRO: 08868-239119 | వ్రతాల విభాగం: 08868-239111.',
    },
    tenglishAnswer:
      'General Enquiry: 08868-238121 / 238125 | CRO Rooms: 08868-239173 | PRO Info: 08868-239119 | Vrathams: 08868-239111.',
    keywords: ['phone', 'contact', 'number', 'helpline', 'call', 'pro', 'office', 'address'],
  },
];
