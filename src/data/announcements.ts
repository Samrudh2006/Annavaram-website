import type { BilingualText } from '../context/LanguageContext';
import { OFFICIAL_PORTALS, VERIFICATION_DATE } from './officialLinks';

export interface AnnouncementItem {
  id: string;
  category: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  verifiedDate: string;
  link: string;
}

export const OFFICIAL_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    category: { en: 'Darshan Schedule', te: 'దర్శన సమయాలు' },
    title: {
      en: 'Daily Temple Hours: 3:30 AM to 9:00 PM',
      te: 'ప్రతిరోజూ ఆలయ దర్శన వేళలు: ఉదయం 3:30 నుండి రాత్రి 9:00 వరకు',
    },
    summary: {
      en: 'Sarva Darshanam operates 6:00 AM–12:00 PM & 12:30 PM–9:00 PM with a brief midday break for Rajabhoga Mahanivedana.',
      te: 'సర్వదర్శనం ఉదయం 6:00–12:00 మరియు మధ్యాహ్నం 12:30–రాత్రి 9:00 వరకు కొనసాగుతుంది (మధ్యాహ్నం రాజభోగ నివేదన విరామం).',
    },
    verifiedDate: VERIFICATION_DATE,
    link: OFFICIAL_PORTALS.devasthanamHome,
  },
  {
    id: 'ann-2',
    category: { en: 'e-Seva & Paroksha', te: 'పరోక్ష సేవ' },
    title: {
      en: 'Paroksha Satyanarayana Vratham Open via AP Temples Portal',
      te: 'ఏపీ టెంపుల్స్ పోర్టల్ ద్వారా పరోక్ష సత్యనారాయణ వ్రతం బుకింగ్',
    },
    summary: {
      en: 'Devotees unable to visit in person may book Paroksha Vratham (₹1,116) on aptemples.ap.gov.in; prasadam is dispatched by post.',
      te: 'నేరుగా రాలేని భక్తులు aptemples.ap.gov.in ద్వారా ₹1,116 పరోక్ష వ్రతం బుక్ చేసుకోవచ్చు; ప్రసాదం పోస్ట్ ద్వారా పంపబడుతుంది.',
    },
    verifiedDate: VERIFICATION_DATE,
    link: OFFICIAL_PORTALS.apTemplesBooking,
  },
  {
    id: 'ann-3',
    category: { en: 'Pilgrim Advisory', te: 'భక్తులకు సూచన' },
    title: {
      en: 'Book Only Through Official Devasthanam & AP Endowments Portals',
      te: 'అధికారిక దేవస్థానం & ఏపీ ఎండోమెంట్స్ పోర్టల్ ద్వారా మాత్రమే బుకింగ్ చేయండి',
    },
    summary: {
      en: 'For authentic seva tickets and Ratnagiri accommodation, use annavaramdevasthanam.nic.in, aptemples.ap.gov.in, or the Central Information Center (+91-8868-239999).',
      te: 'అధికారిక సేవా టికెట్లు మరియు వసతి కోసం annavaramdevasthanam.nic.in, aptemples.ap.gov.in లేదా సెంట్రల్ ఇన్ఫర్మేషన్ సెంటర్ (+91-8868-239999) ను మాత్రమే సంప్రదించండి.',
    },
    verifiedDate: VERIFICATION_DATE,
    link: OFFICIAL_PORTALS.apTemplesTms,
  },
];
