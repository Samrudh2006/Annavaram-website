import type { GalleryPhoto } from '../components/Gallery/LightboxModal';

export const GALLERY_CATEGORIES: Array<
  'All' | GalleryPhoto['category']
> = [
  'All',
  'Temple Architecture',
  'Divine Moments',
  'Festivals',
  'Ratnagiri',
  'Temple Events',
  'Surroundings',
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-sanctum',
    src: '/images/temple/sanctum-deities.webp',
    title: {
      en: 'Sri Veera Venkata Satyanarayana Swamy & Consorts',
      te: 'శ్రీ వీర వేంకట సత్యనారాయణ స్వామి వారు',
    },
    caption: {
      en: 'Sacred sanctum presentation of Lord Satyanarayana Swamy, Goddess Anantha Lakshmi Satyavati Ammavaru, and Lord Shiva.',
      te: 'శ్రీ సత్యనారాయణ స్వామి, అనంతలక్ష్మీ సత్యవతి అమ్మవారు మరియు పరమశివుని దివ్య మూర్తులు.',
    },
    category: 'Divine Moments',
    attribution: 'User-supplied Devotional Photograph',
  },
  {
    id: 'gal-complex',
    src: '/images/temple/complex-view.webp',
    title: {
      en: 'Chariot-Shaped Main Temple Complex',
      te: 'రథాకృతి ప్రధాన ఆలయ ప్రాంగణం',
    },
    caption: {
      en: 'Iconic view of the main temple structure atop Ratnagiri Hill.',
      te: 'రత్నగిరి కొండపై వెలసిన ప్రధాన ఆలయ సుందర దృశ్యం.',
    },
    category: 'Temple Architecture',
    attribution: 'Wikimedia Commons · CC BY-SA',
  },
  {
    id: 'gal-gopuram-1',
    src: '/images/temple/east-gopuram-01.webp',
    title: {
      en: 'East Raja Gopuram',
      te: 'తూర్పు రాజగోపురం',
    },
    caption: {
      en: 'Ornately sculpted eastern gateway towering over the Ratnagiri courtyard.',
      te: 'రత్నగిరి ఆలయ ప్రాంగణానికి తూర్పు దిశగా ఉన్న భవ్యమైన రాజగోపురం.',
    },
    category: 'Temple Architecture',
    attribution: 'Wikimedia Commons · CC BY-SA',
  },
  {
    id: 'gal-gopuram-2',
    src: '/images/temple/east-gopuram-02.webp',
    title: {
      en: 'Gopuram Sculptural Detail',
      te: 'గోపుర శిల్ప కళా వైభవం',
    },
    caption: {
      en: 'Close perspective of traditional Dravidian-style stuccowork on the East Gopuram.',
      te: 'తూర్పు గోపురంపై చెక్కబడిన సంప్రదాయ శిల్ప కళాకృతులు.',
    },
    category: 'Temple Architecture',
    attribution: 'Wikimedia Commons · CC BY-SA',
  },
  {
    id: 'gal-sundial',
    src: '/images/temple/annavaram-sundial.webp',
    title: {
      en: 'Historic Astronomical Sundial',
      te: 'చారిత్రక నీడ గడియారం',
    },
    caption: {
      en: 'Calibrated marble sundial (Needa Gadiyaram); the 1943 refinement date is not in the Devasthanam history.',
      te: 'పాలరాతి నీడ గడియారం (నీడ గడియారం); 1943 శుద్ధీకరణ తేదీ దేవస్థానం చరిత్రలో లేదు.',
    },
    category: 'Temple Architecture',
    attribution: 'Wikimedia Commons · CC BY-SA',
  },
  {
    id: 'gal-simhasana',
    src: '/images/temple/simhasana-mandapam.webp',
    title: {
      en: 'Simhasana Mandapam',
      te: 'సింహాసన మండపం',
    },
    caption: {
      en: 'Ceremonial mandapam hosting major utsavam gatherings and special rituals.',
      te: 'ఉత్సవాలు మరియు ప్రత్యేక పూజలకు వేదికగా నిలిచే సింహాసన మండపం.',
    },
    category: 'Temple Events',
    attribution: 'Wikimedia Commons · CC BY-SA',
  },
  {
    id: 'gal-vanadurga',
    src: '/images/temple/vana-durga-temple.webp',
    title: {
      en: 'Sri Vana Durga Ammavari Shrine',
      te: 'శ్రీ వనదుర్గా అమ్మవారి ఆలయం',
    },
    caption: {
      en: 'Sacred shrine of Goddess Vana Durga within the Ratnagiri complex.',
      te: 'రత్నగిరి ఆలయ ప్రాంగణంలోని శ్రీ వనదుర్గా అమ్మవారి సన్నిధి.',
    },
    category: 'Divine Moments',
    attribution: 'Wikimedia Commons · CC BY-SA',
  },
  {
    id: 'gal-panorama',
    src: '/images/temple/temple-panorama.webp',
    title: {
      en: 'Ratnagiri Hilltop Panorama',
      te: 'రత్నగిరి కొండపై విహంగ వీక్షణం',
    },
    caption: {
      en: 'Expansive architectural panorama of the Devasthanam complex at ~300 ft elevation.',
      te: 'సముద్ర మట్టానికి సుమారు 300 అడుగుల ఎత్తులోని దేవస్థానం విస్తృత దృశ్యం.',
    },
    category: 'Ratnagiri',
    attribution: 'Wikimedia Commons · CC BY-SA',
  },
  {
    id: 'gal-sunset',
    src: '/images/temple/sunset-ratnagiri.webp',
    title: {
      en: 'Golden Hour on Ratnagiri',
      te: 'రత్నగిరి సాయంకాల శోభ',
    },
    caption: {
      en: 'Evening sky illuminating the temple towers atop Ratnagiri Hill.',
      te: 'సూర్యాస్తమయ కాంతులలో మెరిసిపోతున్న అన్నవరం ఆలయ శిఖరాలు.',
    },
    category: 'Festivals',
    attribution: 'Wikimedia Commons · CC BY-SA',
  },
  {
    id: 'gal-steps',
    src: '/images/temple/temple-steps.webp',
    title: {
      en: 'Sacred Stone Steps Ascent',
      te: 'రత్నగిరి మెట్లు మార్గం',
    },
    caption: {
      en: 'Traditional pilgrim footpath climbing the forested slope of Ratnagiri Hill.',
      te: 'పచ్చని కొండ వాలు గుండా ఆలయానికి చేరుకునే సంప్రదాయ మెట్ల మార్గం.',
    },
    category: 'Ratnagiri',
    attribution: 'Wikimedia Commons · CC BY-SA',
  },
  {
    id: 'gal-pampa',
    src: '/images/temple/pampa-dam-view.webp',
    title: {
      en: 'Pampa River Reservoir',
      te: 'పంపా నది & జలాశయం',
    },
    caption: {
      en: 'Serene Pampa River basin viewed from Ratnagiri Hill—host to Kartika Teppotsavam.',
      te: 'రత్నగిరి కొండపై నుండి కనిపించే పంపా నది జలాశయం.',
    },
    category: 'Surroundings',
    attribution: 'Wikimedia Commons · CC BY-SA',
  },
  {
    id: 'gal-hills-river',
    src: '/images/temple/hills-pampa-river.webp',
    title: {
      en: 'Eastern Ghats & Pampa Valley',
      te: 'తూర్పు కనుమలు & పంపా లోయ',
    },
    caption: {
      en: 'Lush hills and river valley viewed from the rear viewpoint of the temple.',
      te: 'ఆలయ వెనుక భాగపు వ్యూ పాయింట్ నుండి కనిపించే కొండలు మరియు నదీ తీరం.',
    },
    category: 'Surroundings',
    attribution: 'Wikimedia Commons · CC BY-SA',
  },
  {
    id: 'gal-arch',
    src: '/images/temple/entrance-arch.webp',
    title: {
      en: 'Annavaram Welcome Arch',
      te: 'అన్నవరం ప్రవేశ తోరణం',
    },
    caption: {
      en: 'Grand entrance arch greeting pilgrims arriving at Ratnagiri.',
      te: 'భక్తులకు స్వాగతం పలికే ఆలయ ప్రధాన ప్రవేశ తోరణం.',
    },
    category: 'Temple Events',
    attribution: 'Wikimedia Commons · CC BY-SA',
  },
  {
    id: 'gal-garden',
    src: '/images/temple/temple-garden.webp',
    title: {
      en: 'Devasthanam Gardens',
      te: 'దేవస్థానం ఉద్యానవనం',
    },
    caption: {
      en: 'Tranquil landscaped gardens surrounding the hilltop pilgrim pathways.',
      te: 'కొండపై భక్తుల విశ్రాంతి కోసం ఏర్పాటు చేసిన ప్రశాంత ఉద్యానవనం.',
    },
    category: 'Surroundings',
    attribution: 'Wikimedia Commons · CC BY-SA',
  },
  {
    id: 'gal-annadanam',
    src: '/images/official/annadanam.webp',
    title: {
      en: 'Nitya Annadanam Hall',
      te: 'నిత్యాన్నదాన మందిరం',
    },
    caption: {
      en: 'Sri Satyadeva Annaprasada Distribution Trust serving 2,500–5,000 pilgrims daily.',
      te: 'ప్రతిరోజూ 2,500–5,000 మంది భక్తులకు ఉచిత భోజన వసతి కల్పించే అన్నదాన సత్రం.',
    },
    category: 'Temple Events',
    attribution: 'Official Portal · annavaramdevasthanam.nic.in',
  },
  {
    id: 'gal-gokulam',
    src: '/images/official/DSC_0170.webp',
    title: {
      en: 'Sri Gokulam Sanctuary',
      te: 'శ్రీ గోకులం',
    },
    caption: {
      en: 'Temple goshala and Gopala Krishna shrine northeast of the main temple.',
      te: 'ప్రధాన ఆలయానికి ఈశాన్య దిశలో ఉన్న దేవస్థానం గోశాల.',
    },
    category: 'Surroundings',
    attribution: 'Official Portal · annavaramdevasthanam.nic.in',
  },
  {
    id: 'gal-canteen',
    src: '/images/official/canteen.webp',
    title: {
      en: 'Pilgrim Canteen & Dining Facilities',
      te: 'భక్తుల క్యాంటీన్ & సౌకర్యాలు',
    },
    caption: {
      en: 'On-hill pilgrim refreshment and dining facilities atop Ratnagiri.',
      te: 'రత్నగిరి కొండపై యాత్రికుల కోసం ఏర్పాటు చేసిన క్యాంటీన్.',
    },
    category: 'Ratnagiri',
    attribution: 'Official Portal · annavaramdevasthanam.nic.in',
  },
  {
    id: 'gal-accommodation',
    src: '/images/official/accomdation.webp',
    title: {
      en: 'Devasthanam Hilltop Guest Houses',
      te: 'దేవస్థానం వసతి గృహాలు',
    },
    caption: {
      en: 'Pilgrim choultries and guest houses managed by the Devasthanam.',
      te: 'రత్నగిరి కొండపై యాత్రికుల బస కోసం ఉన్న అతిథి గృహాలు.',
    },
    category: 'Temple Architecture',
    attribution: 'Official Portal · annavaramdevasthanam.nic.in',
  },
  {
    id: 'gal-kalyanam-1',
    src: '/images/official/DSC_0220.webp',
    title: {
      en: 'Sri Swamy Vari Divya Kalyana Mahotsavam',
      te: 'శ్రీ స్వామివారి దివ్య కల్యాణ మహోత్సవం',
    },
    caption: {
      en: 'Authentic ritual photograph from the annual Vaisakha Kalyana Mahotsavam at Annavaram.',
      te: 'అన్నవరం వార్షిక వైశాఖ కల్యాణ మహోత్సవ దృశ్యం.',
    },
    category: 'Festivals',
    attribution: 'Official Portal · annavaramdevasthanam.nic.in',
  },
  {
    id: 'gal-kalyanam-2',
    src: '/images/official/DSC_0185.webp',
    title: {
      en: 'Kalyana Mandapam Utsava Murtis',
      te: 'కల్యాణ మండప ఉత్సవ మూర్తులు',
    },
    caption: {
      en: 'Processional deities adorned for the annual celestial wedding ceremonies.',
      te: 'కల్యాణ మహోత్సవాల సందర్భంగా అలంకరించబడిన ఉత్సవ మూర్తులు.',
    },
    category: 'Divine Moments',
    attribution: 'Official Portal · annavaramdevasthanam.nic.in',
  },
  {
    id: 'gal-kalyanam-3',
    src: '/images/official/DSC_0225.webp',
    title: {
      en: 'Vedic Priests & Kalyanam Rituals',
      te: 'వేద పండితుల మంత్రోచ్ఛారణలు',
    },
    caption: {
      en: 'Sacred Vedic chants during Sri Swamy Vari Kalyana Mahotsavam.',
      te: 'శ్రీ స్వామివారి కల్యాణోత్సవ వేద మంత్రోచ్ఛారణ.',
    },
    category: 'Temple Events',
    attribution: 'Official Portal · annavaramdevasthanam.nic.in',
  },
  {
    id: 'gal-festival-illumination',
    src: '/images/official/festival-lighting-5.webp',
    title: {
      en: 'Ratnagiri Temple Night Illumination',
      te: 'రత్నగిరి ఆలయ దీపోత్సవ శోభ',
    },
    caption: {
      en: 'The main Ratnagiri temple complex adorned with festive golden lights during Kartika Masam and annual utsavams.',
      te: 'కార్తీక మాసం మరియు వార్షిక ఉత్సవాల సందర్భంగా విద్యుత్ దీపాలతో శోభిల్లుతున్న రత్నగిరి ప్రధాన ఆలయం.',
    },
    category: 'Festivals',
    attribution: 'Official Portal · annavaramdevasthanam.nic.in',
  },
  {
    id: 'gal-shivaratri-lighting',
    src: '/images/official/festival-lighting-4.webp',
    title: {
      en: 'Shiva-Parvati Festive Illumination',
      te: 'మహాశివరాత్రి ఉత్సవ దీపాలంకరణ',
    },
    caption: {
      en: 'Illuminated Lord Shiva and Goddess Parvati display beside the temple mandapam during Maha Shivaratri festivities.',
      te: 'మహాశివరాత్రి మరియు దీపోత్సవ సందర్భంగా ఆలయ మండపం వద్ద వెలుగొందుతున్న శివపార్వతుల దీపాలంకరణ.',
    },
    category: 'Festivals',
    attribution: 'Official Portal · annavaramdevasthanam.nic.in',
  },
  {
    id: 'gal-kalyanam-mandapam-utsav',
    src: '/images/official/kalyanam-utsav-1.webp',
    title: {
      en: 'Floral Kalyana Mandapam',
      te: 'పుష్పాలంకృత కల్యాణ మండపం',
    },
    caption: {
      en: 'Grand floral decorations and Vedic priests performing Sri Swamy Vari Divya Kalyana Mahotsavam.',
      te: 'పుష్పాలతో శోభాయమానంగా అలంకరించిన కల్యాణ మండపంలో స్వామివారి కల్యాణ మహోత్సవం.',
    },
    category: 'Festivals',
    attribution: 'Official Portal · annavaramdevasthanam.nic.in',
  },
  {
    id: 'gal-kalaradhana',
    src: '/images/official/kalaradhana-1.webp',
    title: {
      en: 'Kalaradhana Classical Dance',
      te: 'కళారాధన సాంస్కృతిక నృత్య ప్రదర్శన',
    },
    caption: {
      en: 'Traditional classical dance offering during the annual Kalyana Mahotsavam cultural celebrations at Annavaram.',
      te: 'దివ్య కల్యాణ మహోత్సవాల సందర్భంగా నిర్వహించబడిన కళారాధన శాస్త్రీయ నృత్య ప్రదర్శన.',
    },
    category: 'Temple Events',
    attribution: 'Official Portal · annavaramdevasthanam.nic.in',
  },
  {
    id: 'gal-kanaka-durga',
    src: '/images/official/kanaka-durga-temple.webp',
    title: {
      en: 'Sri Kanaka Durgamma Alayam',
      te: 'శ్రీ కనకదుర్గమ్మ ఆలయం',
    },
    caption: {
      en: 'Official view of Sri Kanaka Durgamma Temple nestled on Ratnagiri Hill.',
      te: 'రత్నగిరి కొండపై వెలసిన శ్రీ కనకదుర్గమ్మ వారి ఆలయ సుందర దృశ్యం.',
    },
    category: 'Ratnagiri',
    attribution: 'Official Portal · annavaramdevasthanam.nic.in',
  },
  {
    id: 'gal-pampa-ghat',
    src: '/images/official/pampa-ghat.webp',
    title: {
      en: 'Pampa Reservoir & Bathing Ghat',
      te: 'పంపా రిజర్వాయర్ & స్నాన ఘట్టం',
    },
    caption: {
      en: 'Sacred Pampa River reservoir and ghat steps at the foothills of Ratnagiri, venue of the annual Teppotsavam.',
      te: 'రత్నగిరి పాదాల వద్ద ఉన్న పంపా జలాశయం మరియు తెప్పోత్సవ ఘట్టం.',
    },
    category: 'Surroundings',
    attribution: 'Official Portal · annavaramdevasthanam.nic.in',
  },
];
