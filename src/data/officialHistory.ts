import type { BilingualText } from '../context/LanguageContext';

// Restated in our own words from the official temple history page:
// https://annavaramdevasthanam.nic.in/Home/About
// NOTE: Telugu lines below were written for this site and should be proofread by a Telugu reader.

export const OFFICIAL_HISTORY_SECTIONS: Array<{ id: string; title: BilingualText; body: BilingualText[] }> = [
  {
    id: 'name',
    title: { en: 'How Annavaram got its name', te: 'అన్నవరం పేరు ఎలా వచ్చింది' },
    body: [
      {
        en: 'The official page gives two beliefs. One says the place was known for free feeding by kind people of the area, and "annam" means food in Telugu. The other says the deity grants the "anina varam", the boon a devotee asks for.',
        te: 'అధికారిక పేజీ రెండు నమ్మకాలను చెబుతోంది. ఒకటి: ఈ ప్రాంతంలో దాతలు నిరంతరం అన్నదానం చేసేవారు కాబట్టి "అన్నవరం" అయింది. రెండవది: స్వామి భక్తులు కోరిన వరాన్ని ("అనిన వరం") ఇస్తారు కాబట్టి ఆ పేరు వచ్చింది.',
      },
    ],
  },
  {
    id: 'ratnagiri',
    title: { en: 'Meru, Menaka and the hill called Ratnagiri', te: 'మేరువు, మేనక మరియు రత్నగిరి' },
    body: [
      {
        en: 'According to tradition, Meruvu, lord of the hills, and his wife Menaka did penance and were blessed with two sons, Bhadra and Ratnakara, by the grace of Lord Vishnu. Bhadra became Bhadrachalam, where Sri Rama settled. Ratnakara also won Vishnu\'s grace and became the hill where Sri Veera Venkata Satyanarayana Swamy stays, so the hill is called Ratnagiri.',
        te: 'సంప్రదాయం ప్రకారం, పర్వతరాజు మేరువు, ఆయన భార్య మేనక తపస్సు చేసి విష్ణుమూర్తి అనుగ్రహంతో భద్ర, రత్నాకరుడు అనే ఇద్దరు కుమారులను పొందారు. భద్రుడు భద్రాచలమై శ్రీరాముడిని నిలుపుకున్నాడు. రత్నాకరుడు కూడా విష్ణువును మెప్పించి వీర వేంకట సత్యనారాయణ స్వామి వెలసిన కొండగా మారాడు. అందుకే ఆ కొండ రత్నగిరి.',
      },
      {
        en: 'The page also records two traditions linked to these hills: that Krishnadevaraya of Vijayanagara used secret passages in them against the Kalinga kings, and that the freedom fighter Alluri Seetharama Raju used hidden places here while rebelling against British rule. These are given as tradition.',
        te: 'ఈ కొండలతో ముడిపడిన రెండు సంప్రదాయ కథలు కూడా ఉన్నాయి: విజయనగర రాజు శ్రీకృష్ణదేవరాయలు కళింగ రాజులపై దాడికి ఇక్కడి రహస్య సొరంగ మార్గాలను వాడాడని, స్వాతంత్ర్య సమరయోధుడు అల్లూరి సీతారామరాజు బ్రిటిష్ పాలనపై పోరాడుతున్నప్పుడు ఇక్కడ రహస్య స్థావరాలు ఉపయోగించాడని. ఇవి సంప్రదాయ కథలుగా చెప్పబడ్డాయి.',
      },
    ],
  },
  {
    id: 'discovery',
    title: { en: 'The idol found on the hill (1891)', te: 'కొండపై స్వామి విగ్రహం లభించడం (1891)' },
    body: [
      {
        en: 'A village Brahmin named Earanki Prakasam is said to have dreamed that the Lord\'s idol lay unworshipped on the hill. He told Raja I.V. Ramarayanam, then zamindar of Gorasa (Kirlampudi estate). Together with villagers they found the idol, worshipped it and installed it at the present spot on Sravana Suddha Vidiya of the Telugu year Khara (1891 AD, Fasli 1301).',
        te: 'ఎరంకి ప్రకాశం అనే గ్రామ బ్రాహ్మణునికి, కొండపై స్వామి విగ్రహం పూజలేకుండా పడి ఉందని కలలో కనిపించిందని చెబుతారు. ఆయన ఆ విషయాన్ని కిర్లంపూడి ఎస్టేట్ గొరస జమీందారు రాజా ఐ.వి. రామారాయణం గారికి చెప్పారు. వారిద్దరూ గ్రామస్తులతో కలిసి విగ్రహాన్ని కనుగొని, పూజించి, ప్రస్తుత స్థలంలో ప్రతిష్ఠించారు. ఇది ఖర (1891 AD, ఫసలీ 1301) శ్రావణ శుద్ధ విదియ నాడు జరిగింది.',
      },
      {
        en: 'A small shed was built first. A temple followed with help from villagers and devotees, it was rebuilt in 1933-34 with local stone, and rebuilt again in 2011-2012. The adjoining Sri Rama shrine is considered the spot where the original idol was found, and Sri Rama is regarded as the Kshetra Palaka (guardian) of the hill.',
        te: 'మొదట చిన్న పాక వేశారు. తరువాత గ్రామస్తులు, భక్తుల సహకారంతో ఆలయం నిర్మించారు; 1933-34లో స్థానిక రాయితో పునర్నిర్మించారు; 2011-2012లో మళ్ళీ పునర్నిర్మించారు. పక్కనున్న శ్రీరామ ఆలయం స్వామి మూల విగ్రహం దొరికిన చోటుగా భావిస్తారు; శ్రీరాముడు ఈ క్షేత్రపాలకుడు.',
      },
    ],
  },
  {
    id: 'temple-form',
    title: { en: 'The chariot-shaped temple and the three-in-one idol', te: 'రథాకార ఆలయం మరియు త్రిమూర్త్యాత్మక స్వామి' },
    body: [
      {
        en: 'The temple is built like a chariot with a wheel at each of the four corners. The official page explains the wheels as the Sun and Moon, a reminder that time keeps moving. The Dravidian-style temple stands on a hill about 300 feet above sea level, reached by about 300 stone steps, with the Bay of Bengal about 11 miles away on one side and the Eastern Ghats on the other.',
        te: 'ఆలయం నాలుగు మూలల నాలుగు చక్రాలతో రథాకారంలో నిర్మించబడింది. ఈ చక్రాలు సూర్యచంద్రులను సూచిస్తాయని, కాలం ఆగకుండా సాగుతుందని గుర్తుచేస్తాయని అధికారిక పేజీ వివరిస్తోంది. ద్రావిడ శైలి ఆలయం సముద్ర మట్టానికి సుమారు 300 అడుగుల ఎత్తున ఉంది; సుమారు 300 రాతి మెట్లు ఎక్కాలి. ఒకవైపు బంగాళాఖాతం (సుమారు 11 మైళ్ళ దూరం), మరోవైపు తూర్పు కనుమలు కనిపిస్తాయి.',
      },
      {
        en: 'The idol is about 13 feet tall and cylindrical. Its base represents Brahma, the middle Siva and the top Vishnu, so the three are worshipped together in one form. The ground floor holds the yantra and the peetham with four deities around it (Ganapati, Suryanarayana Swamy, Bala Tripurasundari and Maheswara Swamy). On the first floor the main idol of Satyanarayana Swamy is in the centre, Goddess Anantha Lakshmi on the right and Lord Siva on the left, all with gold kavachams.',
        te: 'స్వామి విగ్రహం సుమారు 13 అడుగుల ఎత్తు, స్తంభాకారంలో ఉంటుంది. అడుగు భాగం బ్రహ్మ, మధ్య భాగం శివుడు, పై భాగం విష్ణువు స్వరూపాలు; అందుకే ముగ్గురినీ ఒకే రూపంలో పూజిస్తారు. క్రింది అంతస్తులో యంత్రం, పీఠం ఉంటాయి; చుట్టూ గణపతి, సూర్యనారాయణస్వామి, బాల త్రిపురసుందరి, మహేశ్వరస్వామి ఉంటారు. పై అంతస్తులో మధ్యలో సత్యనారాయణస్వామి, కుడివైపు అనంతలక్ష్మి అమ్మవారు, ఎడమవైపు శివుడు స్వర్ణ కవచాలతో దర్శనమిస్తారు.',
      },
    ],
  },
  {
    id: 'complex',
    title: { en: 'Shrines on and around the hill', te: 'కొండపై మరియు చుట్టుపక్కల ఆలయాలు' },
    body: [
      {
        en: 'In the temple complex: the main temple of Sri Veera Venkata Satyanarayana Swamy, the Sri Sita Rama temple (Kshetra Palaka), and the shrines of Vana Durga and Kanaka Durga. At the foot of the hill, in the village, is the temple of the village deity Nerellamma. The devasthanam also looks after four adopted temples: Sri Bhuvaneswari Temple (Kovvuru, West Godavari), Sri Venugopala Swamy Temple (Gedhanapalli), Sri Malleswara Swamy Temple (Sankhavaram) and Sri Satyanarayana Swamy Temple (Yeleswaram).',
        te: 'ఆలయ ప్రాంగణంలో: ప్రధాన ఆలయం (శ్రీ వీర వేంకట సత్యనారాయణ స్వామి), క్షేత్రపాలకుడు శ్రీ సీతారామ ఆలయం, వనదుర్గ, కనకదుర్గ ఆలయాలు. కొండ దిగువన గ్రామంలో గ్రామదేవత నేరెళ్లమ్మ ఆలయం ఉంది. దేవస్థానం దత్తత తీసుకున్న నాలుగు ఆలయాలు: శ్రీ భువనేశ్వరి ఆలయం (కొవ్వూరు, పశ్చిమ గోదావరి), శ్రీ వేణుగోపాలస్వామి ఆలయం (గెద్దనపల్లి), శ్రీ మల్లేశ్వరస్వామి ఆలయం (శంఖవరం), శ్రీ సత్యనారాయణస్వామి ఆలయం (ఏలేశ్వరం).',
      },
    ],
  },
  {
    id: 'vratha-katha',
    title: { en: 'The Satyanarayana Vratham stories', te: 'సత్యనారాయణ వ్రత కథలు' },
    body: [
      {
        en: 'The official page says the Vratham is performed across India for prosperity, education, children and relief from trouble, and that about five thousand pilgrims come every day. Ekadasi is considered very auspicious, though devotees perform it on other days too. It retells the legend in which Sage Narada, troubled by human suffering, asks Vishnu for a remedy and is told of the Satyanarayana Vratham. A pious Brahmin of Banaras performed it first, followed by King Ulkamukha, Emperor Tungadhwaja, a community of cowherds, the merchant Sadhuvu and a poor woodcutter. The Skanda Purana (Revakhanda) is the source named for the glory of Lord Satyadeva.',
        te: 'సంపద, విద్య, సంతానం, కష్టాల నివారణ కోసం దేశమంతటా సత్యనారాయణ వ్రతం చేస్తారని, ఇక్కడికి రోజూ సుమారు ఐదు వేల మంది భక్తులు వస్తారని అధికారిక పేజీ చెబుతోంది. ఏకాదశి చాలా శుభమైనదిగా భావిస్తారు, కానీ ఇతర రోజుల్లోనూ చేస్తారు. మానవుల కష్టాలకు బాధపడిన నారదుడు విష్ణువును ఉపాయం అడగగా, సత్యనారాయణ వ్రతం గురించి చెప్పిన కథ ఇందులో ఉంది. ముందుగా కాశీకి చెందిన ఒక పుణ్య బ్రాహ్మణుడు, తరువాత ఉల్కాముఖ మహారాజు, తుంగధ్వజ చక్రవర్తి, గొల్లల సమూహం, సాధువు అనే వైశ్యుడు, పేద కట్టెలమ్ముకునే వాడు ఈ వ్రతం చేసి ఫలితం పొందారని వివరిస్తుంది. స్కంద పురాణం (రేవాఖండం) సత్యదేవుని మహిమకు ఆధారంగా పేర్కొనబడింది.',
      },
    ],
  },
];
