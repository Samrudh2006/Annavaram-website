import { teLabel } from '../../data/teLabels';
import React, { useState } from 'react';
import { Calendar, PlayCircle } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PageHero } from '../../components/Hero/PageHero';
import { IllustrativeVideo } from '../../components/Media/IllustrativeVideo';
import { VERIFICATION_DATE } from '../../data/officialLinks';
import { TodayChip } from '../../components/Calendar/TodayChip';
import { Festivals2027 } from '../../components/Calendar/Festivals2027';
import { SectionHeading } from '../../components/Cards/SectionHeading';
import { CROWD_GUIDE, CROWD_GUIDE_DISCLAIMER } from '../../data/bestTime';
import { Users, TrendingUp, Leaf } from 'lucide-react';
import { FESTIVALS_LIST } from '../../data/festivals';
import { OFFICIAL_FESTIVAL_CALENDAR_13 } from '../../data/devasthanamServices';
import { OFFICIAL_PORTALS } from '../../data/officialLinks';
import { respSet } from '../../lib/imageVariants';

export const FestivalsPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const [season, setSeason] = useState<'All' | 'Spring-Summer' | 'Monsoon' | 'Autumn-Winter'>('All');

  const filtered =
    season === 'All' ? FESTIVALS_LIST : FESTIVALS_LIST.filter((f) => f.season === season);

  return (
    <main>
      <PageHero
        eyebrow={{ en: 'SACRED UTSAVAMS & PANCHANGAM', te: 'ఉత్సవాలు & పంచాంగం' }}
        title={{ en: 'Festivals of Ratnagiri', te: 'అన్నవరం క్షేత్ర వార్షికోత్సవాలు' }}
        subtitle={{
          en: 'Celebrate Vaishakha Kalyana Mahotsavam, Kartika Masam Pampa Teppotsavam, Sri Jayanthi, and Devi Navaratrulu.',
          te: 'వైశాఖ కల్యాణ మహోత్సవం, కార్తీక మాస పంపా నది తెప్పోత్సవం, శ్రీ జయంతి మరియు దేవీ నవరాత్రుల విశేషాలు.',
        }}
        breadcrumb={{ en: 'Festivals', te: 'ఉత్సవాలు',
  hi: 'उत्सव' }}
        image="/images/official/kalyanam-utsav-1.webp"
      />

      {/* Filter & Festival Cards */}
      <section className="pt-8 pb-8 sm:pt-14 sm:pb-14 bg-[#FBF7F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            icon="bell"
            eyebrow={{ en: 'SEASONAL FESTIVAL CALENDAR', te: 'ఉత్సవ క్యాలెండర్' }}
            title={{ en: 'Annual Temple Celebrations', te: 'వార్షిక పర్వదినాలు' }}
          />

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {(['All', 'Spring-Summer', 'Monsoon', 'Autumn-Winter'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSeason(s)}
                className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer relative after:content-[''] after:absolute after:inset-x-0 after:-inset-y-2 ${
                  season === s
                    ? 'bg-[#2E0B14] text-[#F5A623]'
                    : 'bg-[#FBF7F0] text-[#2E0B14] hover:bg-[#2E0B14]/10'
                }`}
              >
                {teLabel(s, lang)}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((fest) => (
              <article key={fest.id} className="heritage-card overflow-hidden flex flex-col justify-between">
                <div>
                  <img
                    src={fest.image}
                    srcSet={respSet(fest.image)}
sizes="(max-width: 640px) 92vw, (max-width: 1200px) 48vw, 620px"
                    alt={t(fest.name)}
                    loading="lazy"
                    className="w-full h-52 object-cover"
                  />
                  <div className="p-6 space-y-2.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5A623]">
                      <Calendar className="w-3.5 h-3.5" />
                      {t(fest.lunarTiming)}
                    </span>
                    <h3 className={`font-display text-2xl font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                      {t(fest.name)}
                    </h3>
                    <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                      {t(fest.description)}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-2 border-t border-[#2E0B14]/15 flex items-center justify-between text-xs">
                  <span className="text-[#2E0B14]/75">{teLabel(fest.season, lang)}</span>
                  <a
                    href={fest.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#2E0B14] hover:text-[#F5A623]"
                  >
                    <span>{t({ en: 'Official Dates', te: 'తేదీల వివరాలు' })}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Crowd / best-time-to-visit guide (approximate, from festival calendar) */}
      <section className="py-16 bg-[#FBF7F0]/70 border-t border-[#2E0B14]/20" id="best-time">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            icon="clock"
            eyebrow={{ en: 'PLAN AROUND THE CROWDS', te: 'రద్దీని బట్టి ప్రణాళిక' }}
            title={{ en: 'Best Time to Visit (Approximate)', te: 'సందర్శనకు అనుకూల సమయాలు (సుమారు)' }}
            subtitle={{
              en: 'Derived from the temple festival calendar so you can pick a grand utsavam or a quieter day.',
              te: 'ఉత్సవ క్యాలెండర్ ఆధారంగా, మీకు అనుకూలమైన రోజును ఎంచుకోండి.',
            }}
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CROWD_GUIDE.map((tier) => {
              const Icon = tier.id === 'peak' ? TrendingUp : tier.id === 'busy' ? Users : Leaf;
              return (
                <article key={tier.id} className="heritage-card p-6 flex flex-col">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-md ${
                        tier.id === 'peak'
                          ? 'bg-[#2E0B14] text-[#F5A623]'
                          : tier.id === 'busy'
                            ? 'bg-[#F5A623]/25 text-[#2E0B14]'
                            : 'bg-[#2E0B14]/10 text-[#2E0B14]'
                      }`}
                    >
                      <Icon className="w-4.5 h-4.5" />
                    </span>
                    <h3 className={`font-display text-lg font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                      {t(tier.level)}
                    </h3>
                  </div>
                  {tier.summary && (
                    <p className={`mt-3 text-sm text-[#2E0B14]/75 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                      {t(tier.summary)}
                    </p>
                  )}
                  {tier.periods.length > 0 && (
                    <ul className="mt-4 space-y-3.5">
                      {tier.periods.map((p) => (
                        <li key={p.name.en} className="border-t border-[#2E0B14]/12 pt-3">
                          <p className={`text-sm font-semibold text-[#2E0B14] ${lang === 'te' ? 'font-telugu' : ''}`}>
                            {t(p.name)}
                          </p>
                          <p className={`text-xs font-semibold text-[#F5A623] mt-0.5 ${lang === 'te' ? 'font-telugu' : ''}`}>
                            {t(p.when)}
                          </p>
                          <p className={`text-xs text-[#2E0B14]/70 mt-1 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                            {t(p.why)}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
          <p className={`mt-6 text-xs text-[#2E0B14]/75 leading-relaxed rounded-md border border-[#F5A623]/50 bg-[#F5A623]/10 px-4 py-3 ${lang === 'te' ? 'font-telugu' : ''}`}>
            {t(CROWD_GUIDE_DISCLAIMER)}
          </p>
        </div>
      </section>

      {/* Annual Lunar Calendar Overview (No Invented Future Dates) */}
      <section className="py-16 bg-[#FBF7F0]/70 border-t border-[#2E0B14]/20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'LUNAR PANCHANGAM TRADITION', te: 'మాసాల వారీ ఉత్సవ పట్టిక' }}
            title={{ en: 'Recurring Annual Festival Calendar', te: 'వార్షిక తిథి & మాస ఉత్సవ క్రమం' }}
            subtitle={{
              en: 'Observed according to the Telugu Lunar Panchangam; exact Gregorian dates each year are announced on annavaramdevasthanam.nic.in.',
              te: 'తెలుగు పంచాంగ తిథుల ప్రకారం నిర్వహించబడతాయి; ప్రతి సంవత్సరం ఖచ్చితమైన తేదీలు అధికారిక వెబ్‌సైట్‌లో ప్రకటించబడతాయి.',
            }}
          />
          <div className="mt-8 overflow-x-auto rounded-lg border border-[#2E0B14]/30 bg-[#FBF7F0]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#2E0B14] text-[#F5A623]">
                <tr>
                  <th className="p-4 w-16">#</th>
                  <th className="p-4">{t({ en: 'Festival / Lunar Occasion', te: 'ఉత్సవం / తిథి' })}</th>
                  <th className="p-4">{t({ en: 'Function Held on Festival Day', te: 'నిర్వహించే విశేష పూజలు' })}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2E0B14]/15">
                {OFFICIAL_FESTIVAL_CALENDAR_13.map((row) => (
                  <tr key={row.sl}>
                    <td className="p-4 font-mono font-semibold text-[#2E0B14]/75">{row.sl}</td>
                    <td className="p-4 font-semibold text-[#2E0B14]">{row.festival}</td>
                    <td className="p-4 text-[#2E0B14]/80">{row.ritual}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[#2E0B14]/75">
            {t({ en: `Last verified: ${VERIFICATION_DATE}, against the official Fairs & Festivals page (all 13 items match).`, te: `చివరిగా ధృవీకరించిన తేదీ: ${VERIFICATION_DATE}, అధికారిక ఉత్సవాల పేజీతో (13 అంశాలు సరిపోయాయి).` })}
          </p>
          <div className="mt-4 text-right">
            <a
              href="https://www.annavaramdevasthanam.nic.in/SideMenu/FairsFestivals?Length=18"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E0B14] underline hover:text-[#F5A623]"
            >
              <span>{t({ en: 'Official Fairs & Festivals Page (NIC)', te: 'అధికారిక ఉత్సవాల పేజీ (NIC)' })}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2027 approximate dates and today's tithi */}
      <section className="py-16 bg-[#FBF7F0] border-t border-[#2E0B14]/20" id="dates-2027">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'CALENDAR', te: 'క్యాలెండర్' }}
            title={{ en: 'Festival Dates for 2027 (Approximate)', te: '2027 ఉత్సవాల తేదీలు (సుమారు)' }}
          />
          <TodayChip className="mt-6 !px-0 sm:!px-0 lg:!px-0" />
          <Festivals2027 />
        </div>
      </section>

      {/* Teppotsavam illustration */}
      <section className="py-16 bg-[#FBF7F0]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          <SectionHeading
            eyebrow={{ en: 'KARTIKA MASAM', te: 'కార్తీక మాసం' }}
            title={{ en: 'Pampa Teppotsavam, Illustrated', te: 'పంపా తెప్పోత్సవం (చిత్రణ)' }}
          />
          <IllustrativeVideo
            src="/media/teppotsavam-illustrative.mp4"
            poster="/images/media/teppotsavam-illustrative.webp"
            alt="Illustration of a lit swan-shaped float on the Pampa reservoir at night"
            caption="AI-made illustration of a lit float on the water. Not an official photo of the event."
          />
        </div>
      </section>

      {/* Video Highlights */}
      <section className="py-16 bg-[#2E0B14] text-[#FBF7F0]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <SectionHeading
            eyebrow={{ en: 'UTSAVAM VISUALS', te: 'ఉత్సవ దృశ్యాలు' }}
            title={{ en: 'Ratnagiri Temple Film & Official Channel', te: 'రత్నగిరి ఆలయ దృశ్యమాలిక' }}
            dark
          />
          <div className="rounded-lg overflow-hidden border border-[#F5A623]/40 bg-[#2E0B14] shadow-2xl">
            <video
              controls
              playsInline
              poster="/images/temple/complex-view.webp"
              className="w-full max-h-[480px] object-cover"
            >
              <source src="/media/ratnagiri-heritage-film.mp4" type="video/mp4" />
            </video>
          </div>
          <a
            href={OFFICIAL_PORTALS.youtubeLive}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#F5A623] text-[#2E0B14] text-sm font-semibold"
          >
            <PlayCircle className="w-4 h-4" />
            <span>{t({ en: 'Watch Festival Archives on @AnnavaramDevasthanamLive', te: 'అధికారిక యూట్యూబ్‌లో ఉత్సవాలు చూడండి' })}</span>
          </a>
        </div>
      </section>
    </main>
  );
};
