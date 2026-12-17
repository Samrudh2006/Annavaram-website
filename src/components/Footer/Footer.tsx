import { teLabel } from '../../data/teLabels';
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, ShieldCheck } from 'lucide-react';
import { WhatsAppShare } from '../Navigation/WhatsAppShare';
import { InstallButton } from '../Navigation/InstallButton';
import { VisitorCount } from './VisitorCount';
import { useLanguage } from '../../context/LanguageContext';
import { toTelHref } from '../../lib/phoneLink';
import { OFFICIAL_CONTACTS, OFFICIAL_PORTALS, VERIFICATION_DATE } from '../../data/officialLinks';

export const Footer: React.FC = () => {
  const { t, lang } = useLanguage();

  return (
    <footer className="relative bg-[#2E0B14] text-[#FBF7F0] overflow-hidden mt-16 border-t-2 border-[#F5A623]/50 pb-28 sm:pb-32">
      <div className="gold-hairline w-full" aria-hidden="true" />

      {/* Toran strip along the top edge */}
      <div className="max-w-3xl mx-auto mb-3 overflow-hidden" aria-hidden="true">
        <img loading="lazy" decoding="async"
          src="/images/brand/toran-strip-gold.webp"
          alt=""
          className="w-full h-auto opacity-85 pointer-events-none select-none"
        />
      </div>

      {/* Bell fringe hanging from the toran rail */}
      <div className="max-w-3xl mx-auto overflow-hidden" aria-hidden="true">
        <img loading="lazy" decoding="async"
          src="/images/brand/bell-fringe-gold.webp"
          alt=""
          className="w-full h-auto opacity-70 pointer-events-none select-none"
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Temple Emblem & Heritage Note */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img loading="lazy" decoding="async"
                src="/images/brand/seal-clean-gold-192.webp"
                alt="Annavaram Temple Emblem"
                className="w-14 h-14 rounded-full"
              />
              <div>
                <h2 className="font-display text-xl font-semibold text-[#FBF7F0] leading-tight">
                  {t({ en: 'Annavaram Devasthanam', te: 'అన్నవరం దేవస్థానం',
  hi: 'अन्नवरम देवस्थानम' })}
                </h2>
                <p className="text-xs text-[#F5A623] tracking-wider uppercase">
                  {t({ en: 'Ratnagiri · Est. 1891', te: 'రత్నగిరి · స్థాపన 1891',
  hi: 'रत्नगिरि · स्थापना 1891' })}
                </p>
              </div>
            </div>
            <p className={`text-sm text-[#FBF7F0]/80 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
              {t({
                en: 'Sacred hilltop abode of Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam, Department of Endowments, Government of Andhra Pradesh — Annavaram, Kakinada District.',
                te: 'ఆంధ్రప్రదేశ్ ప్రభుత్వ దేవాదాయ శాఖ ఆధ్వర్యంలో అన్నవరం, కాకినాడ జిల్లాలోని రత్నగిరి కొండపై కొలువైన శ్రీ వీర వేంకట సత్యనారాయణ స్వామి వారి దివ్య క్షేత్రం.',
  hi: 'श्री वीर वेंकट सत्यनारायण स्वामी वारि देवस्थानम का पवित्र शिखर निवास, धर्मस्व विभाग, आंध्र प्रदेश सरकार — अन्नवरम, काकीनाडा ज़िला।',
              })}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F5A623] mb-4">
              {t({ en: 'Explore Heritage', te: 'క్షేత్ర దర్శిని',
  hi: 'धरोहर देखिए' })}
            </h3>
            <ul className={`space-y-1.5 text-sm text-[#FBF7F0]/85 ${lang === 'te' ? 'font-telugu' : ''}`}>
              <li><Link to="/about" className="inline-block py-1 hover:text-[#F5A623] transition-colors">{t({ en: 'About the Temple', te: 'ఆలయ చరిత్ర & విశేషాలు',
  hi: 'मंदिर का परिचय' })}</Link></li>
              <li><Link to="/darshan-sevas" className="inline-block py-1 hover:text-[#F5A623] transition-colors">{t({ en: 'Darshan & Sevas', te: 'దర్శనం & సేవలు',
  hi: 'दर्शन एवं सेवाएं' })}</Link></li>
              <li><Link to="/festivals" className="inline-block py-1 hover:text-[#F5A623] transition-colors">{t({ en: 'Festivals & Calendar', te: 'ఉత్సవాలు & పంచాంగం',
  hi: 'उत्सव एवं पंचांग' })}</Link></li>
              <li><Link to="/stay-guide" className="inline-block py-1 hover:text-[#F5A623] transition-colors">{t({ en: 'Stay & Pilgrim Guide', te: 'వసతి & యాత్రికుల మార్గదర్శి',
  hi: 'ठहरना एवं तीर्थ मार्गदर्शिका' })}</Link></li>
              <li><Link to="/checklist" className="inline-block py-1 hover:text-[#F5A623] transition-colors">{t({ en: 'Pilgrim Checklist', te: 'యాత్రికుల జాబితా',
  hi: 'तीर्थयात्री सूची' })}</Link></li>
              <li><Link to="/gallery" className="inline-block py-1 hover:text-[#F5A623] transition-colors">{t({ en: 'Heritage Gallery', te: 'చిత్రమాలిక',
  hi: 'धरोहर चित्रशाला' })}</Link></li>
              <li><Link to="/paatasala" className="inline-block py-1 hover:text-[#F5A623] transition-colors">{t({ en: 'Smartha Agama Paatasala', te: 'స్మార్త ఆగమ పాఠశాల',
  hi: 'स्मार्त आगम पाठशाला' })}</Link></li>
              <li><Link to="/faq-contact" className="inline-block py-1 hover:text-[#F5A623] transition-colors">{t({ en: 'FAQ & Contact', te: 'సందేహాలు & సంప్రదింపు',
  hi: 'प्रश्न एवं संपर्क' })}</Link></li>
            </ul>
          </div>

          {/* Column 3: Official Portals & Verified Social */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F5A623] mb-4">
              {t({ en: 'Official Portals', te: 'అధికారిక పోర్టల్స్',
  hi: 'आधिकारिक पोर्टल' })}
            </h3>
            <ul className="space-y-1.5 text-sm text-[#FBF7F0]/85">
              <li>
                <a
                  href={OFFICIAL_PORTALS.devasthanamHome}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 hover:text-[#F5A623] transition-colors"
                >
                  <span>annavaramdevasthanam.nic.in</span>
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_PORTALS.apTemplesBooking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 hover:text-[#F5A623] transition-colors"
                >
                  <span>{teLabel('AP Temples Booking Portal', lang)}</span>
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_PORTALS.utsavTourism}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 hover:text-[#F5A623] transition-colors"
                >
                  <span>{teLabel('Utsav Gov.in Reference', lang)}</span>
                </a>
              </li>
            </ul>

            <h4 className="text-xs uppercase tracking-widest text-[#F5A623] mt-6 mb-2.5">
              {t({ en: 'Devasthanam Records', te: 'దేవస్థానం నివేదికలు',
  hi: 'देवस्थानम रिकॉर्ड' })}
            </h4>
            <ul className="space-y-1.5 text-sm text-[#FBF7F0]/85">
              <li><Link to="/donations" className="inline-block py-1 hover:text-[#F5A623] transition-colors">{t({ en: 'Donations', te: 'విరాళాలు',
  hi: 'दान' })}</Link></li>
              <li><Link to="/notices" className="inline-block py-1 hover:text-[#F5A623] transition-colors">{t({ en: 'Notices', te: 'ప్రకటనలు',
  hi: 'सूचनाएं' })}</Link></li>
              <li><Link to="/tenders" className="inline-block py-1 hover:text-[#F5A623] transition-colors">{t({ en: 'Tenders', te: 'టెండర్లు',
  hi: 'निविदाएं' })}</Link></li>
              <li><Link to="/rti" className="inline-block py-1 hover:text-[#F5A623] transition-colors">{t({ en: 'Right to Information', te: 'సమాచార హక్కు',
  hi: 'सूचना का अधिकार' })}</Link></li>
              <li><Link to="/trust-board" className="inline-block py-1 hover:text-[#F5A623] transition-colors">{t({ en: 'Trust Board', te: 'ట్రస్ట్ బోర్డు',
  hi: 'ट्रस्ट बोर्ड' })}</Link></li>
              <li><Link to="/video-gallery" className="inline-block py-1 hover:text-[#F5A623] transition-colors">{t({ en: 'Video Gallery', te: 'వీడియో గ్యాలరీ',
  hi: 'वीडियो गैलरी' })}</Link></li>
            </ul>

            <h4 className="text-xs uppercase tracking-widest text-[#F5A623] mt-6 mb-2.5">
              {t({ en: 'Verified Channels', te: 'అధికారిక ఛానల్స్',
  hi: 'सत्यापित चैनल' })}
            </h4>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={OFFICIAL_PORTALS.youtubeLive}
                target="_blank"
                rel="noopener noreferrer"
                title="Verified Official YouTube: @AnnavaramDevasthanamLive"
                aria-label="Verified Official YouTube Channel"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#2E0B14] hover:bg-[#2E0B14] text-xs font-medium text-[#FBF7F0] border border-[#F5A623]/40 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#F5A623]" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
                <span>YouTube</span>
              </a>

              <WhatsAppShare />

              {/* Official Devasthanam social pages (Facebook & Instagram), X withheld */}
              <a
                href="https://www.facebook.com/AnnavaramDevasthanam"
                target="_blank"
                rel="noopener noreferrer"
                title={t({ en: 'Official Annavaram Devasthanam Facebook page', te: 'అధికారిక అన్నవరం దేవస్థానం ఫేస్‌బుక్ పేజీ',
  hi: 'अन्नवरम देवस्थानम का आधिकारिक फेसबुक पृष्ठ' })}
                aria-label={t({ en: 'Official Annavaram Devasthanam Facebook page', te: 'అధికారిక అన్నవరం దేవస్థానం ఫేస్‌బుక్ పేజీ',
  hi: 'अन्नवरम देवस्थानम का आधिकारिक फेसबुक पृष्ठ' })}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#2E0B14] hover:bg-[#2E0B14] text-xs font-medium text-[#FBF7F0] border border-[#F5A623]/40 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#F5A623]" aria-hidden="true">
                  <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
                </svg>
                <span>{t({ en: 'Facebook (official)', te: 'ఫేస్‌బుక్ (అధికారికం)',
  hi: 'फेसबुक (आधिकारिक)' })}</span>
              </a>

              <a
                href="https://www.instagram.com/annavaram_devasthanam/"
                target="_blank"
                rel="noopener noreferrer"
                title={t({ en: 'Official Annavaram Devasthanam Instagram page (@annavaram_devasthanam)', te: 'అధికారిక అన్నవరం దేవస్థానం ఇన్‌స్టాగ్రామ్ పేజీ (@annavaram_devasthanam)',
  hi: 'अन्नवरम देवस्थानम का आधिकारिक इंस्टाग्राम पृष्ठ (@annavaram_devasthanam)' })}
                aria-label={t({ en: 'Official Annavaram Devasthanam Instagram page (@annavaram_devasthanam)', te: 'అధికారిక అన్నవరం దేవస్థానం ఇన్‌స్టాగ్రామ్ పేజీ',
  hi: 'अन्नवरम देवस्थानम का आधिकारिक इंस्टाग्राम पृष्ठ (@annavaram_devasthanam)' })}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#2E0B14] hover:bg-[#2E0B14] text-xs font-medium text-[#FBF7F0] border border-[#F5A623]/40 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#F5A623]" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                </svg>
                <span>{t({ en: 'Instagram (official)', te: 'ఇన్‌స్టాగ్రామ్ (అధికారికం)',
  hi: 'इंस्टाग्राम (आधिकारिक)' })}</span>
              </a>

              <span
                role="img"
                title={t({ en: 'X (Twitter): official handle not verified — refer to annavaramdevasthanam.nic.in', te: 'X (ట్విట్టర్): అధికారిక ఖాతా ధృవీకరించబడలేదు',
  hi: 'X (ट्विटर): आधिकारिक हैंडल सत्यापित नहीं — annavaramdevasthanam.nic.in देखिए' })}
                aria-label="X (official handle not verified)"
                className="p-2 rounded-lg bg-[#2E0B14] text-[#FBF7F0]/40 border border-[#F5A623]/15 cursor-not-allowed"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </span>
            </div>
            <p className="mt-2 text-[10px] text-[#FBF7F0]/55">
              {t({
                en: 'YouTube, Facebook and Instagram are the devasthanam official channels linked here. X is withheld until an official handle is confirmed. This site itself is unofficial.',
                te: 'ఇక్కడ లింక్ చేసిన YouTube, ఫేస్‌బుక్, ఇన్‌స్టాగ్రామ్ దేవస్థానం అధికారిక ఛానెల్‌లు. అధికారిక X ఖాతా ధృవీకరణ వరకు జోడించలేదు. ఈ వెబ్‌సైట్ అధికారికం కాదు.',
  hi: 'यहाँ जुड़े यूट्यूब, फेसबुक और इंस्टाग्राम देवस्थानम के आधिकारिक चैनल हैं। आधिकारिक हैंडल की पुष्टि होने तक X नहीं जोड़ा गया। यह साइट स्वयं अनधिकृत है।',
              })}
            </p>
          </div>

          {/* Column 4: Verified Contact Details */}
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F5A623] mb-4">
              {t({ en: 'Verified Contacts', te: 'అధికారిక సంప్రదింపులు',
  hi: 'सत्यापित संपर्क' })}
            </h3>
            <div className="space-y-3 text-sm text-[#FBF7F0]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F5A623] shrink-0 mt-1" />
                <p className={lang === 'te' ? 'font-telugu' : ''}>{t(OFFICIAL_CONTACTS.address)}</p>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#F5A623] shrink-0 mt-1" />
                <div className="space-y-1 text-xs">
                  <p>
                    General:{' '}
                    {OFFICIAL_CONTACTS.primaryPhones.map((ph, idx) => (
                      <React.Fragment key={ph}>
                        {idx > 0 && ', '}
                        <a href={toTelHref(ph)} className="hover:text-[#F5A623] underline-offset-2 hover:underline">
                          {ph}
                        </a>
                      </React.Fragment>
                    ))}
                  </p>
                  <p>
                    {teLabel('Central Info Center:', lang)}{' '}
                    <a href={toTelHref(OFFICIAL_CONTACTS.croAccommodationPhone)} className="hover:text-[#F5A623] underline-offset-2 hover:underline">
                      {OFFICIAL_CONTACTS.croAccommodationPhone}
                    </a>
                  </p>
                  <p>
                    Email:{' '}
                    <a href={`mailto:${OFFICIAL_CONTACTS.officialEmail}`} className="hover:text-[#F5A623] underline-offset-2 hover:underline">
                      {OFFICIAL_CONTACTS.officialEmail}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Winged temple banner mark */}
        <div className="mt-12 flex justify-center">
          <img loading="lazy" decoding="async"
            src="/images/brand/banner-winged-gold.webp"
            alt=""
            aria-hidden="true"
            className="w-40 sm:w-52 h-auto opacity-80 pointer-events-none select-none"
          />
        </div>

        {/* Bottom Legal & Disclaimer */}
        <div className="mt-12 pt-6 border-t border-[#F5A623]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FBF7F0]/70 pr-56 sm:pr-64">
          <div className="flex items-start gap-2 max-w-2xl">
            <ShieldCheck className="w-4 h-4 text-[#F5A623] shrink-0 mt-0.5" />
            <div>
            <p className={lang === 'te' ? 'font-telugu' : ''}>
              {t({
                en: `Unofficial, independent site. Not run by or affiliated with the Devasthanam. Showcasing Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam. Primary official reference: annavaramdevasthanam.nic.in (NIC, Kakinada · Department of Endowments, Govt. of AP). Official queries: endow-eoanna@gov.in. Verified ${VERIFICATION_DATE}.`,
                te: `అనధికారిక, స్వతంత్ర వెబ్‌సైట్. దేవస్థానం నిర్వహణలో లేదు, దానితో సంబంధం లేదు. అధికారిక మూలం: annavaramdevasthanam.nic.in (NIC, కాకినాడ · దేవాదాయ శాఖ, ఏపీ ప్రభుత్వం). (${VERIFICATION_DATE} నాటికి ధృవీకరించబడింది).`,
  hi: `अनधिकृत, स्वतंत्र साइट। देवस्थानम द्वारा संचालित नहीं और उससे संबद्ध नहीं। श्री वीर वेंकट सत्यनारायण स्वामी वारि देवस्थानम का परिचय प्रस्तुत करती है। प्रमुख आधिकारिक संदर्भ: annavaramdevasthanam.nic.in (NIC, काकीनाडा · धर्मस्व विभाग, आंध्र प्रदेश सरकार)। आधिकारिक प्रश्नों के लिए: endow-eoanna@gov.in. सत्यापित ${VERIFICATION_DATE}।`,
              })}
            </p>
            <VisitorCount />
            </div>
          </div>
          <div className="shrink-0 flex items-center gap-3">
            <InstallButton />
            <nav className="flex items-center gap-3" aria-label="Legal">
              <a href={`${import.meta.env.BASE_URL}privacy.html`} className="hover:text-[#F5A623] underline-offset-2 hover:underline">
                {t({ en: 'Privacy', te: 'గోప్యతా విధానం', hi: 'गोपनीयता' })}
              </a>
              <a href={`${import.meta.env.BASE_URL}terms.html`} className="hover:text-[#F5A623] underline-offset-2 hover:underline">
                {t({ en: 'Terms', te: 'నిబంధనలు', hi: 'शर्तें' })}
              </a>
            </nav>
            <p>© 2026 Ratnagiri Heritage Showcase</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
