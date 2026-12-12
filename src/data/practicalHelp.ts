/**
 * Practical help for pilgrims: the things people actually ask at the counter.
 *
 * Every line here comes from a page the Devasthanam publishes itself
 * (annavaramdevasthanam.nic.in). Where the temple publishes nothing, the entry
 * says so and points to the Central Information Center instead of guessing.
 * Checked 10 December 2026.
 */

export interface PracticalHelp {
  id: string;
  title: { en: string; te: string; hi?: string };
  body: { en: string; te: string; hi?: string };
  source: string;
  sourceLabel: string;
  verified: string;
}

const FACILITIES = 'https://annavaramdevasthanam.nic.in/SideMenu/Facilities?Length=18';
const PRASADAM = 'https://annavaramdevasthanam.nic.in/SideMenu/Prasadam?Length=18';
const ACCOM = 'https://annavaramdevasthanam.nic.in/SideMenu/Accommodation?Length=18';
const VERIFIED = '2026-12-10';

export const PRACTICAL_HELP: PracticalHelp[] = [
  {
    id: 'temple-bus',
    title: { en: 'Temple buses to and from the railway station', te: 'రైల్వే స్టేషన్ నుండి దేవస్థానం బస్సులు' },
    body: {
      en: 'The Devasthanam runs its own buses between the hill and Annavaram railway station for every train. It also runs one bus a day from the hill to Simhachalam at 7:30 AM, and to Kotipalli at 6:00 AM and 12:00 PM.',
      te: 'ప్రతి రైలు రాగానే రైల్వే స్టేషన్ మరియు కొండ మధ్య దేవస్థానం బస్సులు నడుస్తాయి. అలాగే ప్రతిరోజూ ఉదయం 7:30కి సింహాచలం, ఉదయం 6:00 మరియు మధ్యాహ్నం 12:00కి కొటిపల్లి బస్సులు ఉంటాయి.',
    },
    source: FACILITIES,
    sourceLabel: 'Devasthanam Facilities',
    verified: VERIFIED,
  },
  {
    id: 'prasadam-counters',
    title: { en: 'Where to buy Swamy Vari Prasadam', te: 'స్వామి వారి ప్రసాదం ఎక్కడ దొరుకుతుంది' },
    body: {
      en: 'Prasadam costs Rs 20 for 150g, and Bangi prasadam (solid) Rs 15 for 100g. Counters: two on the hill near Ramalayam, 6:00 AM to 9:00 PM; one downhill near the steps, open round the clock; one near the Model Temple on the highway and one on the highway towards Rajahmundry, both round the clock. Bangi prasadam keeps for 15 to 20 days.',
      te: 'ప్రసాదం 150 గ్రాములు రూ.20, బంగి ప్రసాదం (ఘన) 100 గ్రాములు రూ.15. కౌంటర్లు: కొండపై రామాలయం దగ్గర రెండు (ఉ.6:00 - రా.9:00), మెట్ల దగ్గర ఒకటి (రాత్రింబవళ్లు), హైవేపై మాదిరి ఆలయం దగ్గర ఒకటి మరియు రాజమండ్రి వైపు ఒకటి (రాత్రింబవళ్లు). బంగి ప్రసాదం 15-20 రోజులు నిల్వ ఉంటుంది.',
    },
    source: PRASADAM,
    sourceLabel: 'Devasthanam Prasadam',
    verified: VERIFIED,
  },
  {
    id: 'luggage-lockers',
    title: { en: 'Luggage lockers on the hill', te: 'కొండపై luggage lockers' },
    body: {
      en: 'The Devasthanam provides lockers for casual visitors to keep their luggage while they go for darshan. Ask at the accommodation counter on the hill.',
      te: 'దర్శనానికి వెళ్లే సమయంలో సామాను ఉంచుకోవడానికి దేవస్థానం lockers ఇస్తుంది. కొండపై ఉన్న accommodation కౌంటర్‌లో అడగండి.',
    },
    source: ACCOM,
    sourceLabel: 'Devasthanam Accommodation',
    verified: VERIFIED,
  },
  {
    id: 'room-booking-advance',
    title: { en: 'Booking a room in advance', te: 'గదిని ముందుగా బుక్ చేయడం' },
    body: {
      en: 'Advance reservation is available for every choultry except Prakash Sadan. Pay one day rent plus 50% extra. Book at any Meeseva centre in Andhra Pradesh or Telangana, or send a Demand Draft for one and a half times the rent, drawn in favour of the Executive Officer, Sri V.V.S.S. Devasthanam, Annavaram, payable at Annavaram, up to 30 days ahead.',
      te: 'ప్రకాశ్ సదన్ తప్ప మిగిలిన అన్ని చౌల్ట్రీలకు ముందస్తు బుకింగ్ ఉంది. ఒక రోజు అద్దె + 50% అదనంగా చెల్లించాలి. ఆంధ్రప్రదేశ్, తెలంగాణలోని ఏదైనా మీసేవ కేంద్రంలో బుక్ చేయవచ్చు, లేదా 30 రోజుల ముందు ఒకటిన్నర రెట్ల అద్దెకు డిమాండ్ డ్రాఫ్ట్ పంపవచ్చు. DD "Executive Officer, Sri V.V.S.S. Devasthanam, Annavaram" పేరిట, అన్నవరం బ్రాంచ్‌లో చెల్లించాలి.',
    },
    source: ACCOM,
    sourceLabel: 'Devasthanam Accommodation',
    verified: VERIFIED,
  },
  {
    id: 'services-on-hill',
    title: { en: 'Free dispensary, annadanam and other services', te: 'ఉచిత డిస్పెన్సరీ, అన్నదానం మరియు ఇతర సేవలు' },
    body: {
      en: 'The Facilities page lists a free dispensary and annadanam alongside the bus service, with no timings or charges given. The Devasthanam contact list gives the hospital doctor on 9392908616, the annadanam superintendent on 9290023323 and the annadanam enquiry line on 9392908606.',
      te: 'సౌకర్యాల పేజీలో ఉచిత డిస్పెన్సరీ, అన్నదానం మరియు బస్సు సౌకర్యం మాత్రమే పేర్కొనబడ్డాయి; సమయాలు ఇవ్వలేదు. డాక్టర్ 9392908616, అన్నదానం 9290023323 / 9392908606.',
    },
    source: 'https://annavaramdevasthanam.nic.in/ContactInformation/Contact',
    sourceLabel: 'Devasthanam Facilities and Contact pages',
    verified: VERIFIED,
  },
  {
    id: 'wheelchair-official-silence',
    title: { en: 'Wheelchair and elder assistance', te: 'వీల్‌చైర్ మరియు వృద్ధుల సహాయం' },
    body: {
      en: 'The Devasthanam does not publish a page on wheelchair availability, ramp access or help for elderly pilgrims. Ask at the Central Information Center before you travel, on +91 8868 239999, so the answer comes from the temple and not from a guess.',
      te: 'వీల్‌చైర్, ర్యాంప్ లేదా వృద్ధుల సహాయం గురించి దేవస్థానం ఎలాంటి పేజీ ప్రచురించలేదు. ప్రయాణానికి ముందు సెంట్రల్ ఇన్ఫర్మేషన్ సెంటర్ +91 8868 239999 కు కాల్ చేసి నిర్ధారించుకోండి.',
    },
    source: 'https://annavaramdevasthanam.nic.in/',
    sourceLabel: 'Devasthanam site (no page published)',
    verified: VERIFIED,
  },
];

export const PRACTICAL_HELP_SOURCE_NOTE =
  'Facts above are taken from pages the Devasthanam publishes itself. Anything the temple has not published is marked as such and pointed at the Central Information Center, +91 8868 239999.';
