import type { BilingualText } from '../context/LanguageContext';

// Gregorian dates for 2027 are NOT published by the Devasthanam. They come from public Telugu/Hindu
// almanac sites, cross-checked against each other. Always shown as approximate.
export interface Src { label: string; url: string }
const T: Src = { label: 'thetelugucalendar.com', url: 'https://thetelugucalendar.com/calendar/2027/' };
const M: Src = { label: 'manapandit.com', url: 'https://www.manapandit.com/en/telugu-calendar/2027' };
const V: Src = { label: 'vedangam.org', url: 'https://vedangam.org/jyotisha/panchanga/calendar/2027' };
const D: Src = { label: 'drikpanchang.com', url: 'https://www.drikpanchang.com/calendars/indian/indiancalendar.html?year=2027' };
const OFF: Src = { label: 'Devasthanam festival list', url: 'https://annavaramdevasthanam.nic.in/SideMenu/FairsFestivals?Length=18' };

export interface Festival2027 {
  id: string;
  name: BilingualText;
  officialRitual: string;
  dates: string[]; // ISO dates. More than one means the sources disagree.
  sources: Src[];
  note?: BilingualText;
}

export const FESTIVALS_2027: Festival2027[] = [
  { id: 'kanuma', name: { en: 'Kanuma Utsavam', te: 'కనుమ ఉత్సవం' }, officialRitual: 'Prabha Utsavam conducted in village', dates: ['2027-01-15', '2027-01-16'], sources: [M, T, V, D], note: { en: 'Sources differ on Sankranti (Jan 14 or 15), so Kanuma is Jan 15 or 16.', te: 'సంక్రాంతి తేదీపై మూలాలు విభేదిస్తున్నాయి (జనవరి 14 లేదా 15); కనుమ జనవరి 15 లేదా 16.' } },
  { id: 'sivaratri', name: { en: 'Mahasivaratri', te: 'మహాశివరాత్రి' }, officialRitual: 'Mahanyasa Poorvaka Abhishekam & Laksha Bilwarchana in Main Temple', dates: ['2027-03-06'], sources: [T, M, V] },
  { id: 'saraswati', name: { en: 'Sri Saraswathi Pooja', te: 'శ్రీ సరస్వతీ పూజ' }, officialRitual: 'Held on 1st April, as the official list says', dates: ['2027-04-01'], sources: [OFF], note: { en: 'The official list gives a fixed date, 1st April.', te: 'అధికారిక జాబితాలో స్థిర తేదీ: ఏప్రిల్ 1.' } },
  { id: 'ugadi', name: { en: 'Ugadi', te: 'ఉగాది' }, officialRitual: 'Panchangasravanam', dates: ['2027-04-07'], sources: [T, M, V] },
  { id: 'ramanavami', name: { en: 'Sri Rama Navami', te: 'శ్రీ రామ నవమి' }, officialRitual: 'Sri Sitarama Kalyanotsavams', dates: ['2027-04-15'], sources: [T, M, V, D] },
  { id: 'krishna', name: { en: 'Sri Krishna Jayanti', te: 'శ్రీ కృష్ణ జయంతి' }, officialRitual: 'Utla Sambaram', dates: ['2027-08-24'], sources: [T, M, V] },
  { id: 'vinayaka', name: { en: 'Sri Vinayaka Chavithi', te: 'వినాయక చవితి' }, officialRitual: 'Ganapathi Navaratra Utsavams', dates: ['2027-09-04'], sources: [T, M, V] },
  { id: 'navaratri', name: { en: 'Sri Devi Navaratrulu (starts)', te: 'దేవీ నవరాత్రులు (ప్రారంభం)' }, officialRitual: 'Mahanyasa Abhishekam and Laksha Kumkumarchana at Yantralayam', dates: ['2027-09-30'], sources: [T, M, V] },
  { id: 'vijayadasami', name: { en: 'Vijaya Dasami', te: 'విజయ దశమి' }, officialRitual: 'Jammi Pooja', dates: ['2027-10-09', '2027-10-10'], sources: [T, V, M], note: { en: 'Two sources say Oct 9, one says Oct 10.', te: 'రెండు మూలాలు అక్టోబర్ 9, ఒకటి అక్టోబర్ 10 అని చెబుతున్నాయి.' } },
  { id: 'divali', name: { en: 'Divali', te: 'దీపావళి' }, officialRitual: 'Deepotsavam', dates: ['2027-10-29'], sources: [T, M, V, D] },
  { id: 'karthika-pournami', name: { en: 'Karthika Pournami', te: 'కార్తీక పౌర్ణమి' }, officialRitual: 'Giri Pradakshina & Jwala Toranam', dates: ['2027-11-14'], sources: [T, M] },
];

export const FESTIVALS_2027_NOT_DATED: Array<{ name: BilingualText }> = [
  { name: { en: 'Sri Kanaka Durgamma Vari Jatara (Chaitra Bahula Shasti to Amavasya)', te: 'శ్రీ కనకదుర్గమ్మ వారి జాతర (చైత్ర బహుళ షష్ఠి నుండి అమావాస్య)' } },
  { name: { en: 'Boat Festival at Pampa River (Karthika Sudda Dwadasi)', te: 'పంపా నదిలో తెప్పోత్సవం (కార్తీక శుద్ధ ద్వాదశి)' } },
  { name: { en: 'Sri Swamyvari Kalyana Mahotsavam (Vysakha Sudda Ekadasi, 5 days)', te: 'శ్రీ స్వామి వారి కళ్యాణ మహోత్సవం (వైశాఖ శుద్ధ ఏకాదశి, 5 రోజులు)' } },
  { name: { en: 'Swami Vari Jayanti (Sravana Sukla Vidiya)', te: 'స్వామి వారి జయంతి (శ్రావణ శుక్ల విదియ)' } },
];

const fmtICS = (iso: string) => iso.replace(/-/g, '');
const nextDay = (iso: string) => {
  const d = new Date(iso + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
};

export function buildFestivalIcs(f: Festival2027): string {
  const date = f.dates[0];
  const summary = `${f.name.en} at Annavaram (approximate date, confirm with the Devasthanam)`;
  const desc = `Approximate date from public almanac sites, not an official Devasthanam announcement. Confirm with Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam, Annavaram. Official festival list: https://annavaramdevasthanam.nic.in/SideMenu/FairsFestivals?Length=18`;
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Annavaram Website//Festival 2027//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${f.id}-2027@samrudh2006.github.io`,
    `DTSTAMP:20261209T000000Z`,
    `DTSTART;VALUE=DATE:${fmtICS(date)}`,
    `DTEND;VALUE=DATE:${fmtICS(nextDay(date))}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${desc}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}
