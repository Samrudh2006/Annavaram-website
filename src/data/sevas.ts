import type { BilingualText } from '../context/LanguageContext';
import { OFFICIAL_PORTALS, VERIFICATION_DATE } from './officialLinks';

export interface SevaItem {
  id: string;
  title: BilingualText;
  category: BilingualText;
  description: BilingualText;
  rate: BilingualText;
  timing: BilingualText;
  bookingUrl: string;
  image: string;
  sourceUrl: string;
  lastVerified: string;
}

export const SEVAS_LIST: SevaItem[] = [
  {
    id: 'satyanarayana-vratham',
    title: {
      en: 'Sri Satyanarayana Swamy Vratham',
      te: 'శ్రీ సత్యనారాయణ స్వామి వ్రతం',
    },
    category: { en: 'Signature Vratam', te: 'ప్రధాన వ్రతం' },
    description: {
      en: 'Performed in batches (~1 hour). Normal (₹300): 500g Bhogam Prasadam; Special (₹1,000): 600g Bhogam + 150g Bangi; Visista (₹1,500): 600g Bhogam + 150g Bangi + Kanduva & Blouse Piece.',
      te: 'సుమారు 1 గంటపాటు జరిగే పవిత్ర వ్రతం. సాధారణం (₹300): 500గ్రా. భోగం; స్పెషల్ (₹1,000): 600గ్రా. భోగం + 150గ్రా. బంగీ; విశిష్ట (₹1,500): కండువా & బ్లౌజ్ పీస్‌తో.',
    },
    rate: {
      en: '₹300 (Normal) · ₹1,000 (Special) · ₹1,500 (Visista)',
      te: '₹300 (సాధారణం) · ₹1,000 (స్పెషల్) · ₹1,500 (విశిష్ట)',
    },
    timing: {
      en: '6:00 AM – 6:00 PM Daily (~1 hr per batch)',
      te: 'ఉదయం 6:00 – సాయంత్రం 6:00 (సుమారు 1 గంట)',
    },
    bookingUrl: OFFICIAL_PORTALS.apTemplesBooking,
    image: '/images/official/SriSwamyVariVratham.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'paroksha-vratham',
    title: {
      en: 'Paroksha (Remote) Vratham',
      te: 'పరోక్ష సత్యనారాయణ వ్రతం',
    },
    category: { en: 'Remote e-Seva', te: 'పరోక్ష సేవ' },
    description: {
      en: 'For devotees unable to travel to Annavaram in person. Performed daily at 9:00 AM in your name and gotram; sacred Sri Swamy Vari Prasadam is dispatched by post.',
      te: 'అన్నవరం రాలేని భక్తుల పేరు, గోత్రాలతో ప్రతిరోజూ ఉదయం 9:00కి నిర్వహించబడి, పవిత్ర ప్రసాదం పోస్ట్ ద్వారా పంపబడుతుంది.',
    },
    rate: {
      en: '₹1,116 (Includes Postal Prasadam)',
      te: '₹1,116 (పోస్ట్ ప్రసాదంతో సహా)',
    },
    timing: {
      en: 'Every Day · 9:00 AM',
      te: 'ప్రతిరోజూ ఉదయం 9:00 గంటలకు',
    },
    bookingUrl: OFFICIAL_PORTALS.apTemplesBooking,
    image: '/images/official/darshan2.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'nitya-kalyanam',
    title: {
      en: 'Sri Swamy Vari Nitya Kalyanam',
      te: 'శ్రీ స్వామివారి నిత్య కల్యాణం',
    },
    category: { en: 'Daily Utsavam', te: 'నిత్య సేవ' },
    description: {
      en: 'Daily celestial wedding of Lord Satyanarayana Swamy and Goddess Anantha Lakshmi Satyavati Ammavaru (Couple/Single). Includes 1 kg Prasadam, 300g Bangi Prasadam, Kanduva & Blouse.',
      te: 'శ్రీ స్వామివారి నిత్య కల్యాణోత్సవం (దంపతులు/ఒక్కరు). 1 కిలో ప్రసాదం, 300గ్రా. బంగీ ప్రసాదం, కండువా & బ్లౌజ్ అందజేయబడతాయి.',
    },
    rate: {
      en: '₹1,116 (In-Person & Paroksha · OnlineServices also lists ₹1,500)',
      te: '₹1,116 (ప్రత్యక్ష & పరోక్ష · ఆన్‌లైన్‌లో ₹1,500 కూడా సూచించబడింది)',
    },
    timing: {
      en: '9:30 AM Daily (9:00 AM Paroksha)',
      te: 'ప్రతిరోజూ ఉదయం 9:30 గంటలకు',
    },
    bookingUrl: OFFICIAL_PORTALS.devasthanamHome,
    image: '/images/official/SriSwamyVariKalyana.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'suprabhata-seva',
    title: {
      en: 'Sri Swamy Vari Suprabhata Seva',
      te: 'శ్రీ స్వామివారి సుప్రభాత సేవ',
    },
    category: { en: 'Dawn Seva', te: 'ప్రాతఃకాల సేవ' },
    description: {
      en: 'Begin the day atop Ratnagiri with sacred awakening hymns (Single person ticket), followed by morning Abhishekam & Archana (4:00 AM–5:15 AM).',
      te: 'రత్నగిరి కొండపై ఉదయ సుప్రభాత సేవ (ఒక్కరికి), అనంతరం అభిషేకం మరియు అర్చన (4:00–5:15 AM).',
    },
    rate: {
      en: '₹116 (Single)',
      te: '₹116 (ఒక్కరికి)',
    },
    timing: {
      en: '3:30 AM Daily',
      te: 'ప్రతిరోజూ ఉదయం 3:30 గంటలకు',
    },
    bookingUrl: OFFICIAL_PORTALS.devasthanamHome,
    image: '/images/official/SwamiVeriAbhishekam.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'ayushya-homam',
    title: {
      en: 'Sri Lakshmi Prayuktha Ayushya Homam',
      te: 'శ్రీ లక్ష్మీ ప్రయుక్త ఆయుష్య హోమం',
    },
    category: { en: 'Vedic Homam', te: 'వైదిక హోమం' },
    description: {
      en: 'Vedic fire ritual dedicated to longevity, health, Navagraha peace, and family harmony, conducted daily by temple Vedic pandits.',
      te: 'ఆయురారోగ్యాలు, నవగ్రహ శాంతి మరియు కుటుంబ శ్రేయస్సు కోసం ఆలయ వేద పండితులచే నిర్వహించబడే హోమం.',
    },
    rate: {
      en: '₹1,000 (In-Person) · ₹1,116 / ₹2,116 (Paroksha — verify portal)',
      te: '₹1,000 (ప్రత్యక్షం) · ₹1,116 / ₹2,116 (పరోక్షం)',
    },
    timing: {
      en: 'Every Day · 9:00 AM',
      te: 'ప్రతిరోజూ ఉదయం 9:00 గంటలకు',
    },
    bookingUrl: OFFICIAL_PORTALS.devasthanamHome,
    image: '/images/official/AyushyaHomam.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'vanadurga-chandi-homam',
    title: {
      en: 'Sri Vanadurga Ammavari Chandi Homam',
      te: 'శ్రీ వనదుర్గా అమ్మవారి చండీ హోమం',
    },
    category: { en: 'Weekly Homam', te: 'శుక్రవార హోమం' },
    description: {
      en: 'Sacred Chandi Homam dedicated to Goddess Vana Durga Ammavaru, performed every Friday for health, protection, and mental peace.',
      te: 'ప్రతి శుక్రవారం శ్రీ వనదుర్గా అమ్మవారి సన్నిధిలో ఆరోగ్యం, రక్షణ మరియు మనశ్శాంతి కోసం నిర్వహించబడే చండీ హోమం.',
    },
    rate: {
      en: '₹1,116',
      te: '₹1,116',
    },
    timing: {
      en: 'Every Friday · 9:00 AM',
      te: 'ప్రతి శుక్రవారం ఉదయం 9:00 గంటలకు',
    },
    bookingUrl: OFFICIAL_PORTALS.apTemplesBooking,
    image: '/images/official/ChandiHomam.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'kanakadurga-mula-chandi',
    title: {
      en: 'Sri Kanakadurga Chandi Homam (Mula Nakshatram)',
      te: 'శ్రీ కనకదుర్గా చండీ హోమం (మూల నక్షత్రం)',
    },
    category: { en: 'Nakshatra Homam', te: 'నక్షత్ర హోమం' },
    description: {
      en: 'Conducted on every Mula Nakshatram day for education, career, and family success. Includes 300g Prasadam, Kanduva, and Blouse Piece.',
      te: 'ప్రతి మూల నక్షత్రం నాడు విద్యా, ఉద్యోగ మరియు కుటుంబ విజయాల కోసం నిర్వహించబడుతుంది (300గ్రా. ప్రసాదం, కండువా & బ్లౌజ్ పీస్).',
    },
    rate: {
      en: '₹1,116 (Couple / Single)',
      te: '₹1,116 (దంపతులు / ఒక్కరు)',
    },
    timing: {
      en: 'Every Mula Nakshatram Day · 9:00 AM',
      te: 'ప్రతి మూల నక్షత్రం నాడు ఉదయం 9:00',
    },
    bookingUrl: OFFICIAL_PORTALS.apTemplesBooking,
    image: '/images/official/ChandiHomamMola.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'pratyangira-homam',
    title: {
      en: 'Sri Vanadurga Pratyangira Homam',
      te: 'శ్రీ వనదుర్గా ప్రత్యంగిరా హోమం',
    },
    category: { en: 'Pournami Homam', te: 'పౌర్ణమి హోమం' },
    description: {
      en: 'Sacred Homam performed on Pournami/Amavasya for removal of obstacles, business progress, and peace of mind.',
      te: 'సర్వారిష్ట నివారణ, వ్యాపార వృద్ధి మరియు మనశ్శాంతి కోసం పౌర్ణమి/అమావాస్య తిథులలో నిర్వహించబడే ప్రత్యంగిరా హోమం.',
    },
    rate: {
      en: '₹750 (In-Person) · ₹1,116 (Paroksha Pournami)',
      te: '₹750 (ప్రత్యక్షం) · ₹1,116 (పరోక్ష పౌర్ణమి)',
    },
    timing: {
      en: 'Every Pournami / Amavasya · 9:00 AM',
      te: 'ప్రతి పౌర్ణమి / అమావాస్య ఉదయం 9:00',
    },
    bookingUrl: OFFICIAL_PORTALS.apTemplesBooking,
    image: '/images/official/PrtayngiraHomam.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'veda-aseervachanam',
    title: {
      en: 'Veda Aseervachanam',
      te: 'వేద ఆశీర్వచనం',
    },
    category: { en: 'Vedic Blessing', te: 'వేద ఆశీస్సు' },
    description: {
      en: 'Sacred Vedic blessings chanted by temple Veda Pandits for health, longevity, and auspicious beginnings.',
      te: 'ఆయురారోగ్య ఐశ్వర్యాల కోసం ఆలయ వేద పండితులచే నిర్వహించబడే పవిత్ర వేదాశీర్వచనం.',
    },
    rate: {
      en: '₹500 (In-Person) · ₹1,116 (Paroksha)',
      te: '₹500 (ప్రత్యక్షం) · ₹1,116 (పరోక్షం)',
    },
    timing: {
      en: 'As per devotee schedule (9:00 AM Paroksha)',
      te: 'భక్తుల కోరిక మేరకు (పరోక్షం 9:00 AM)',
    },
    bookingUrl: OFFICIAL_PORTALS.devasthanamHome,
    image: '/images/official/vedaAseerachanam.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'surya-namaskaram',
    title: {
      en: 'Surya Namaskaramulu',
      te: 'సూర్య నమస్కారములు',
    },
    category: { en: 'Sunday Seva', te: 'ఆదివార సేవ' },
    description: {
      en: 'Traditional Sunday solar worship offered to Sri Suryanarayana Swamy for vitality and holistic health.',
      te: 'సంపూర్ణ ఆరోగ్యం మరియు తేజస్సు కోసం ప్రతి ఆదివారం శ్రీ సూర్యనారాయణ స్వామికి నిర్వహించబడే సేవ.',
    },
    rate: {
      en: '₹1,116',
      te: '₹1,116',
    },
    timing: {
      en: 'Every Sunday · 9:00 AM',
      te: 'ప్రతి ఆదివారం ఉదయం 9:00',
    },
    bookingUrl: OFFICIAL_PORTALS.apTemplesBooking,
    image: '/images/official/m_suryanamaskaram.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'swarna-pushparchana',
    title: {
      en: 'Swarna Pushparchana',
      te: 'స్వర్ణ పుష్పార్చన',
    },
    category: { en: 'Ekadasi Seva', te: 'ఏకాదశి సేవ' },
    description: {
      en: 'Special Ekadasi golden flower archana performed in the sanctum for Couple or Single devotees.',
      te: 'ప్రతి ఏకాదశి నాడు దంపతులు లేదా ఒక్కరు పాల్గొనగల ప్రత్యేక స్వర్ణ పుష్పార్చన సేవ.',
    },
    rate: {
      en: '₹3,000 (Couple or Single)',
      te: '₹3,000 (దంపతులు లేదా ఒక్కరు)',
    },
    timing: {
      en: 'Every Ekadasi',
      te: 'ప్రతి ఏకాదశి నాడు',
    },
    bookingUrl: OFFICIAL_PORTALS.devasthanamHome,
    image: '/images/official/mandap.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'go-pooja',
    title: {
      en: 'Go (Cow) Pooja at Sri Gokulam',
      te: 'శ్రీ గోకులంలో గోపూజ',
    },
    category: { en: 'Daily Seva', te: 'నిత్య సేవ' },
    description: {
      en: 'Daily sacred Gopooja amidst diverse cow breeds and Lord Gopala Krishna at Sri Gokulam, northeast of the main temple.',
      te: 'ఆలయానికి ఈశాన్య దిశలో ఉన్న శ్రీ గోకులంలో ప్రతిరోజూ నిర్వహించబడే పవిత్ర గోపూజ.',
    },
    rate: {
      en: '₹116 (Couple or Single)',
      te: '₹116 (దంపతులు లేదా ఒక్కరు)',
    },
    timing: {
      en: 'Daily',
      te: 'ప్రతిరోజూ',
    },
    bookingUrl: OFFICIAL_PORTALS.devasthanamHome,
    image: '/images/official/p1.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
  {
    id: 'ekanta-seva',
    title: {
      en: 'Sri Ammavarla Ekanta Seva & Pavalimpu',
      te: 'శ్రీ అమ్మవార్ల ఏకాంత సేవ & పవళింపు సేవ',
    },
    category: { en: 'Evening Seva', te: 'రాత్రి సేవ' },
    description: {
      en: 'Pavalimpu Seva (2:00 PM · ₹50 Single), Darbaru Seva (7:30–8:30 PM), and the tranquil Ekanta Seva (8:30–9:00 PM) before temple doors close.',
      te: 'పవళింపు సేవ (మధ్యాహ్నం 2:00 · ₹50), దర్బారు సేవ (రాత్రి 7:30–8:30) మరియు ఏకాంత సేవ (రాత్రి 8:30–9:00).',
    },
    rate: {
      en: '₹50 (Pavalimpu Seva) · Verify Ekanta at Counter',
      te: '₹50 (పవళింపు సేవ)',
    },
    timing: {
      en: '2:00 PM (Pavalimpu) · 8:30 PM – 9:00 PM (Ekanta)',
      te: '2:00 PM (పవళింపు) · 8:30 PM – 9:00 PM (ఏకాంత సేవ)',
    },
    bookingUrl: OFFICIAL_PORTALS.devasthanamHome,
    image: '/images/temple/sunset-ratnagiri.webp',
    sourceUrl: OFFICIAL_PORTALS.devasthanamHome,
    lastVerified: VERIFICATION_DATE,
  },
];
