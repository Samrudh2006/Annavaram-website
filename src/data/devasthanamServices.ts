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
    en: 'Located northeast of the main temple, Sri Gokulam shelters diverse cow breeds around a shrine of Lord Gopala Krishna. Pilgrims can visit and perform Gopooja (₹116 ticket) or support cow protection.',
    te: 'ప్రధాన ఆలయానికి ఈశాన్య దిశలో ఉన్న శ్రీ గోకులంలో శ్రీ గోపాలకృష్ణ స్వామి సన్నిధి మరియు వివిధ జాతుల గోవులు ఉన్నాయి. భక్తులు ₹116 టికెట్‌తో గోపూజ చేసుకోవచ్చు.',
  },
  gopoojaRate: '₹116',
  image: '/images/official/DSC_0170.webp',
  sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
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
    { en: 'Observe silence inside the sanctum and chant "Om Sri SatyaDevaya Namah".', te: 'ఆలయంలో నిశ్శబ్దం పాటిస్తూ "ఓం శ్రీ సత్యదేవాయ నమః" అని స్మరించండి.' },
    { en: 'Perform Pradakshinam (keeping the shrine to your right) with devotion.', te: 'భక్తితో ప్రదక్షిణం చేసి క్యూ పద్ధతిని పాటించండి.' },
    { en: 'Deposit offerings in the official Hundi only.', te: 'కానుకలను అధికారిక హుండీలో మాత్రమే వేయండి.' },
  ],
  donts: [
    { en: 'Do not bring non-vegetarian food, alcohol, or intoxicants onto Ratnagiri Hill.', te: 'రత్నగిరి కొండపైకి మాంసాహారం మరియు మద్యం తీసుకురాకూడదు.' },
    { en: 'Do not carry mobile phones or cameras inside the Garbhalaya and Yantralayam.', te: 'గర్భాలయం మరియు యంత్రాలయంలో మొబైల్ ఫోన్లు, కెమెరాలు నిషేధం.' },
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
}> = [
  { sl: 1, section: 'PROTOCOL OFFICE', designation: 'Reception', phone: '9491249991' },
  { sl: 2, section: 'TEMPLE', designation: 'Assistant Executive Officer', phone: '9491249990' },
  { sl: 3, section: 'TEMPLE', designation: 'Superintendent', phone: '9392908619' },
  { sl: 4, section: 'VRATAMS', designation: 'Assistant Executive Officer', phone: '9491249990' },
  { sl: 5, section: 'VRATAMS', designation: 'Superintendent', phone: '9491249990' },
  { sl: 6, section: 'ACCOMMODATION', designation: 'Superintendent', phone: '9392908620' },
  { sl: 7, section: 'ACCOMMODATION', designation: 'CRO Office', phone: '9392908620' },
  { sl: 8, section: 'ANNADANAM', designation: 'Superintendent', phone: '9290023323' },
  { sl: 9, section: 'KESHAKANDANA', designation: 'Superintendent', phone: '6301465351' },
  { sl: 10, section: 'RECEPTION', designation: 'Reception', phone: '8179208908' },
  { sl: 11, section: 'PROTOCOL OFFICE', designation: 'Senior Assistant', phone: '9491249990' },
  { sl: 12, section: 'PAROKSHA SEVA', designation: 'Superintendent', phone: '9550250333' },
  { sl: 13, section: 'VRATAM TICKETS', designation: 'Superintendent', phone: '8074251662' },
  { sl: 14, section: 'SANITARY', designation: 'Sanitary Inspector', phone: '8096177999' },
  { sl: 15, section: 'ANNADANAM INFO', designation: 'Enquiry', phone: '9392908606' },
  { sl: 16, section: 'DONATION ENQUIRY', designation: 'Superintendent', phone: '9491249990' },
  { sl: 17, section: 'EOS PESHI', designation: 'Superintendent', phone: '9491249990' },
  { sl: 18, section: 'SECURITY', designation: 'Security Officer', phone: '8984261861' },
  { sl: 19, section: 'NITHYAPOOJA', designation: 'Superintendent', phone: '6309604081' },
  { sl: 20, section: 'TRANSPORT / GOSALA', designation: 'Superintendent', phone: '7013858713' },
  { sl: 21, section: 'SANITARY', designation: 'Superintendent', phone: '8096177999' },
  { sl: 22, section: 'HOSPITAL', designation: 'Doctor', phone: '9392908616' },
];
