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
      en: 'The temple opens at 3:30 AM with Suprabhata Seva and the doors close at 9:00 PM, as the official Sevas page lists. Sarva Darshanam (free) midday timing differs between two official pages: the Darshan page says 6:00 AM to 12:30 PM and 1:00 PM to 9:00 PM, the Sevas page says 6:00 AM to 12:00 PM and 12:30 PM to 9:00 PM. Confirm at the temple.',
      te: 'ఆలయం ఉదయం 3:30 గంటలకు సుప్రభాత సేవతో తెరుచుకుని రాత్రి 9:00 గంటలకు మూసివేయబడుతుంది. సర్వదర్శనం ఉదయం 6:00–12:00 మరియు మధ్యాహ్నం 12:30–రాత్రి 9:00 వరకు ఉంటుంది.',
    },
    tenglishAnswer:
      'Temple roju udayam 3:30 AM ki open avuthundi, night 9:00 PM ki doors close (official Sevas page). Sarva Darshanam (Free) madhyahnam timing rendu official pages lo bhinnam ga undi: Darshan page 6:00 AM–12:30 PM & 1:00 PM–9:00 PM, Sevas page 6:00 AM–12:00 PM & 12:30 PM–9:00 PM. Temple daggara confirm cheskondi.',
    keywords: ['timing', 'time', 'open', 'close', 'hours', 'samayam', 'epudu', 'rajabhoga', 'today', 'sunday', 'holiday', 'morning', 'evening'],
  },
  {
    id: 'faq-sarva-darshan',
    category: 'Darshan',
    question: {
      en: 'Is Sarva Darshanam free and how do I enter?',
      te: 'సర్వదర్శనం ఉచితమా మరియు ఎలా ప్రవేశించాలి?',
    },
    answer: {
      en: 'Yes, Sarva Darshanam is free for all devotees (₹0) via the main queue complex atop Ratnagiri Hill. For exact midday timing see the answer above and the official Darshan page.',
      te: 'అవును, సర్వదర్శనం పూర్తిగా ఉచితం (₹0). ఉదయం 6:00–12:00 మరియు మధ్యాహ్నం 12:30–రాత్రి 9:00 వరకు రత్నగిరి ప్రధాన క్యూ ద్వారా ప్రవేశించవచ్చు.',
    },
    tenglishAnswer:
      'Avunu, Sarva Darshanam completely free (₹0). Ratnagiri hill paina main queue complex nundi vellochu. Exact madhyahnam timing kosam paina answer, official Darshan page chudandi.',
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
      en: 'The official Darshan page lists Seegra Darshanam at ₹200 (with 150g Bhangi Prasadam), Pradakshina Darshanam at ₹300 and Yantralayam at ₹50, all from 6:00 AM to 12:30 PM and 1:00 PM to 9:00 PM. Confirm at the temple counter or on the official page.',
      te: 'శీఘ్ర మరియు ప్రదక్షిణ దర్శనాలు ఉదయం 6:00–12:30 మరియు మధ్యాహ్నం 1:00–రాత్రి 9:00 వరకు ఉంటాయి. అధికారిక దర్శన పేజీ ప్రకారం శీఘ్ర దర్శనం ₹200 (150 గ్రా. ప్రసాదంతో), ప్రదక్షిణ దర్శనం ₹300, యంత్రాలయం ₹50. కౌంటర్ వద్ద లేదా అధికారిక పేజీలో నిర్ధారించుకోండి.',
    },
    tenglishAnswer:
      'Official Darshan page prakaram: Seegra Darshanam ₹200 (150g Bhangi Prasadam), Pradakshina Darshanam ₹300, Yantralayam ₹50; timings 6:00 AM–12:30 PM & 1:00 PM–9:00 PM. Counter lo leda official page lo confirm cheyandi.',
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
      en: 'In-person Vratham batches run daily from 6:00 AM to 6:00 PM (around 1 hour per batch). The official Sevas page lists Vratham at ₹300, Special Vratham at ₹1,000 and Visista Vratham at ₹1,500. Paroksha (Remote) Vratham is ₹1,116 via aptemples.ap.gov.in.',
      te: 'రోజూ ఉదయం 6:00 నుండి సాయంత్రం 6:00 వరకు బ్యాచ్‌లుగా వ్రతాలు జరుగుతాయి. అధికారిక సేవల పేజీ ప్రకారం వ్రతం ₹300, స్పెషల్ వ్రతం ₹1,000, విశిష్ట వ్రతం ₹1,500. పరోక్ష వ్రతం ₹1,116 (aptemples.ap.gov.in ద్వారా).',
    },
    tenglishAnswer:
      'Satyanarayana Vratham roju 6:00 AM nundi 6:00 PM varaku batches lo jaruguthundi. Official Sevas page prakaram: Vratham ₹300, Special ₹1,000, Visista ₹1,500. Meeru ralekapothe Paroksha Vratham ₹1,116 ki aptemples.ap.gov.in lo book cheyochu.',
    keywords: ['vratham', 'vratam', 'price', 'rate', 'ticket', 'paroksha', '300', '1116', 'seva', 'satyanarayana', 'pooja', 'online'],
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
      en: 'Installed on a marble block in the temple courtyard, the historic Sundial (Needa Gadiyaram) measures local solar time by shadow alignment. The 1943 refinement date is not in the Devasthanam published history.',
      te: 'ఆలయ ప్రాంగణంలో పాలరాతి పీఠంపై ఉన్న నీడ గడియారం సూర్యుని నీడ ఆధారంగా సమయాన్ని చూపుతుంది. 1943 శుద్ధీకరణ తేదీ దేవస్థానం ప్రచురిత చరిత్రలో లేదు.',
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
      en: 'Devasthanam manages guest houses and cottages on the hill, including Sri Seetha Rama Choultry, Centenary Cottages, Prakash Sadan, Hari Hara Sadan, Siva Sadan and Satya Niketan. Call the Central Information Center (+91-8868-239999) or book on the official AP Temples portal.',
      te: 'శ్రీ సీతారామ సత్రం, సెంటినరీ కాటేజీలు, ప్రకాశ్ సదన్, హరిహర సదన్, శివ సదన్, సత్య నికేతన్ వంటి వసతి గృహాలను సెంట్రల్ ఇన్ఫర్మేషన్ సెంటర్ (+91-8868-239999) ద్వారా లేదా అధికారిక AP Temples పోర్టల్ ద్వారా బుక్ చేసుకోవచ్చు.',
    },
    tenglishAnswer:
      'Ratnagiri hill paina Seetha Rama Choultry, Centenary Cottages, Prakash Sadan, Hari Hara Sadan, Siva Sadan, Satya Niketan lanti rooms unnayi. Booking kosam Central Information Center +91-8868-239999 ki call cheyandi leda aptemples.ap.gov.in lo chudandi.',
    keywords: ['room', 'stay', 'hotel', 'cottage', 'cottages', 'choultry', 'accommodation', 'guest house', 'cro', 'vasathi', 'tariff', 'rent'],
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
    keywords: ['dress', 'clothes', 'etiquette', 'rules', 'mobile', 'camera', 'photo', 'footwear', 'shorts', 'jeans', 'dhoti', 'pant', 'lungi', 'wear'],
  },
  {
    id: 'faq-travel',
    category: 'Travel',
    question: {
      en: 'What are the nearest railway station and airports to Annavaram?',
      te: 'అన్నవరానికి సమీప రైల్వే స్టేషన్ మరియు విమానాశ్రయాలు ఏవి?',
    },
    answer: {
      en: 'Annavaram Railway Station (ANV) is about 3 km (two miles) from the hill on the Howrah–Chennai line, as the official How to Reach page says. Rajahmundry Airport (RJA) is about 1 hr by road and Visakhapatnam Airport (VTZ) about 2 hrs; airport road distances are not published by the Devasthanam.',
      te: 'అన్నవరం రైల్వే స్టేషన్ (ANV) కొండ నుండి సుమారు 3 కి.మీ. (రెండు మైళ్లు) దూరంలో ఉంది (అధికారిక How to Reach పేజీ). రాజమండ్రి విమానాశ్రయం రోడ్డు మార్గంలో సుమారు 1 గంట, విశాఖపట్నం సుమారు 2 గంటలు; విమానాశ్రయాల రోడ్డు దూరం దేవస్థానం ప్రచురించలేదు.',
    },
    tenglishAnswer:
      'Annavaram Railway Station (ANV) hill nundi about 3 km (two miles) dooram lo undi, official How to Reach page prakaram. Rajahmundry airport (RJA) road margam lo about 1 hr, Visakhapatnam (VTZ) about 2 hrs; airport road distance Devasthanam publish cheyyaledu.',
    keywords: ['train', 'railway', 'airport', 'bus', 'reach', 'distance', 'kakinada', 'rajahmundry', 'vizag', 'anv', 'flight'],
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
    keywords: ['festival', 'kalyana', 'kartika', 'teppotsavam', 'giri', 'utsavam', 'jayanthi', 'dasara', 'brahmotsavam', 'utsav', 'crowd', 'rush', 'best time'],
  },
  {
    id: 'faq-annadanam',
    category: 'Sevas',
    question: {
      en: 'Is free food (Nitya Annadanam) available at the temple?',
      te: 'ఆలయంలో ఉచిత అన్నదానం అందుబాటులో ఉందా?',
    },
    answer: {
      en: 'Yes. The Sri Satyadeva Annaprasada Distribution Trust serves free sacred meals (Nitya Annadanam) daily to 2,500–5,000 visiting pilgrims atop Ratnagiri Hill, sustained by devotees’ contributions.',
      te: 'అవును. శ్రీ సత్యదేవ అన్నప్రసాద వితరణ ట్రస్ట్ రత్నగిరి కొండపై రోజూ 2,500–5,000 మంది భక్తులకు ఉచిత నిత్యాన్నదానం నిర్వహిస్తుంది.',
    },
    tenglishAnswer:
      'Avunu. Sri Satyadeva Annaprasada Distribution Trust roju Ratnagiri hill paina 2,500–5,000 mandi pilgrims ki free Nitya Annadanam serve chestundi.',
    keywords: ['annadanam', 'annaprasada', 'food', 'meals', 'bhojanam', 'canteen', 'lunch', 'dinner', 'free food', 'hungry'],
  },
  {
    id: 'faq-hill-shuttle',
    category: 'Travel',
    question: {
      en: 'How do I get from Annavaram railway station to the hilltop temple?',
      te: 'అన్నవరం రైల్వే స్టేషన్ నుండి కొండపై ఆలయానికి ఎలా చేరుకోవాలి?',
    },
    answer: {
      en: 'Devasthanam shuttle buses run from Annavaram station (ANV) to the hilltop for every train. Autos are also available at the station, and the Ghat Road and stone steps lead up Ratnagiri Hill.',
      te: 'ప్రతి రైలుకు అనుగుణంగా అన్నవరం స్టేషన్ (ANV) నుండి కొండపైకి దేవస్థానం బస్సులు ఉంటాయి. స్టేషన్ వద్ద ఆటోలు కూడా అందుబాటులో ఉంటాయి; ఘట్ రోడ్ మరియు మెట్ల ద్వారా కూడా కొండ ఎక్కవచ్చు.',
    },
    tenglishAnswer:
      'Prati train ki Devasthanam shuttle buses station (ANV) nundi hill top ki untayi. Autos kuda untayi. Ghat Road leda metlu kuda unnayi.',
    keywords: ['shuttle', 'uphill', 'ghat', 'steps', 'auto', 'hill', 'climb', 'metlu'],
  },
  {
    id: 'faq-contacts',
    category: 'Accommodation',
    question: {
      en: 'What are the official Annavaram Devasthanam helpline numbers?',
      te: 'అన్నవరం దేవస్థానం అధికారిక ఫోన్ నంబర్లు ఏవి?',
    },
    answer: {
      en: 'General Enquiry: 08868-238121 / 238125 / 238163 | Central Information Center: 08868-239999 | More numbers: official Contact page, annavaramdevasthanam.nic.in.',
      te: 'సాధారణ విచారణ: 08868-238121 / 238125 / 238163 | సెంట్రల్ ఇన్ఫర్మేషన్ సెంటర్: 08868-239999 | మరిన్ని నంబర్లు: అధికారిక కాంటాక్ట్ పేజీ, annavaramdevasthanam.nic.in.',
    },
    tenglishAnswer:
      'General Enquiry: 08868-238121 / 238125 | Central Information Center: 08868-239999 | More numbers: official Contact page, annavaramdevasthanam.nic.in.',
    keywords: ['phone', 'contact', 'number', 'helpline', 'call', 'pro', 'office', 'address', 'email', 'mail'],
  },
];
