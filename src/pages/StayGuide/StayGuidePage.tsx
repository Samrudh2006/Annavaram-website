import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Hotel, MapPin, Phone, Plane, ShieldCheck, Train, Bus, HeartHandshake } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PageHero } from '../../components/Hero/PageHero';
import { IllustrativeVideo } from '../../components/Media/IllustrativeVideo';
import { linkifyPhones } from '../../lib/phoneLink';
import { SectionHeading } from '../../components/Cards/SectionHeading';
import {
  DISTANCE_MATRIX,
  DRESS_CODE_AND_ETIQUETTE,
  GUEST_HOUSES,
  NEARBY_SPOTS,
  SENIOR_ACCESS_TIPS,
  TRAVEL_CONNECTIVITY,
  VERIFIED_MAP_MARKERS,
} from '../../data/stayGuide';
import { OFFICIAL_CONTACTS, VERIFICATION_DATE } from '../../data/officialLinks';
import {
  ACCOMMODATION_BOOKING_PORTAL,
  ACCOMMODATION_INFO_CENTER,
  ACCOMMODATION_TARIFF_LIST,
  CODE_OF_CONDUCT,
  FACILITIES_SHOWCASE,
  HALLS_TARIFF_LIST,
  OFFICIAL_BUS_SCHEDULES,
  OFFICIAL_ACCOMMODATION_SOURCE,
} from '../../data/devasthanamServices';
import { RoutePlanner } from '../../components/Navigation/RoutePlanner';
import { VisitPlanner } from '../../components/Navigation/VisitPlanner';

export const StayGuidePage: React.FC = () => {
  const { t, lang } = useLanguage();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [17.2825, 82.408],
      zoom: 14,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    VERIFIED_MAP_MARKERS.forEach((m) => {
      const marker = L.circleMarker([m.lat, m.lng], {
        radius: 9,
        fillColor: m.category === 'Sanctum' ? '#F5A623' : '#2E0B14',
        color: '#F5A623',
        weight: 2.5,
        opacity: 1,
        fillOpacity: 0.9,
      }).addTo(map);

      marker.bindPopup(
        `<div style="font-family:Inter,sans-serif;max-width:220px;">
          <strong style="color:#2E0B14;">${t(m.name)}</strong>
          <p style="margin:4px 0 0;font-size:12px;color:#555;">${t(m.description)}</p>
        </div>`
      );
    });

    mapInstanceRef.current = map;
    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [t]);

  return (
    <main>
      <PageHero
        eyebrow={{ en: 'PILGRIM STAY & CONNECTIVITY', te: 'వసతి & ప్రయాణ మార్గదర్శి' }}
        title={{ en: 'Stay, Dress Code & How to Reach', te: 'వసతి గృహాలు, నియమాలు & ప్రయాణ వివరాలు' }}
        subtitle={{
          en: 'Verified hilltop guest houses, Central Reservation Office details, dress code, and interactive Ratnagiri map.',
          te: 'రత్నగిరి కొండపై దేవస్థానం వసతి గృహాలు, సమాచార కేంద్రం వివరాలు, వస్త్రధారణ మరియు ఇంటరాక్టివ్ మ్యాప్.',
        }}
        breadcrumb={{ en: 'Stay & Guide', te: 'వసతి & మార్గదర్శి',
  hi: 'ठहरना एवं मार्गदर्शन' }}
        image="/images/official/accomdation.webp"
      />

      {/* Interactive Visit Planner */}
      <section className="py-14 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <VisitPlanner />
        </div>
      </section>

      {/* Accommodation */}
      <section className="pt-8 pb-8 sm:pt-14 sm:pb-14 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'DEVASTHANAM ACCOMMODATION', te: 'దేవస్థానం వసతి గృహాలు' }}
            title={{ en: 'Guest Houses & Choultries on Ratnagiri', te: 'రత్నగిరి కొండపై అతిథి గృహాలు' }}
            subtitle={{
              en: `Reserve rooms through the Central Information Center (${OFFICIAL_CONTACTS.croAccommodationPhone}) or the official AP Temples portal.`,
              te: `సెంట్రల్ ఇన్ఫర్మేషన్ సెంటర్ (${OFFICIAL_CONTACTS.croAccommodationPhone}) లేదా ఏపీ టెంపుల్స్ పోర్టల్ ద్వారా గదులు బుక్ చేసుకోవచ్చు.`,
            }}
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {GUEST_HOUSES.map((gh) => (
              <div key={gh.name.en} className="heritage-card p-6 space-y-3">
                <Hotel className="w-6 h-6 text-[#F5A623]" />
                <h3 className={`font-display text-2xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(gh.name)}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F5A623]">
                  {t(gh.location)}
                </p>
                <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(gh.bookingNote)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={ACCOMMODATION_BOOKING_PORTAL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#2E0B14] text-[#FBF7F0] text-sm font-semibold"
            >
              <span>{t({ en: 'Official Accommodation Booking', te: 'అధికారిక వసతి బుకింగ్' })}</span>
            </a>
            <span className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#FBF7F0] text-[#2E0B14] text-sm font-semibold border border-[#2E0B14]/30">
              <Phone className="w-4 h-4 text-[#F5A623]" />
              <span>Central Information Center: {ACCOMMODATION_INFO_CENTER}</span>
            </span>
          </div>

          {/* Complete Official Room & Hall Tariff Tables */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="heritage-card p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                  {t({ en: 'Guest Houses, Cottages & Suites', te: 'అతిథి గృహాలు, కాటేజీలు & సూట్లు' })}
                </h3>
                <a
                  href="https://www.annavaramdevasthanam.nic.in/SideMenu/Accommodation?Length=18"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E0B14] underline"
                >
                  <span>NIC</span>
                </a>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#2E0B14] text-[#F5A623]">
                    <tr>
                      <th className="p-2.5">#</th>
                      <th className="p-2.5">Guest House / Cottage</th>
                      <th className="p-2.5 text-right">Rooms</th>
                      <th className="p-2.5 text-right">Rent / Day</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2E0B14]/15">
                    {ACCOMMODATION_TARIFF_LIST.map((r) => (
                      <tr key={r.sl}>
                        <td className="p-2.5 font-mono text-[#2E0B14]/70">{r.sl}</td>
                        <td className="p-2.5 font-medium text-[#2E0B14]">{r.name}</td>
                        <td className="p-2.5 text-right text-[#2E0B14]/75">{r.rooms}</td>
                        <td className="p-2.5 text-right font-semibold text-[#2E0B14]">₹{r.rentRs}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-[#2E0B14]/75 leading-relaxed">
                Advance reservation (1 day rent + 50% additional) available via Meeseva / AP Temples portal or DD (30 days prior, excluding Prakash Sadan). Marriage parties may reserve 2 rooms & a hall 30 days in advance with 5 ID copies & sumuhurtham paper (temple does not issue marriage registration).
              </p>
            </div>

            <div className="heritage-card p-6 space-y-4">
              <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                {t({ en: 'Halls & Marriage Mandapams', te: 'హాల్స్ & కల్యాణ మండపాలు' })}
              </h3>
              <div
                className="overflow-x-auto max-h-[420px] overflow-y-auto"
                role="region"
                tabIndex={0}
                aria-label={t({
                  en: 'Halls and marriage mandapams tariff table, scrollable',
                  te: 'హాల్స్ & కల్యాణ మండపాల ధరల పట్టిక, స్క్రోల్ చేయదగినది',
                })}
              >
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#2E0B14] text-[#F5A623] sticky top-0">
                    <tr>
                      <th className="p-2.5">#</th>
                      <th className="p-2.5">Hall / Mandapam</th>
                      <th className="p-2.5 text-right">Rent / Day</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2E0B14]/15">
                    {HALLS_TARIFF_LIST.map((h) => (
                      <tr key={h.sl}>
                        <td className="p-2.5 font-mono text-[#2E0B14]/70">{h.sl}</td>
                        <td className="p-2.5 font-medium text-[#2E0B14]">{h.name}</td>
                        <td className="p-2.5 text-right font-semibold text-[#2E0B14]">₹{h.rentRs.toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Official booking rules */}
          <div className="mt-12 heritage-card p-6 space-y-4" id="booking-rules">
            <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
              {t({ en: 'Official Booking Rules for Rooms & Halls', te: 'గదులు & హాళ్ల బుకింగ్ నియమాలు (అధికారికం)' })}
            </h3>
            <ul className={`list-disc pl-5 space-y-2 text-sm text-[#2E0B14]/85 ${lang === 'te' ? 'font-telugu' : ''}`}>
              {[
                {
                  en: 'Advance reservation is available for all accommodation except Prakash Sadan. Pay 1 day rent plus 50% extra (1½ times the rent) for the guest house you choose.',
                  te: 'ప్రకాశ్ సదన్ మినహా అన్ని వసతులకు ముందస్తు రిజర్వేషన్ ఉంది. మీరు ఎంచుకున్న వసతికి ఒక రోజు అద్దె మరియు అదనంగా 50% (అంటే 1½ రెట్లు అద్దె) చెల్లించాలి.',
                },
                {
                  en: 'Advance reservation can be made at Meeseva offices and kiosks across Andhra Pradesh and Telangana.',
                  te: 'ఆంధ్రప్రదేశ్, తెలంగాణలోని మీసేవ కార్యాలయాలు, కియోస్క్‌ల ద్వారా ముందస్తు రిజర్వేషన్ చేసుకోవచ్చు.',
                },
                {
                  en: 'You can also send a Demand Draft for 1½ times the room rent, 30 days in advance. The DD is drawn in favour of "Executive Officer, Sri V.V.S.S. Devasthanam, Annavaram", payable at Annavaram Branch.',
                  te: 'గది అద్దెకు 1½ రెట్లు మొత్తానికి డిమాండ్ డ్రాఫ్ట్‌ను 30 రోజులు ముందుగా పంపవచ్చు. DD "Executive Officer, Sri V.V.S.S. Devasthanam, Annavaram" పేరున, అన్నవరం బ్రాంచ్‌లో చెల్లించేలా తీయాలి.',
                },
                {
                  en: 'Lockers are available for day visitors to keep luggage.',
                  te: 'రోజు వచ్చే సందర్శకులు సామాను ఉంచుకోవడానికి లాకర్లు ఉన్నాయి.',
                },
                {
                  en: 'Marriages: a marriage party can reserve two rooms and a marriage hall (if available) by paying 1½ times the rent. Bring photocopies of ID cards of the bride, the groom, the bride\'s parent and the groom\'s parent, plus the sumuhurtham paper (5 copies in all). Booking opens 30 days before, on the same date of the previous month.',
                  te: 'వివాహాలు: వివాహ బృందం 1½ రెట్లు అద్దె చెల్లించి రెండు గదులు, వివాహ మండపం (అందుబాటులో ఉంటే) రిజర్వ్ చేసుకోవచ్చు. వధువు, వరుడు, వధువు తల్లి/తండ్రి, వరుడి తల్లి/తండ్రి గుర్తింపు కార్డుల జిరాక్స్ కాపీలు మరియు సుముహూర్త పత్రం (మొత్తం 5 కాపీలు) తేవాలి. పెళ్లి తేదీకి 30 రోజుల ముందు, అంటే క్రితం నెలలో అదే తేదీన బుకింగ్ ప్రారంభమవుతుంది.',
                },
                {
                  en: 'The temple does not register marriages and cannot do so under any circumstances. Purohit, musicians, decoration and food are arranged by the marriage party (licence holders of the temple provide them).',
                  te: 'ఆలయ అధికారులు వివాహ రిజిస్ట్రేషన్ చేయరు, ఏ పరిస్థితుల్లోనూ చేయలేరు. పురోహితుడు, భజంత్రీలు, అలంకరణ, భోజనం వివాహ బృందమే ఏర్పాటు చేసుకోవాలి (ఇవి ఆలయ లైసెన్సు పొందిన వారి వద్ద దొరుకుతాయి).',
                },
              ].map((r, i) => (
                <li key={i}>{t(r)}</li>
              ))}
            </ul>
            <p className="text-xs text-[#2E0B14]/70">
              Source:{' '}
              <a href={OFFICIAL_ACCOMMODATION_SOURCE} target="_blank" rel="noopener noreferrer" className="underline font-semibold">
                annavaramdevasthanam.nic.in Accommodation page
              </a>
              . Rules can change, so confirm with the Central Information Center ({ACCOMMODATION_INFO_CENTER}) before you pay. Last verified: {VERIFICATION_DATE}. This site does not take bookings or payments.
            </p>
          </div>

          {/* Facilities Available at Ratnagiri Hills */}
          <div className="mt-14 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-2xl font-semibold text-[#2E0B14]">
                {t({ en: 'Facilities Available at Ratnagiri Hills', te: 'రత్నగిరి కొండపై యాత్రికుల సౌకర్యాలు' })}
              </h3>
              <a
                href="https://www.annavaramdevasthanam.nic.in/SideMenu/Facilities?Length=18"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E0B14] underline"
              >
                <span>Official Facilities (NIC)</span>
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {FACILITIES_SHOWCASE.map((fac) => (
                <div key={fac.name.en} className="heritage-card overflow-hidden">
                  <img
                    src={fac.image}
                    alt={t(fac.name)}
                    loading="lazy"
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-4">
                    <h4 className={`font-display text-lg font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                      {t(fac.name)}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dress Code & Etiquette + Ghat Road vs Stone Steps */}
      <section className="py-16 bg-[#FBF7F0]/70 border-y border-[#2E0B14]/20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
          <SectionHeading
            eyebrow={{ en: 'SACRED ETIQUETTE & ASCENT', te: 'ఆలయ నియమావళి & కొండపైకి మార్గాలు' }}
            title={{ en: 'Dress Code, Etiquette & Hilltop Ascent', te: 'వస్త్రధారణ & ఘాట్ రోడ్ / మెట్ల మార్గ వివరాలు' }}
          />
          <div className="heritage-card bg-[#FBF7F0] p-6 sm:p-8 space-y-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-[#F5A623] shrink-0 mt-0.5" />
              <p className={`text-base text-[#2E0B14] leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                {t(DRESS_CODE_AND_ETIQUETTE.dressCode)}
              </p>
            </div>
            <ul className="space-y-2.5 pl-9 list-disc text-sm text-[#2E0B14]/75">
              {DRESS_CODE_AND_ETIQUETTE.etiquette.map((item, idx) => (
                <li key={idx} className={lang === 'te' ? 'font-telugu' : ''}>
                  {t(item)}
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[#2E0B14]/15 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <strong className="text-[#2E0B14] block mb-1.5">{t({ en: 'Official DOs:', te: 'చేయదగినవి:' })}</strong>
                <ul className="list-disc pl-4 space-y-1 text-[#2E0B14]/75">
                  {CODE_OF_CONDUCT.dos.map((d, i) => (
                    <li key={i} className={lang === 'te' ? 'font-telugu' : ''}>{t(d)}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong className="text-[#2E0B14] block mb-1.5">{t({ en: 'Official DON’Ts:', te: 'చేయకూడనివి:' })}</strong>
                <ul className="list-disc pl-4 space-y-1 text-[#2E0B14]/75">
                  {CODE_OF_CONDUCT.donts.map((d, i) => (
                    <li key={i} className={lang === 'te' ? 'font-telugu' : ''}>{t(d)}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Ghat Road vs Stone Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="heritage-card bg-[#FBF7F0] p-6 space-y-2">
              <h3 className={`font-display text-2xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                {t({ en: 'Ghat Road (Motorable Ascent)', te: 'ఘాట్ రోడ్ మార్గం (వాహన ప్రవేశం)' })}
              </h3>
              <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                {t({
                  en: 'Direct paved ghat road ascending Ratnagiri Hill (~300 ft) for cars, autos, and local shuttle buses connecting Annavaram town and Railway Station (ANV) to the hilltop precinct.',
                  te: 'రత్నగిరి కొండపైకి కార్లు, ఆటోలు మరియు బస్సుల ద్వారా నేరుగా చేరుకునే సులభమైన ఘాట్ రోడ్ మార్గం.',
                })}
              </p>
            </div>
            <div className="heritage-card bg-[#FBF7F0] p-6 space-y-2">
              <h3 className={`font-display text-2xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                {t({ en: 'Ratnagiri Stone Steps', te: 'రత్నగిరి మెట్ల మార్గం' })}
              </h3>
              <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                {t({
                  en: 'Scenic shaded footpath of carved stone steps climbing the forested slope of Ratnagiri Hill, preferred by devotees walking up as a devotional vow.',
                  te: 'రత్నగిరి కొండ వాలు గుండా ప్రకృతి సోయగాల మధ్య ఆలయానికి చేరుకునే సంప్రదాయ మెట్ల మార్గం.',
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Reach & Interactive Leaflet Map */}
      <section className="pt-8 pb-8 sm:pt-14 sm:pb-14 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            icon="pin"
            eyebrow={{ en: 'TRAVEL & LOCATION', te: 'రవాణా & మ్యాప్' }}
            title={{ en: 'How to Reach Annavaram', te: 'అన్నవరం చేరుకునే మార్గాలు' }}
          />

          <div className="mx-auto mt-10 max-w-3xl">
            <IllustrativeVideo
              src="/media/hill-path-illustrative.mp4"
              poster="/images/media/hill-path-illustrative.webp"
              alt="Illustration of a thatched shelter and stone steps on a hill path"
              caption="AI-made illustration of a hill path with steps. Not an official photo."
            />
          </div>

          <RoutePlanner />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRAVEL_CONNECTIVITY.map((tr) => (
              <div key={tr.mode} className="heritage-card p-6 space-y-2.5">
                <div className="flex items-center justify-between">
                  {tr.mode === 'Rail' && <Train className="w-6 h-6 text-[#F5A623]" />}
                  {tr.mode === 'Air' && <Plane className="w-6 h-6 text-[#F5A623]" />}
                  {tr.mode === 'Road' && <Bus className="w-6 h-6 text-[#F5A623]" />}
                  <span className="inline-block px-2.5 py-1 rounded-md bg-[#2E0B14] text-[#F5A623] text-xs font-semibold">
                    {tr.distance}
                  </span>
                </div>
                <h3 className={`font-display text-xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(tr.title)}
                </h3>
                <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                  {t(tr.details)}
                </p>
              </div>
            ))}
          </div>

          {/* Distance & Travel Time Matrix */}
          <div className="mt-10 overflow-x-auto rounded-lg border border-[#2E0B14]/30 bg-[#FBF7F0]/55">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#2E0B14] text-[#F5A623]">
                <tr>
                  <th className="p-4">{t({ en: 'Origin Hub', te: 'ప్రారంభ నగరం' })}</th>
                  <th className="p-4">{t({ en: 'Road Distance', te: 'రోడ్డు దూరం' })}</th>
                  <th className="p-4">{t({ en: 'By Rail (to ANV)', te: 'రైలు ప్రయాణం' })}</th>
                  <th className="p-4">{t({ en: 'By Road / Bus', te: 'రోడ్డు / బస్సు' })}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2E0B14]/15">
                {DISTANCE_MATRIX.map((row) => (
                  <tr key={row.city.en}>
                    <td className={`p-4 font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>{t(row.city)}</td>
                    <td className="p-4 font-semibold text-[#2E0B14]">{row.roadDistance}</td>
                    <td className={`p-4 text-[#2E0B14]/75 ${lang === 'te' ? 'font-telugu' : ''}`}>{t(row.railTime)}</td>
                    <td className={`p-4 text-[#2E0B14]/75 ${lang === 'te' ? 'font-telugu' : ''}`}>{t(row.roadTime)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Devasthanam Official Shuttle & Temple Bus Services */}
          <div className="mt-8 heritage-card p-6 space-y-3">
            <h3 className="font-display text-xl font-semibold text-[#2E0B14]">
              {t({ en: 'Devasthanam Bus Services (Official Schedule)', te: 'దేవస్థానం బస్సు సౌకర్యాలు' })}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {OFFICIAL_BUS_SCHEDULES.map((b) => (
                <div key={b.route.en} className="p-3.5 rounded-lg bg-[#FBF7F0] border border-[#2E0B14]/15 space-y-1">
                  <strong className="text-[#2E0B14] block">{t(b.route)}</strong>
                  <span className="text-[#2E0B14]/75">{t(b.timing)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive OpenStreetMap */}
          <div id="travel-map" className="mt-12 rounded-lg overflow-hidden border-2 border-[#F5A623]/50 shadow-xl">
            <div className="bg-[#2E0B14] text-[#FBF7F0] px-5 py-3 flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <MapPin className="w-4 h-4 text-[#F5A623]" />
                <span>{t({ en: 'Verified Ratnagiri & Annavaram Complex Map', te: 'రత్నగిరి & అన్నవరం క్షేత్ర మ్యాప్' })}</span>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <a
                  href="https://www.openstreetmap.org/?mlat=17.2839&mlon=82.4048#map=16/17.2839/82.4048"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F5A623] hover:underline"
                >
                  <span>OpenStreetMap</span>
                </a>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=17.2839,82.4048"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-[#F5A623] text-[#2E0B14] font-semibold hover:bg-[#F5A623] transition-colors"
                >
                  <span>{t({ en: 'Get Directions', te: 'దారి చూపండి' })}</span>
                </a>
              </div>
            </div>
            <div ref={mapContainerRef} className="w-full h-[380px] sm:h-[440px] bg-[#FBF7F0]" />
          </div>

          {/* Nearby sacred spots & facilities */}
          <div className="mt-12" id="nearby">
            <h3 className={`font-display text-2xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
              {t({ en: 'Nearby Sacred Spots & Facilities', te: 'సమీప పుణ్యక్షేత్రాలు & సౌకర్యాలు' })}
            </h3>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {NEARBY_SPOTS.map((spot) => (
                <div key={spot.name.en} className="heritage-card p-5">
                  <h4 className={`font-semibold text-[#2E0B14] text-sm ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(spot.name)}
                  </h4>
                  <p className={`mt-1.5 text-xs text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(spot.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Senior citizens & accessibility */}
      <section className="py-16 bg-[#FBF7F0]/70 border-t border-[#2E0B14]/20" id="senior-access">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'CARRY COMFORT, NOT WORRY', te: 'సౌకర్యంగా యాత్ర' }}
            title={{ en: 'Senior Citizens & Accessibility Tips', te: 'వృద్ధులు & ప్రత్యేక సౌకర్యాల మార్గదర్శిక' }}
            subtitle={{
              en: 'Practical, verified pointers so elders and visitors who need support can plan an easier darshan.',
              te: 'వృద్ధులు మరియు సహాయం అవసరమైన సందర్శకులకు సులభమైన దర్శనానికి ధృవీకరించిన సూచనలు.',
            }}
          />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {SENIOR_ACCESS_TIPS.map((tip) => (
              <div key={tip.title.en} className="heritage-card p-5 flex gap-3.5">
                <HeartHandshake className="w-5 h-5 text-[#F5A623] shrink-0 mt-0.5" />
                <div>
                  <h3 className={`font-semibold text-[#2E0B14] text-sm ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(tip.title)}
                  </h3>
                  <p className={`mt-1 text-xs text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(tip.detail)}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className={`mt-6 text-xs text-[#2E0B14]/75 leading-relaxed rounded-md border border-[#F5A623]/50 bg-[#F5A623]/10 px-4 py-3 ${lang === 'te' ? 'font-telugu' : ''}`}>
            {linkifyPhones(t({
              en: `Compiled from this site's verified data, sourced from the official Devasthanam portals. Facilities can change; confirm with the Central Information Center (+91-8868-239999). Last verified ${VERIFICATION_DATE}.`,
              te: `ఈ సైట్ ధృవీకరించిన సమాచారం నుండి సంకలనం. సౌకర్యాలు మారవచ్చు; సెంట్రల్ ఇన్ఫర్మేషన్ సెంటర్ (+91-8868-239999) తో నిర్ధారించుకోండి. చివరిగా ధృవీకరించిన తేదీ ${VERIFICATION_DATE}.`,
            }))}
          </p>
        </div>
      </section>
    </main>
  );
};
