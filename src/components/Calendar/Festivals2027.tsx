import { teLabel } from '../../data/teLabels';
import React, { useEffect } from 'react';
import { CalendarPlus } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { FESTIVALS_2027, FESTIVALS_2027_NOT_DATED, buildFestivalIcs } from '../../data/festivals2027';

const fmt = (iso: string, lang: string) =>
  new Intl.DateTimeFormat(lang === 'te' ? 'te-IN' : 'en-IN', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso + 'T00:00:00Z'));

function download(id: string, text: string) {
  const blob = new Blob([text], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `annavaram-${id}-2027.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const Festivals2027: React.FC = () => {
  const { t, lang } = useLanguage();

  // Event structured data from the same cited list this table renders.
  // Only festivals with a single agreed date are included; where sources disagree, no date is claimed.
  useEffect(() => {
    const events = FESTIVALS_2027.filter((f) => f.dates.length === 1).map((f) => ({
      '@type': 'Event',
      name: f.name.en,
      startDate: f.dates[0],
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      description: f.officialRitual,
      location: {
        '@type': 'Place',
        name: 'Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam, Ratnagiri Hill',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Annavaram',
          addressRegion: 'Andhra Pradesh',
          addressCountry: 'IN',
        },
      },
    }));
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = 'festival-events-schema';
    el.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': events });
    document.head.appendChild(el);
    return () => {
      el.remove();
    };
  }, []);

  return (
    <div className="mt-8 space-y-4">
      <p className="text-sm text-[#2E0B14]/85 rounded-lg border border-[#8A5A00]/40 bg-[#FBF7F0] p-4">
        {t({
          en: 'Approximate. Confirm with the Devasthanam. The Devasthanam does not publish Gregorian dates on its website. These dates come from public Telugu almanac sites listed on each row. Where sources disagree, both dates are shown.',
          te: 'సుమారు తేదీలు. దేవస్థానంతో నిర్ధారించుకోండి. దేవస్థానం తన వెబ్‌సైట్‌లో ఆంగ్ల తేదీలను ప్రకటించదు. ఈ తేదీలు ప్రతి వరుసలో పేర్కొన్న తెలుగు పంచాంగ వెబ్‌సైట్ల నుండి తీసుకున్నవి. మూలాలు విభేదించిన చోట రెండు తేదీలు చూపబడ్డాయి.',
  hi: 'अनुमानित। देवस्थानम से पुष्टि करें। देवस्थानम अपनी वेबसाइट पर अंग्रेज़ी तिथियाँ प्रकाशित नहीं करता। ये तिथियाँ हर पंक्ति में दिए सार्वजनिक तेलुगु पंचांग साइटों से ली गई हैं। जहाँ स्रोत अलग हैं, वहाँ दोनों तिथियाँ दिखाई गई हैं।',
        })}
      </p>
      <div className="overflow-x-auto rounded-lg border border-[#2E0B14]/30 bg-[#FBF7F0]">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-[#2E0B14] text-[#F5A623]">
            <tr>
              <th className="p-3">{t({ en: 'Festival', te: 'ఉత్సవం',
  hi: 'उत्सव' })}</th>
              <th className="p-3">{t({ en: 'Approximate date (2027)', te: 'సుమారు తేదీ (2027)',
  hi: 'अनुमानित तिथि (2027)' })}</th>
              <th className="p-3">{t({ en: 'Date source', te: 'తేదీ మూలం',
  hi: 'तिथि स्रोत' })}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2E0B14]/15">
            {FESTIVALS_2027.map((f) => (
              <tr key={f.id}>
                <td className="p-3 font-semibold text-[#2E0B14]">{t(f.name)}</td>
                <td className="p-3 text-[#2E0B14]">
                  {f.dates.map((d) => fmt(d, lang)).join(` ${t({ en: 'or', te: 'లేదా',
  hi: 'या' })} `)}
                  <span className="block text-xs text-[#2E0B14]/70">{t({ en: 'Approximate. Confirm with the Devasthanam.', te: 'సుమారు. దేవస్థానంతో నిర్ధారించుకోండి.',
  hi: 'अनुमानित। देवस्थानम से पुष्टि करें।' })}</span>
                  {f.note && <span className="block text-xs text-[#2E0B14]/70">{t(f.note)}</span>}
                  <span className="block mt-2">
                  {f.dates.length === 1 ? (
                      <button
                        type="button"
                        onClick={() => download(f.id, buildFestivalIcs(f))}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#2E0B14] text-[#FBF7F0] text-xs font-semibold relative after:content-[''] after:absolute after:inset-x-0 after:-inset-y-2"
                        aria-label={`${t({ en: 'Add to calendar', te: 'క్యాలెండర్‌కు జోడించండి',
  hi: 'कैलेंडर में जोड़ें' })}: ${f.name.en} .ics`}
                      >
                        <CalendarPlus className="w-3.5 h-3.5 text-[#F5A623]" aria-hidden="true" />
                        .ics
                      </button>
                    ) : (
                      <span className="text-xs text-[#2E0B14]/70">{t({ en: 'Wait for the Devasthanam', te: 'దేవస్థానం ప్రకటన కోసం వేచి ఉండండి',
  hi: 'देवस्थानम की प्रतीक्षा करें' })}</span>
                    )}
                  </span>
                </td>
                <td className="p-3 text-xs">
                  {f.sources.map((s, i) => (
                    <span key={s.url}>
                      {i > 0 && ', '}
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline text-[#2E0B14] font-semibold">
                        {teLabel(s.label, lang)}
                      </a>
                    </span>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-[#2E0B14]/75">
        {t({ en: 'No date found in the sources checked: ', te: 'పరిశీలించిన మూలాల్లో తేదీ కనబడలేదు: ',
  hi: 'जाँचे गए स्रोतों में तिथि नहीं मिली: ' })}
        {FESTIVALS_2027_NOT_DATED.map((n) => t(n.name)).join('; ')}.
      </p>
    </div>
  );
};
