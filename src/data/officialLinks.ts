export const VERIFICATION_DATE = '2026-12-09';

export const OFFICIAL_PORTALS = {
  devasthanamHome: 'https://www.annavaramdevasthanam.nic.in/',
  apTemplesBooking: 'https://www.aptemples.ap.gov.in/en-in/temples/SVVSSD/aboutTemple',
  apTemplesTms: 'https://tms.ap.gov.in/',
  utsavTourism: 'https://utsav.gov.in/public/view-darshan/annavaram',
  youtubeLive: 'https://www.youtube.com/@AnnavaramDevasthanamLive',
  // Channel ID for the same verified handle, read from the channel page on 2026-12-09.
  // Needed for the /embed/live_stream form, which takes an ID, not a handle.
  youtubeChannelId: 'UC2m4o6e6TtbEQDj360pqBUw',
};

export const OFFICIAL_CONTACTS = {
  executiveOfficerTitle: {
    en: 'The Executive Officer, Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam',
    te: 'కార్యనిర్వహణాధికారి, శ్రీ వీర వేంకట సత్యనారాయణ స్వామి వారి దేవస్థానం',
  },
  address: {
    en: 'Ratnagiri Hill, Annavaram, Kakinada District (formerly East Godavari), Andhra Pradesh – 533406, India',
    te: 'రత్నగిరి కొండ, అన్నవరం, కాకినాడ జిల్లా (పూర్వ తూర్పు గోదావరి), ఆంధ్రప్రదేశ్ – 533406, భారతదేశం',
  },
  primaryPhones: ['08868-238121', '08868-238125', '08868-238163'],
  croAccommodationPhone: '08868-239999',
  officialEmail: 'endow-eoanna@gov.in',
  sourceNote: {
    en: 'Verified against annavaramdevasthanam.nic.in, aptemples.ap.gov.in, and utsav.gov.in on 2026-12-08.',
    te: '2026-12-08 నాటికి అధికారిక పోర్టల్స్ (annavaramdevasthanam.nic.in, aptemples.ap.gov.in, utsav.gov.in) ద్వారా ధృవీకరించబడింది.',
  },
};

export const SOCIAL_CHANNELS = [
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@AnnavaramDevasthanamLive',
    verified: true,
    note: 'Official Devasthanam Live & Seva Broadcasts',
  },
  {
    name: 'Facebook',
    url: null as string | null,
    verified: false,
    note: 'Official handle not independently verified — refer to annavaramdevasthanam.nic.in',
  },
  {
    name: 'Instagram',
    url: null as string | null,
    verified: false,
    note: 'Official handle not independently verified — refer to annavaramdevasthanam.nic.in',
  },
  {
    name: 'X (Twitter)',
    url: null as string | null,
    verified: false,
    note: 'Official handle not independently verified — refer to annavaramdevasthanam.nic.in',
  },
];
