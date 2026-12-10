import type { BilingualText } from '../context/LanguageContext';

export interface ChecklistItem {
  id: string;
  text: BilingualText;
}

export interface ChecklistGroup {
  id: string;
  title: BilingualText;
  note?: BilingualText;
  items: ChecklistItem[];
}

// Every entry is compiled from this site's verified data (src/data), which is sourced
// from the official Devasthanam / AP Government portals. See FAQ & Contact > Source Register.
export const CHECKLIST_GROUPS: ChecklistGroup[] = [
  {
    id: 'before-you-travel',
    title: { en: 'Before you travel', te: 'ప్రయాణానికి ముందు' },
    items: [
      {
        id: 'book-stay',
        text: {
          en: 'Book hilltop accommodation in advance through the Central Information Center (+91-8868-239999) or the official AP Temples portal.',
          te: 'సెంట్రల్ ఇన్ఫర్మేషన్ సెంటర్ (+91-8868-239999) ద్వారా లేదా అధికారిక AP Temples పోర్టల్‌లో వసతిని ముందుగానే బుక్ చేసుకోండి.',
        },
      },
      {
        id: 'plan-timings',
        text: {
          en: 'Plan around the temple day: opens 3:30 AM with Suprabhata Seva, doors close 9:00 PM. Sarva Darshan midday timing differs between two official pages, so confirm at the temple.',
          te: 'ఆలయ సమయాలను గమనించండి: ఉదయం 3:30కి సుప్రభాత సేవతో ప్రారంభం, రాత్రి 9:00కి మూసివేత. మధ్యాహ్న సర్వదర్శన సమయం రెండు అధికారిక పేజీల్లో భిన్నం, ఆలయంలో నిర్ధారించుకోండి.',
        },
      },
      {
        id: 'vratham-plan',
        text: {
          en: 'If you plan Satyanarayana Swamy Vratham: batches run 6:00 AM–6:00 PM; official rates are Vratham ₹300, Special ₹1,000, Visista ₹1,500. Paroksha (remote) Vratham ₹1,116 is on aptemples.ap.gov.in.',
          te: 'సత్యనారాయణ స్వామి వ్రతం అనుకుంటే: ఉదయం 6:00–సాయంత్రం 6:00 బ్యాచ్‌లు; అధికారిక ధరలు వ్రతం ₹300, స్పెషల్ ₹1,000, విశిష్ట ₹1,500. పరోక్ష వ్రతం ₹1,116 (aptemples.ap.gov.in).',
        },
      },
      {
        id: 'save-helplines',
        text: {
          en: 'Save the official helplines: General Enquiry 08868-238121 / 238125 / 238163; Central Information Center 08868-239999.',
          te: 'అధికారిక ఫోన్ నంబర్లు సేవ్ చేసుకోండి: సాధారణ విచారణ 08868-238121 / 238125 / 238163; సెంట్రల్ ఇన్ఫర్మేషన్ సెంటర్ 08868-239999.',
        },
      },
      {
        id: 'plan-arrival',
        text: {
          en: 'Annavaram station (ANV) is about 3 km (two miles) from the hill; Devasthanam shuttle buses run from the station to the hilltop for every train.',
          te: 'అన్నవరం స్టేషన్ (ANV) కొండ నుండి సుమారు 3 కి.మీ. (రెండు మైళ్లు); ప్రతి రైలుకు అనుగుణంగా స్టేషన్ నుండి కొండపైకి దేవస్థానం బస్సులు ఉంటాయి.',
        },
      },
    ],
  },
  {
    id: 'what-to-carry',
    title: { en: 'What to carry', te: 'తీసుకువెళ్లాల్సినవి' },
    items: [
      {
        id: 'photo-id',
        text: {
          en: 'A valid government photo ID, needed for advance seva and accommodation check-ins.',
          te: 'ముందస్తు సేవలు మరియు వసతి చెక్-ఇన్ కోసం చెల్లుబాటు అయ్యే ప్రభుత్వ గుర్తింపు కార్డు.',
        },
      },
      {
        id: 'traditional-wear',
        text: {
          en: 'Traditional, modest attire (see the dress code below), especially if you are attending special sevas or Vratham.',
          te: 'సంప్రదాయ, మర్యాదపూర్వక వస్త్రధారణ (దిగువ డ్రెస్ కోడ్ చూడండి), ముఖ్యంగా ప్రత్యేక సేవలు లేదా వ్రతం కోసం.',
        },
      },
      {
        id: 'hundi-offering',
        text: {
          en: 'Any offerings for the Lord, to deposit in the official Hundi only.',
          te: 'స్వామివారి కానుకలు అధికారిక హుండీలోనే వేయాలి.',
        },
      },
      {
        id: 'light-luggage',
        text: {
          en: 'Keep luggage light; lockers are available atop the hill for day visitors to keep luggage.',
          te: 'సామాన్లు తక్కువగా ఉంచండి; పగటి సందర్శకుల కోసం కొండపై లాకర్లు అందుబాటులో ఉన్నాయి.',
        },
      },
    ],
  },
  {
    id: 'dress-code',
    title: { en: 'Dress code', te: 'వస్త్రధారణ నియమాలు' },
    note: {
      en: 'Traditional, modest attire is strongly encouraged throughout the temple.',
      te: 'ఆలయంలో సంప్రదాయ, మర్యాదపూర్వక వస్త్రధారణ శ్రేయస్కరం.',
    },
    items: [
      {
        id: 'men-attire',
        text: {
          en: 'Men: dhoti/kurta or formal trousers, advised for special sevas and Vrathams.',
          te: 'పురుషులు: పంచె/కుర్తా లేదా ఫార్మల్ ప్యాంటు, ప్రత్యేక సేవలు మరియు వ్రతాలకు సూచన.',
        },
      },
      {
        id: 'women-attire',
        text: {
          en: 'Women: saree, salwar kameez, or traditional half-saree.',
          te: 'మహిళలు: చీర, సల్వార్ కమీజ్ లేదా సంప్రదాయ లంగా ఓణీ.',
        },
      },
      {
        id: 'no-headgear',
        text: {
          en: 'No helmets, caps, turbans, or hats inside the temple premises, and no weapons.',
          te: 'ఆలయ ప్రాంగణంలో హెల్మెట్లు, టోపీలు, తలపాగాలు వేసుకోరాదు; ఆయుధాలు అనుమతి లేదు.',
        },
      },
    ],
  },
  {
    id: 'at-the-temple',
    title: { en: 'At the temple', te: 'ఆలయంలో' },
    items: [
      {
        id: 'footwear',
        text: {
          en: 'Leave footwear at the designated stands before entering the temple prakaram.',
          te: 'ఆలయ ప్రాకారంలోకి ప్రవేశించే ముందు నిర్దేశిత స్టాండ్ల వద్ద పాదరక్షలు వదలండి.',
        },
      },
      {
        id: 'no-photos',
        text: {
          en: 'Photography and mobile phone use are strictly prohibited inside the Garbhalaya and Yantralayam.',
          te: 'గర్భాలయం మరియు యంత్రాలయం లోపల ఫోటోగ్రఫీ మరియు మొబైల్ ఫోన్ వినియోగం పూర్తిగా నిషేధం.',
        },
      },
      {
        id: 'no-touts',
        text: {
          en: 'Do not approach touts for quick darshan or accommodation; follow the queue calmly.',
          te: 'త్వరిత దర్శనం లేదా వసతి కోసం దళారులను ఆశ్రయించవద్దు; క్యూ పద్ధతిగా నడవండి.',
        },
      },
      {
        id: 'prasadam-care',
        text: {
          en: 'Do not buy prasadam from street vendors, and do not throw away prasadam or teertham.',
          te: 'వీధి వ్యాపారుల వద్ద ప్రసాదం కొనవద్దు; ప్రసాదం, తీర్థం పారవేయవద్దు.',
        },
      },
      {
        id: 'annadanam',
        text: {
          en: 'Free Nitya Annadanam meals are served daily atop the hill to 2,500–5,000 pilgrims by the Sri Satyadeva Annaprasada Distribution Trust.',
          te: 'శ్రీ సత్యదేవ అన్నప్రసాద వితరణ ట్రస్ట్ ద్వారా కొండపై రోజూ 2,500–5,000 మంది భక్తులకు ఉచిత నిత్యాన్నదానం జరుగుతుంది.',
        },
      },
    ],
  },
];
