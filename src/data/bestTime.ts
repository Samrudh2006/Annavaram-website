import type { BilingualText } from '../context/LanguageContext';

export interface CrowdPeriod {
  name: BilingualText;
  when: BilingualText;
  why: BilingualText;
}

export interface CrowdTier {
  id: 'peak' | 'busy' | 'quieter';
  level: BilingualText;
  summary?: BilingualText;
  periods: CrowdPeriod[];
}

// Approximate planning guidance derived only from the temple's own festival calendar
// (FESTIVALS_LIST / official festival list). Not official crowd data.
export const CROWD_GUIDE: CrowdTier[] = [
  {
    id: 'peak',
    level: { en: 'Expect the heaviest crowds', te: 'అత్యంత రద్దీ ఉండే సమయాలు' },
    summary: {
      en: 'The temple’s own grand utsavams draw pilgrims from across Andhra Pradesh. Book accommodation well in advance.',
      te: 'దేవస్థానం ప్రధాన ఉత్సవాల సమయంలో రాష్ట్రమంతా నుండి భక్తులు వస్తారు. వసతిని చాలా ముందుగానే బుక్ చేసుకోండి.',
    },
    periods: [
      {
        name: { en: 'Sri Swamyvari Kalyana Mahotsavam', te: 'శ్రీ స్వామివారి కల్యాణ మహోత్సవం' },
        when: { en: 'Vaishakha Masam (April–May), 5–7 days', te: 'వైశాఖ మాసం (ఏప్రిల్–మే), 5–7 రోజులు' },
        why: {
          en: 'The grand annual celestial wedding with Rathotsavam and Vahana Sevas.',
          te: 'రథోత్సవం, వాహన సేవలతో జరిగే వార్షిక కల్యాణ మహోత్సవం.',
        },
      },
      {
        name: { en: 'Kartika Masam, Pampa Teppotsavam & Karthika Pournami', te: 'కార్తీక మాసం, పంపా తెప్పోత్సవం & కార్తీక పౌర్ణమి' },
        when: { en: 'October–November', te: 'అక్టోబర్–నవంబర్' },
        why: {
          en: 'Thousands undertake Giri Pradakshina and the Jwala Toranam bonfires during the sacred month.',
          te: 'పవిత్ర మాసంలో వేలాది మంది గిరిప్రదక్షిణ చేస్తారు; జ్వాలా తోరణం, తెప్పోత్సవం ఉంటాయి.',
        },
      },
      {
        name: { en: 'Sarannavarathrulu (Devi Navaratri) & Vijaya Dasami', te: 'శరన్నవరాత్రులు & విజయ దశమి' },
        when: { en: 'September–October', te: 'సెప్టెంబర్–అక్టోబర్' },
        why: {
          en: 'Nine nights of special alankarams and Kumkumarchana for Ammavaru.',
          te: 'అమ్మవారికి తొమ్మిది రోజుల విశేష అలంకారాలు, కుంకుమార్చనలు.',
        },
      },
    ],
  },
  {
    id: 'busy',
    level: { en: 'Busy festival days', te: 'రద్దీగా ఉండే పండుగ రోజులు' },
    summary: {
      en: 'Single-day festivals bring noticeably more pilgrims than ordinary days.',
      te: 'ఒకే రోజు జరిగే పండుగల నాడు సాధారణ రోజుల కంటే భక్తుల రద్దీ ఎక్కువగా ఉంటుంది.',
    },
    periods: [
      {
        name: { en: 'Sankranti & Kanuma Utsavam', te: 'సంక్రాంతి & కనుమ ఉత్సవం' },
        when: { en: 'Mid-January', te: 'జనవరి మధ్య' },
        why: { en: 'Prabha Utsavam in the village.', te: 'గ్రామంలో ప్రభా ఉత్సవం.' },
      },
      {
        name: { en: 'Maha Shivaratri', te: 'మహాశివరాత్రి' },
        when: { en: 'Magha Masam (February–March)', te: 'మాఘ మాసం (ఫిబ్రవరి–మార్చి)' },
        why: { en: 'Rudrabhishekam and Laksha Bilwarchana for Lord Shiva.', te: 'పరమశివునికి రుద్రాభిషేకం, లక్ష బిల్వార్చన.' },
      },
      {
        name: { en: 'Ugadi & Sri Rama Navami', te: 'ఉగాది & శ్రీరామ నవమి' },
        when: { en: 'Chaitra Masam (March–April)', te: 'చైత్ర మాసం (మార్చి–ఏప్రిల్)' },
        why: { en: 'Panchanga Sravanam and Sita Rama Kalyanam.', te: 'పంచాంగ శ్రవణం, శ్రీ సీతారామ కల్యాణం.' },
      },
      {
        name: { en: 'Sri Jayanthi (Pratishtha Anniversary)', te: 'శ్రీ జయంతి (ఆవిర్భావ దినోత్సవం)' },
        when: { en: 'Sravana Suddha Vidiya (July–August)', te: 'శ్రావణ శుద్ధ విదియ (జూలై–ఆగస్టు)' },
        why: { en: 'Commemorates the 1891 consecration of the Lord.', te: '1891 ప్రతిష్ఠా దినోత్సవం.' },
      },
      {
        name: { en: 'Deepavali Deepotsavam', te: 'దీపావళి దీపోత్సవం' },
        when: { en: 'October–November', te: 'అక్టోబర్–నవంబర్' },
        why: { en: 'Ratnagiri glows with earthen lamps.', te: 'రత్నగిరి దీపాలతో వెలుగుతుంది.' },
      },
    ],
  },
  {
    id: 'quieter',
    level: { en: 'Relatively quieter windows', te: 'సాపేక్షంగా రద్దీ తక్కువ సమయాలు' },
    summary: {
      en: 'Days without a major utsavam are usually calmer. From the festival calendar, the widest gaps between listed festivals fall roughly between mid-May and mid-July, and from late November to mid-January.',
      te: 'ప్రధాన ఉత్సవం లేని రోజులు సాధారణంగా ప్రశాంతంగా ఉంటాయి. ఉత్సవ క్యాలెండర్ ప్రకారం జాబితాలోని ఉత్సవాల మధ్య అత్యంత పొడవైన విరామాలు సుమారు మే మధ్య నుండి జూలై మధ్య వరకు మరియు నవంబర్ చివరి నుండి జనవరి మధ్య వరకు ఉంటాయి.',
    },
    periods: [],
  },
];

export const CROWD_GUIDE_DISCLAIMER: BilingualText = {
  en: 'Approximate planning guidance derived from the temple festival calendar only. This is not official crowd data, and lunar dates shift each year. Confirm festival dates on annavaramdevasthanam.nic.in before you travel.',
  te: 'ఆలయ ఉత్సవ క్యాలెండర్ ఆధారంగా రూపొందించిన సుమారు మార్గదర్శకత్వం మాత్రమే. ఇది అధికారిక రద్దీ సమాచారం కాదు; చాంద్రమాన తేదీలు ప్రతి ఏటా మారుతాయి. ప్రయాణానికి ముందు annavaramdevasthanam.nic.in లో తేదీలు నిర్ధారించుకోండి.',
};
