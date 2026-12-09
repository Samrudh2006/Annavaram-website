import { OFFICIAL_PORTALS, VERIFICATION_DATE } from './officialLinks';

export const ANNADANAM_INFO = {
  trustName: {
    en: 'Sri Satyadeva Annaprasada Distribution Trust (Nitya Annadanam)',
    te: 'శ్రీ సత్యదేవ అన్నప్రసాద వితరణ ట్రస్ట్ (నిత్యాన్నదానం)',
  },
  description: {
    en: 'Serving free sacred meals daily to 2,500–5,000 visiting pilgrims atop Ratnagiri Hill in the spirit of "Atithi Devo Bhava", sustained by devotees’ contributions to the Annadanam Trust.',
    te: '"అతిథి దేవోభవ" భావనతో ప్రతిరోజూ 2,500 నుండి 5,000 మంది భక్తులకు రత్నగిరి కొండపై ఉచిత నిత్యాన్నదానం నిర్వహించబడుతోంది.',
  },
  image: '/images/official/annadanam.webp',
  sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
  lastVerified: VERIFICATION_DATE,
};

export const SRI_GOKULAM_INFO = {
  title: { en: 'Sri Gokulam (Temple Goshala)', te: 'శ్రీ గోకులం (దేవస్థానం గోశాల)' },
  description: {
    en: 'Located northeast of the main temple, Sri Gokulam shelters diverse cow breeds around Lord Gopala Krishna. Pilgrims can visit and offer pooja by paying ₹116/-, donate cows to Sri Swamy Vari Devasthanam, or contribute toward Saswatha (permanent) Gopooja.',
    te: 'ప్రధాన ఆలయానికి ఈశాన్య దిశలో ఉన్న శ్రీ గోకులంలో వివిధ జాతుల గోవుల మధ్య శ్రీ గోపాలకృష్ణ స్వామి కొలువై ఉన్నారు. భక్తులు ₹116/- టికెట్‌తో గోపూజ నిర్వహించవచ్చు, గోదానం లేదా శాశ్వత గోపూజకు విరాళం ఇవ్వవచ్చు.',
  },
  gopoojaRate: '₹116',
  image: '/images/official/p1.webp',
  galleryImages: [
    '/images/official/p1.webp',
    '/images/official/gokulam-p2.webp',
    '/images/official/gokulam-p3.webp',
  ],
  sourceUrl: 'https://www.annavaramdevasthanam.nic.in/SideMenu/SriGokulam?Length=18',
};

export const PERMANENT_SCHEMES = [
  { name: { en: 'Nitya Annadanam Scheme', te: 'నిత్యాన్నదాన పథకం' }, amount: '₹1,000 – ₹1,00,000', periodicity: 'Once in Year' },
  { name: { en: 'Sri Swamyvari Shashwata Vratham (10 Years)', te: 'శాశ్వత వ్రతం (10 సంవత్సరాలు)' }, amount: '₹7,000', periodicity: 'Once in Year' },
  { name: { en: 'Sri Swamyvari Shashwata Kalyanam (10 Years)', te: 'శాశ్వత కల్యాణం (10 సంవత్సరాలు)' }, amount: '₹10,000', periodicity: 'Once in Year' },
  { name: { en: 'Gosamrakshana Padhakam Trust', te: 'గోసంరక్షణ పథకం' }, amount: '₹1,000 – ₹1,00,000', periodicity: 'Once in Year' },
];

export const CHARITABLE_ACTIVITIES = [
  {
    category: { en: 'Vidyadanam (Education)', te: 'విద్యాదానం' },
    items: [
      'Oriental High School (6th–10th Class · ~380 students)',
      'Sri Satya Deva Junior College (MPC, BiPC, CEC, HEC · ~550 students)',
      'Sri Satya Deva Degree College (B.Sc, B.Com, B.A · ~620 students)',
      'Smartha Agama Patashala (Vedic & Agama training)',
    ],
  },
  {
    category: { en: 'Pranadanam (Healthcare)', te: 'ప్రాణదానం (వైద్య సేవలు)' },
    items: [
      'Sri Satya Deva Free Dispensary with free medicines',
      'Sahaja Yoga Nature Cure Hospital (40-bedded naturopathy & yoga facility)',
    ],
  },
];

export const OFFICIAL_BUS_SCHEDULES = [
  {
    route: { en: 'Annavaram Uphills ↔ Railway Station (ANV)', te: 'అన్నవరం కొండ ↔ రైల్వే స్టేషన్' },
    timing: { en: 'Frequent Devasthanam shuttle buses for every train', te: 'ప్రతి రైలుకు అనుగుణంగా దేవస్థానం బస్సులు' },
  },
  {
    route: { en: 'Annavaram Uphills → Simhachalam', te: 'అన్నవరం కొండ → సింహాచలం' },
    timing: { en: 'Daily at 7:30 AM', te: 'ప్రతిరోజూ ఉదయం 7:30 గంటలకు' },
  },
  {
    route: { en: 'Annavaram Uphills → Kotipalli', te: 'అన్నవరం కొండ → కోటిపల్లి' },
    timing: { en: 'Daily at 6:00 AM & 12:00 PM', te: 'ప్రతిరోజూ ఉదయం 6:00 & మధ్యాహ్నం 12:00' },
  },
];

export const CODE_OF_CONDUCT = {
  dos: [
    { en: 'Observe absolute silence inside the temple and chant "Om Sri SatyaDevaya Namah" to yourself.', te: 'ఆలయంలో పూర్తి నిశ్శబ్దం పాటిస్తూ "ఓం శ్రీ సత్యదేవాయ నమః" అని స్మరించండి.' },
    { en: 'Respect and promote religious sentiments among co-pilgrims.', te: 'సహ భక్తుల మతపరమైన భావాలను గౌరవించండి.' },
    { en: 'Contact any of the Annavaram Devasthanam Enquiry Offices for temple and worship information.', te: 'సమాచారం కోసం దేవస్థానం విచారణ కార్యాలయాలను సంప్రదించండి.' },
    { en: 'Perform Pradakshinam (keeping the shrine to your right) with devotion before entering.', te: 'ఆలయ ప్రవేశానికి ముందు భక్తితో ప్రదక్షిణం చేయండి.' },
    { en: 'Follow temple procedures and wait for your turn for darshan of the Lord.', te: 'ఆలయ నియమాలను పాటిస్తూ క్యూ పద్ధతిలో దర్శనం చేసుకోండి.' },
    { en: 'Deposit your offerings in the official Hundi only.', te: 'కానుకలను అధికారిక హుండీలో మాత్రమే వేయండి.' },
  ],
  donts: [
    { en: 'Do not eat non-vegetarian food or consume liquor or other intoxicants.', te: 'మాంసాహారం, మద్యం లేదా ఇతర మత్తుపదార్థాలు సేవించరాదు.' },
    { en: 'Do not wear footwear or move around in vehicles in and around the temple premises.', te: 'ఆలయ ప్రాంగణంలో పాదరక్షలు ధరించరాదు.' },
    { en: 'Do not approach touts for quick darshan or accommodation.', te: 'త్వరిత దర్శనం లేదా వసతి కోసం దళారులను ఆశ్రయించవద్దు.' },
    { en: 'Do not rush in for darshan; move calmly along the queue. Do not prostrate (Sastanga Danda Pranamam) inside the temple.', te: 'క్యూలో తొందరపడవద్దు; ఆలయం లోపల సాష్టాంగ నమస్కారం చేయరాదు.' },
    { en: 'Do not buy spurious prasadam from street vendors or throw away prasadam and teertham.', te: 'వీధి వ్యాపారుల వద్ద నకిలీ ప్రసాదాలు కొనవద్దు; ప్రసాదం, తీర్థం పారవేయవద్దు.' },
    { en: 'Do not wear helmets, caps, turbans, hats, or carry weapons inside the temple premises.', te: 'హెల్మెట్లు, టోపీలు, తలపాగాలు లేదా ఆయుధాలతో ఆలయంలోకి రాకూడదు.' },
    { en: 'Do not sit with your back facing the Deity, pay obeisance with one hand, quarrel, or sleep in the temple premises.', te: 'స్వామివారి వైపు వీపు చూపుతూ కూర్చోవద్దు, ఒంటిచేతితో నమస్కరించవద్దు, నిద్రించవద్దు.' },
  ],
};

export const OFFICIAL_BANK_DONATION = {
  scheme: 'Satya Deva Donations Scheme',
  bank: 'State Bank of India, Annavaram',
  ifsc: 'SBIN0002690',
  accountNo: '11313336151',
  upi: 'eosvvsd@sbi',
  portalUrl: OFFICIAL_PORTALS.apTemplesBooking,
};

export const TRUST_BOARD_NOTE = {
  en: 'Administered by the Endowments Department, Government of Andhra Pradesh (Act 1987). Official Trust Board & RTI disclosures are published on annavaramdevasthanam.nic.in.',
  te: 'ఆంధ్రప్రదేశ్ ప్రభుత్వ దేవాదాయ శాఖ ఆధ్వర్యంలో నిర్వహించబడుతోంది. అధికారిక ట్రస్ట్ బోర్డు మరియు RTI వివరాలు annavaramdevasthanam.nic.in లో అందుబాటులో ఉన్నాయి.',
};

export const BHAKTI_AUDIO_ALBUMS: Array<{ title: string; tracks: string[] }> = [
  {
    title: 'Annavaram Songs',
    tracks: [
      'Idi Annavaram',
      'Annavaramlo Vedukayo',
      'Ratanala Maa Devudu Neeve',
      'Entha Chakkanidamma',
      'Gogullo Gogullo',
      'Andalolike Sundara Vadana',
      'Satyadeva Satyadeva',
      'Annavaramlo Velasina',
    ],
  },
  {
    title: 'Pancha Keerthanas',
    tracks: [
      'Duduku Gala Nanne',
      'Endaro Mahanubhavulu',
      'Jagananda Karaka',
      'Kana Kana Ruchira',
      'Sadhinchene Manasa',
    ],
  },
];

export const OFFICIAL_BANK_ACCOUNTS = [
  {
    scheme: 'Satya Deva Donations Scheme',
    bank: 'State Bank of India, Annavaram',
    ifsc: 'SBIN0002690',
    accountNo: '11313336151',
    upiOrUrl: 'eosvvsd@sbi',
  },
  {
    scheme: 'Nitya Annadanam Scheme (Min. ₹500+)',
    bank: 'Union Bank of India, Annavaram',
    ifsc: 'UBIN0800295',
    accountNo: '002910011006480',
    upiOrUrl: OFFICIAL_PORTALS.apTemplesBooking,
  },
  {
    scheme: 'Nitya Annadanam Scheme (SBI)',
    bank: 'State Bank of India, Annavaram',
    ifsc: 'SBIN0002690',
    accountNo: '11313336729',
    upiOrUrl: OFFICIAL_PORTALS.apTemplesBooking,
  },
  {
    scheme: 'Cottage Donations Scheme',
    bank: 'State Bank of India',
    ifsc: 'SBIN0021804',
    accountNo: '37460007010',
    upiOrUrl: OFFICIAL_PORTALS.apTemplesBooking,
  },
  {
    scheme: 'Gosamrakshana Scheme',
    bank: 'State Bank of India',
    ifsc: 'SBIN0002690',
    accountNo: '35271817412',
    upiOrUrl: OFFICIAL_PORTALS.apTemplesBooking,
  },
  {
    scheme: 'Diamond Crown Scheme',
    bank: 'State Bank of India',
    ifsc: 'SBIN0002690',
    accountNo: '35271817412',
    upiOrUrl: OFFICIAL_PORTALS.apTemplesBooking,
  },
  {
    scheme: 'E-Hundi',
    bank: 'State Bank of India, Annavaram',
    ifsc: 'SBIN0002690',
    accountNo: '11313336151',
    upiOrUrl: 'eosvvsd@sbi',
  },
  {
    scheme: 'E-Hundi (second account listed under it)',
    bank: 'Union Bank of India',
    ifsc: 'UBIN0800295',
    accountNo: '002912010000037',
    upiOrUrl: OFFICIAL_PORTALS.apTemplesBooking,
  },
  {
    scheme: 'Sri Swami Vari Abhishekam (on Makha Nakshatram day)',
    bank: 'HDFC Bank',
    ifsc: 'HDFC0004010',
    accountNo: '50100143509400',
    upiOrUrl: OFFICIAL_PORTALS.apTemplesBooking,
  },
];

export const OFFICIAL_DONATIONS_SOURCE = 'https://annavaramdevasthanam.nic.in/Home/Donations';
export const OFFICIAL_ONLINE_SERVICES_SOURCE = 'https://annavaramdevasthanam.nic.in/Home/OnlineServices';
export const OFFICIAL_ACCOMMODATION_SOURCE = 'https://annavaramdevasthanam.nic.in/SideMenu/Accommodation?Length=18';
export const OFFICIAL_ABOUT_SOURCE = 'https://annavaramdevasthanam.nic.in/Home/About';
export const OFFICIAL_VIDEO_GALLERY_SOURCE = 'https://annavaramdevasthanam.nic.in/Home/VideoGallery';

// Paroksha (online) sevas, as listed on the official Online Services page. Booking is done only on the official AP Temples portal.
export const PAROKSHA_ONLINE_SERVICES: Array<{ sl: number; name: string; rateRs: number; timing: string }> = [
  { sl: 1, name: 'Sri Swamy Vari Vratham (in absence of devotees)', rateRs: 1116, timing: 'Every day, 9:00 AM' },
  { sl: 2, name: 'Sri Swamy Vari Nitya Kalanam (in absence of devotees)', rateRs: 1500, timing: 'Every day, 9:00 AM' },
  { sl: 3, name: 'Sri Lakshmi Prayuktha Ayushya Homam (in absence of devotees)', rateRs: 1116, timing: 'Every day, 9:00 AM' },
  { sl: 4, name: 'Sri Vanadurga Ammavari Pratyangira Homam (in absence of devotees)', rateRs: 1116, timing: 'Every full moon (Pournami) day' },
  { sl: 5, name: 'Sri Vanadurga Ammavari Chandi Homam (in absence of devotees)', rateRs: 1116, timing: 'Every Friday' },
  { sl: 6, name: 'Sri Kanakadurga Ammavari Chandi Homam on Mula Nakshatram (in absence of devotees)', rateRs: 1116, timing: 'Every Mula Nakshatram day' },
  { sl: 7, name: 'Surya Namaskaralu', rateRs: 1116, timing: 'Every Sunday' },
];

export const PAROKSHA_CONTACT = {
  enquiryPhone: '+91-8519813124',
  whatsappGotramPhone: '+91-9491249990',
};

export const DEPARTMENT_DIRECTORY: Array<{
  sl: number;
  section: string;
  designation: string;
  phone: string;
  alt?: string[];
}> = [
  { sl: 1, section: 'PROTOCOL OFFICE', designation: 'Reception', phone: '9491249991', alt: ['08868238163'] },
  { sl: 2, section: 'TEMPLE', designation: 'Assistant Executive Officer', phone: '9491249990' },
  { sl: 3, section: 'TEMPLE', designation: 'Superintendent', phone: '9392908619', alt: ['9491249990'] },
  { sl: 4, section: 'VRATAMS', designation: 'Assistant Executive Officer', phone: '9491249990' },
  { sl: 5, section: 'VRATAMS', designation: 'Superintendent', phone: '9491249990', alt: ['08868238163'] },
  { sl: 6, section: 'ACCOMMODATION', designation: 'Superintendent', phone: '9392908620', alt: ['08868238163'] },
  { sl: 7, section: 'ACCOMMODATION', designation: 'CRO Office', phone: '9392908620' },
  { sl: 8, section: 'ANNADANAM', designation: 'Superintendent', phone: '9290023323' },
  { sl: 9, section: 'KESHAKANDANA', designation: 'Superintendent', phone: '6301465351' },
  { sl: 10, section: 'RECEPTION', designation: 'Reception', phone: '8179208908' },
  { sl: 11, section: 'PROTOCOL OFFICE', designation: 'Senior Assistant', phone: '9491249990' },
  { sl: 12, section: 'PAROKSHA SEVA', designation: 'Superintendent', phone: '9550250333', alt: ['9491249990'] },
  { sl: 13, section: 'VRATAM TICKETS', designation: 'Superintendent', phone: '8074251662', alt: ['9392908619'] },
  { sl: 14, section: 'SANITARY', designation: 'Sanitary Inspector', phone: '8096177999' },
  { sl: 15, section: 'ANNADANAM INFO', designation: 'Enquiry', phone: '9392908606' },
  { sl: 16, section: 'DONATION ENQUIRY', designation: 'Superintendent', phone: '9491249990' },
  { sl: 17, section: 'EOS PESHI', designation: 'Superintendent', phone: '9491249990' },
  { sl: 18, section: 'SECURITY', designation: 'Security Officer', phone: '8984261861' },
  { sl: 19, section: 'NITHYAPOOJA', designation: 'Superintendent', phone: '6309604081', alt: ['7013902221'] },
  { sl: 20, section: 'TRANSPORT / GOSALA', designation: 'Superintendent', phone: '7013858713' },
  { sl: 21, section: 'SANITARY', designation: 'Superintendent', phone: '8096177999' },
  { sl: 22, section: 'HOSPITAL', designation: 'Doctor', phone: '9392908616' },
];

export const OFFICIAL_FESTIVAL_CALENDAR_13: Array<{
  sl: number;
  festival: string;
  ritual: string;
}> = [
  { sl: 1, festival: 'Ugadi', ritual: 'Panchangasravanam' },
  { sl: 2, festival: 'Sri Rama Navami', ritual: 'Sri Sitarama Kalyanotsavams' },
  { sl: 3, festival: 'Chaitra Bahula Shasti to Amavasya', ritual: 'Sri Kanaka Durgamma Vari Jatara Mahotsavams' },
  { sl: 4, festival: '1st April', ritual: 'Sri Saraswathi Pooja' },
  { sl: 5, festival: 'Sri Krishna Jayanti', ritual: 'Utla Sambaram' },
  { sl: 6, festival: 'Sri Vinayaka Chavithi', ritual: 'Ganapathi Navaratra Utsavams' },
  { sl: 7, festival: 'Sri Devi Navaratrulu', ritual: 'Mahanyasa Abhishekam and Laksha Kumkumarchana at Yantralayam' },
  { sl: 8, festival: 'Vijaya Dasami', ritual: 'Jammi Pooja' },
  { sl: 9, festival: 'Divali', ritual: 'Deepotsavam' },
  { sl: 10, festival: 'Karthika Sudda Dwadasi', ritual: 'Boat Festival at Pampa River' },
  { sl: 11, festival: 'Karthika Pournami', ritual: 'Giri Pradakshina & Jwala Toranam' },
  { sl: 12, festival: 'Kanuma Utsavam', ritual: 'Prabha Utsavam conducted in village' },
  { sl: 13, festival: 'Mahasivaratri', ritual: 'Mahanyasa Poorvaka Abhishekam & Laksha Bilwarchana in Main Temple' },
];

export const TRUST_BOARD_DETAILS = {
  heading: 'Endowments Department · Section 15(1), AP Charitable & Hindu Religious Institutions & Endowments Act, 1987 (Orders dated 06.02.2023)',
  members: [
    { sl: 1, name: 'Sri I.V. Rohit', designation: 'Founder Family Member & Chair Person' },
    { sl: 2, name: 'Sri V. Subbarao', designation: 'Deputy Collector and Executive Officer' },
  ],
  sourceUrl: 'https://www.annavaramdevasthanam.nic.in/SideMenu/TrustBoard?Length=18',
};

export const COTTAGE_SCHEMES = [
  { sl: 1, name: 'Hari Hara Sadan', amount: 'Rs. 5,00,000/-', periodicity: '30 Days in a year' },
  { sl: 2, name: 'Individual Guest Houses', amount: 'Actual Construction Cost', periodicity: '30 Days in a year' },
  { sl: 3, name: 'Siva Sadan', amount: 'Rs. 10,00,000/-', periodicity: '30 Days in a year' },
  { sl: 4, name: 'Cottage Donations Scheme', amount: 'As per scheme norms', periodicity: '25 years validity' },
];

export const COTTAGE_DONOR_CONDITIONS = {
  summary:
    'Donor pays 50% of expenditure on each suite/room. Allotted to donor/authorized person for 30 days in a year (on rush days, allotted only to spouse, parents, and children of donor). Applicable for 25 years from allotment.',
  phone: '+91-08868-238395',
  eeMobile: '9491249967',
};

export const ANNADANAM_DONOR_TIERS = [
  { sl: 1, tier: 'Maharajaposhakulu', amount: 'Rs. 1,00,000 and above' },
  { sl: 2, tier: 'Rajaposhakulu', amount: 'Rs. 50,000 to Rs. 1,00,000' },
  { sl: 3, tier: 'Poshakulu', amount: 'Rs. 10,000 to Rs. 50,000' },
  { sl: 4, tier: 'Daatalu', amount: 'Rs. 1,000 to Rs. 10,000' },
];

export const ANNADANAM_EXTRA_DETAILS = {
  annualMealNote: 'Donating Rs. 1,116/- enables free meal distribution in the donor’s name once every year on their selected day.',
  pulihoraDadhojanam: [
    { type: 'Patron (Saswata) Contribution', amount: 'Rs. 558' },
    { type: 'Simple Contribution', amount: 'Rs. 58' },
  ],
  taxNote: 'Donations to the Annadana Prasadam Scheme are exempted from Income Tax under Section 80G of the IT Act.',
  address: 'Executive Officer, SVVSS Devasthanam, Annavaram - 533406, East Godavari / Kakinada District, Andhra Pradesh',
  fdrCorpus: 'Backed by ~Rs. 22 Crores in nationalized bank FDRs serving 2,500 to 5,000 devotees daily.',
  galleryImages: ['/images/official/annadanam.webp', '/images/official/annadanam-hall-2.webp', '/images/official/annadanam-hall-3.webp'],
};

export const OFFICIAL_UPI_QRS = [
  {
    title: { en: 'Gosamrakshana Padhakam Trust', te: 'గో సంరక్షణ పథకం ట్రస్ట్' },
    upiId: 'eoanvgosala@sbi',
    whatsapp: '9491249981',
  },
  {
    title: { en: 'Official e-Hundi', te: 'ఈ-హుండీ' },
    upiId: 'eosvvsd@sbi',
    whatsapp: '9491249990',
  },
  {
    title: { en: 'Nitya Annadanam Trust', te: 'నిత్య అన్నదానం ట్రస్ట్' },
    upiId: 'satyadevanityannadanam@sbi',
    whatsapp: '9491249981',
  },
];

export const FACILITIES_SHOWCASE = [
  { name: { en: 'Nitya Annadanam Hall', te: 'నిత్యాన్నదానం' }, image: '/images/official/annadanam-hall-2.webp' },
  { name: { en: 'Devasthanam Canteen', te: 'క్యాంటీన్' }, image: '/images/official/canteen.webp' },
  { name: { en: 'Free Dispensary', te: 'ఉచిత వైద్యశాల' }, image: '/images/official/facility-dispensary.webp' },
  { name: { en: 'Sahaja Yoga Nature Cure Hospital (40 Beds)', te: 'సహజ యోగ ప్రకృతి చికిత్సాలయం' }, image: '/images/official/facility-sahaja-yoga.webp' },
  { name: { en: 'Devasthanam Bus & Transport', te: 'దేవస్థానం రవాణా సౌకర్యం' }, image: '/images/official/transport.webp' },
  { name: { en: 'Hilltop Accommodation', te: 'రత్నగిరి వసతి గృహాలు' }, image: '/images/official/accommodation-1.webp' },
];

export const ACCOMMODATION_BOOKING_PORTAL =
  'https://www.aptemples.ap.gov.in/en-in/devotee-app/online-booking/accommodations';

export const ACCOMMODATION_INFO_CENTER = '+91-8868-239999';

export const ACCOMMODATION_TARIFF_LIST: Array<{
  sl: number;
  name: string;
  rooms: number;
  rentRs: number;
}> = [
  { sl: 1, name: 'Sri Seetha Rama Choultry', rooms: 94, rentRs: 200 },
  { sl: 2, name: 'Old Centenary Cottages', rooms: 64, rentRs: 400 },
  { sl: 3, name: 'New Centenary Cottages', rooms: 32, rentRs: 500 },
  { sl: 4, name: 'Sri Vana Durga Choultry', rooms: 12, rentRs: 200 },
  { sl: 5, name: 'Satya Niketan (Down Hill)', rooms: 62, rentRs: 200 },
  { sl: 6, name: 'Prakash Sadan Ordinary Room', rooms: 41, rentRs: 650 },
  { sl: 7, name: 'Prakash Sadan A.C. Room', rooms: 44, rentRs: 1050 },
  { sl: 8, name: 'Prakash Sadan Double Room', rooms: 1, rentRs: 1600 },
  { sl: 9, name: 'Hari Hara Sadan', rooms: 51, rentRs: 600 },
  { sl: 10, name: 'Hari Hara Sadan Single Rooms', rooms: 5, rentRs: 400 },
  { sl: 11, name: 'Hari Hara Sadan AC Rooms', rooms: 84, rentRs: 950 },
  { sl: 12, name: 'Siva Sadan', rooms: 116, rentRs: 1680 },
  { sl: 13, name: 'Siva Sadan Suite', rooms: 20, rentRs: 2500 },
];

export const HALLS_TARIFF_LIST: Array<{
  sl: number;
  name: string;
  rentRs: number;
}> = [
  { sl: 1, name: 'Sri Seetha Rama Choultry Halls (2 Nos.)', rentRs: 5000 },
  { sl: 2, name: 'Sri Seetha Rama Stage (1 No.)', rentRs: 5000 },
  { sl: 3, name: 'Prakash Sadan Canteen Hall (1 No.)', rentRs: 15000 },
  { sl: 4, name: 'Prakash Sadan South Road (1 No.)', rentRs: 25000 },
  { sl: 5, name: 'Prakash Sadan North Road (1 No.)', rentRs: 15000 },
  { sl: 6, name: 'Vayavya Vrata Mandapam (1 No.)', rentRs: 50000 },
  { sl: 7, name: 'Nairuthi Vrata Mandapam (1 No.)', rentRs: 50000 },
  { sl: 8, name: 'Vishnu Sadan Hall (Big · 12 Nos.)', rentRs: 5000 },
  { sl: 9, name: 'Vishnu Sadan Hall (Small · 26 Halls)', rentRs: 3000 },
  { sl: 10, name: 'Vishnu Sadan Hall (Cellar · 1 No.)', rentRs: 4000 },
  { sl: 11, name: 'Old CC Stage (2 Nos.)', rentRs: 5000 },
  { sl: 12, name: 'New CC Stage (1 No.)', rentRs: 10000 },
  { sl: 13, name: 'Old Kalyana Mandapam - I & II (Each)', rentRs: 35000 },
  { sl: 14, name: 'Hari Hara Sadan Parking Place', rentRs: 25000 },
  { sl: 15, name: 'Public Amenities Center Hall No. 7 (Pampa Choultry Down Hill)', rentRs: 3000 },
  { sl: 16, name: 'Public Amenities Center Hall Nos. 1, 2, 3 & 6 (Down Hill)', rentRs: 1000 },
  { sl: 17, name: 'Public Amenities Center Hall Nos. 4 & 5 (Down Hill)', rentRs: 700 },
  { sl: 18, name: 'Satya Niketan Choultry Backside Place (1 No.)', rentRs: 1500 },
];
