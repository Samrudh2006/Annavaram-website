import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, MapPin, Phone, PlayCircle, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { OFFICIAL_CONTACTS, OFFICIAL_PORTALS, SOCIAL_CHANNELS, VERIFICATION_DATE } from '../../data/officialLinks';

export const Footer: React.FC = () => {
  const { t, lang } = useLanguage();

  return (
    <footer className="relative bg-[#351018] text-[#F4EBDD] overflow-hidden mt-16 border-t-2 border-[#C49A52]/50">
      <div className="gold-hairline w-full" aria-hidden="true" />

      {/* Subtle Hanging Bell Ornamentation */}
      <img
        src="/images/brand/temple-bell.webp"
        alt=""
        aria-hidden="true"
        className="hidden lg:block absolute top-14 right-10 w-14 opacity-25 pointer-events-none select-none"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Temple Emblem & Heritage Note */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/favicon.svg"
                alt="Annavaram Temple Emblem"
                className="w-14 h-14 rounded-full"
              />
              <div>
                <h2 className="font-display text-xl font-semibold text-[#F4EBDD] leading-tight">
                  {t({ en: 'Annavaram Devasthanam', te: 'అన్నవరం దేవస్థానం' })}
                </h2>
                <p className="text-xs text-[#C49A52] tracking-wider uppercase">
                  {t({ en: 'Ratnagiri · Est. 1891', te: 'రత్నగిరి · స్థాపన 1891' })}
                </p>
              </div>
            </div>
            <p className={`text-sm text-[#F4EBDD]/80 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
              {t({
                en: 'Sacred hilltop abode of Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam, overlooking the serene Pampa River in Andhra Pradesh.',
                te: 'ఆంధ్రప్రదేశ్‌లోని రత్నగిరి కొండపై పంపా నది తీరాన కొలువైన శ్రీ వీర వేంకట సత్యనారాయణ స్వామి వారి దివ్య క్షేత్రం.',
              })}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#C49A52] mb-4">
              {t({ en: 'Explore Heritage', te: 'క్షేత్ర దర్శిని' })}
            </h3>
            <ul className={`space-y-2.5 text-sm text-[#F4EBDD]/85 ${lang === 'te' ? 'font-telugu' : ''}`}>
              <li><Link to="/about" className="hover:text-[#C49A52] transition-colors">{t({ en: 'About the Temple', te: 'ఆలయ చరిత్ర & విశేషాలు' })}</Link></li>
              <li><Link to="/darshan-sevas" className="hover:text-[#C49A52] transition-colors">{t({ en: 'Darshan & Sevas', te: 'దర్శనం & సేవలు' })}</Link></li>
              <li><Link to="/festivals" className="hover:text-[#C49A52] transition-colors">{t({ en: 'Festivals & Calendar', te: 'ఉత్సవాలు & పంచాంగం' })}</Link></li>
              <li><Link to="/stay-guide" className="hover:text-[#C49A52] transition-colors">{t({ en: 'Stay & Pilgrim Guide', te: 'వసతి & యాత్రికుల మార్గదర్శి' })}</Link></li>
              <li><Link to="/gallery" className="hover:text-[#C49A52] transition-colors">{t({ en: 'Heritage Gallery', te: 'చిత్రమాలిక' })}</Link></li>
              <li><Link to="/faq-contact" className="hover:text-[#C49A52] transition-colors">{t({ en: 'FAQ & Contact', te: 'సందేహాలు & సంప్రదింపు' })}</Link></li>
            </ul>
          </div>

          {/* Column 3: Official Portals & Verified Social */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#C49A52] mb-4">
              {t({ en: 'Official Portals', te: 'అధికారిక పోర్టల్స్' })}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F4EBDD]/85">
              <li>
                <a
                  href={OFFICIAL_PORTALS.devasthanamHome}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#C49A52] transition-colors"
                >
                  <span>annavaramdevasthanam.nic.in</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_PORTALS.apTemplesBooking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#C49A52] transition-colors"
                >
                  <span>AP Temples Booking Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_PORTALS.utsavTourism}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#C49A52] transition-colors"
                >
                  <span>Utsav Gov.in Reference</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>

            <h4 className="text-xs uppercase tracking-widest text-[#C49A52] mt-6 mb-2.5">
              {t({ en: 'Verified Broadcasts', te: 'అధికారిక ప్రసారాలు' })}
            </h4>
            <div className="space-y-2">
              {SOCIAL_CHANNELS.map((ch) =>
                ch.verified && ch.url ? (
                  <a
                    key={ch.name}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#521B25] hover:bg-[#74502F] text-xs font-medium text-[#F4EBDD] transition-colors"
                  >
                    <PlayCircle className="w-4 h-4 text-[#D58A36]" />
                    <span>{ch.name}: @AnnavaramDevasthanamLive</span>
                  </a>
                ) : (
                  <p key={ch.name} className="text-[11px] text-[#F4EBDD]/55">
                    {ch.name}: {t({ en: 'Not independently verified', te: 'అధికారిక ఖాతా ధృవీకరించబడలేదు' })}
                  </p>
                )
              )}
            </div>
          </div>

          {/* Column 4: Verified Contact Details */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#C49A52] mb-4">
              {t({ en: 'Verified Contacts', te: 'అధికారిక సంప్రదింపులు' })}
            </h3>
            <div className="space-y-3 text-sm text-[#F4EBDD]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C49A52] shrink-0 mt-1" />
                <p className={lang === 'te' ? 'font-telugu' : ''}>{t(OFFICIAL_CONTACTS.address)}</p>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C49A52] shrink-0 mt-1" />
                <div className="space-y-1 text-xs">
                  <p>
                    General:{' '}
                    {OFFICIAL_CONTACTS.primaryPhones.map((ph, idx) => (
                      <React.Fragment key={ph}>
                        {idx > 0 && ', '}
                        <a href={`tel:+91${ph.replace(/-/g, '')}`} className="hover:text-[#C49A52] underline-offset-2 hover:underline">
                          {ph}
                        </a>
                      </React.Fragment>
                    ))}
                  </p>
                  <p>
                    CRO (Rooms):{' '}
                    <a href={`tel:+91${OFFICIAL_CONTACTS.croAccommodationPhone.replace(/-/g, '')}`} className="hover:text-[#C49A52] underline-offset-2 hover:underline">
                      {OFFICIAL_CONTACTS.croAccommodationPhone}
                    </a>
                  </p>
                  <p>
                    PRO / Info:{' '}
                    <a href={`tel:+91${OFFICIAL_CONTACTS.informationProPhone.replace(/-/g, '')}`} className="hover:text-[#C49A52] underline-offset-2 hover:underline">
                      {OFFICIAL_CONTACTS.informationProPhone}
                    </a>
                  </p>
                  <p>
                    Vrathams:{' '}
                    <a href={`tel:+91${OFFICIAL_CONTACTS.vrathamsSectionPhone.replace(/-/g, '')}`} className="hover:text-[#C49A52] underline-offset-2 hover:underline">
                      {OFFICIAL_CONTACTS.vrathamsSectionPhone}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Disclaimer */}
        <div className="mt-12 pt-6 border-t border-[#C49A52]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F4EBDD]/70">
          <div className="flex items-start gap-2 max-w-2xl">
            <ShieldCheck className="w-4 h-4 text-[#C49A52] shrink-0 mt-0.5" />
            <p className={lang === 'te' ? 'font-telugu' : ''}>
              {t({
                en: `Independent Digital Heritage Experience showcasing Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam. Not an official government payment portal; all bookings redirect to official portals. Information verified as of ${VERIFICATION_DATE}.`,
                te: `శ్రీ వీర వేంకట సత్యనారాయణ స్వామి వారి దేవస్థానం కోసం రూపొందించిన డిజిటల్ వారసత్వ వెబ్‌సైట్. ఇది అధికారిక చెల్లింపు పోర్టల్ కాదు; అన్ని బుకింగ్‌లు అధికారిక పోర్టల్స్‌కు మళ్ళించబడతాయి. (${VERIFICATION_DATE} నాటికి ధృవీకరించబడింది).`,
              })}
            </p>
          </div>
          <p className="shrink-0">
            © 2026 Ratnagiri Heritage Showcase
          </p>
        </div>
      </div>
    </footer>
  );
};
