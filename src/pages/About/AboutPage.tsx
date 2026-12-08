import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PageHero } from '../../components/Hero/PageHero';
import { SectionHeading } from '../../components/Cards/SectionHeading';
import { ARCHITECTURE_FEATURES, RATNAGIRI_STORY, TEMPLE_INTRO } from '../../data/temple';

export const AboutPage: React.FC = () => {
  const { t, lang } = useLanguage();

  return (
    <main>
      <PageHero
        eyebrow={{ en: 'HERITAGE & STHALA PURANA', te: 'ఆలయ చరిత్ర & స్థల పురాణం' }}
        title={{ en: 'About Annavaram Devasthanam', te: 'అన్నవరం దేవస్థానం విశేషాలు' }}
        subtitle={{
          en: 'Discover the sacred 1891 origin, Trimurtyatmaka sanctum, chariot architecture, and Ratnagiri Hill heritage.',
          te: '1891 నాటి ఆవిర్భావ గాథ, త్రిమూర్త్యాత్మక గర్భాలయం, రథాకృతి నిర్మాణం మరియు రత్నగిరి వైభవం.',
        }}
        breadcrumb={{ en: 'About the Temple', te: 'ఆలయ విశేషాలు' }}
        image="/images/temple/temple-panorama.webp"
      />

      {/* Spiritual Significance */}
      <section id="history" className="py-16 sm:py-24 bg-[#F4EBDD]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              eyebrow={TEMPLE_INTRO.eyebrow}
              title={TEMPLE_INTRO.heading}
              align="left"
            />
            <div className={`space-y-4 text-[#29201B]/90 editorial-prose ${lang === 'te' ? 'font-telugu' : ''}`}>
              {TEMPLE_INTRO.paragraphs.map((p, idx) => (
                <p key={idx}>{t(p)}</p>
              ))}
              <p>{t(RATNAGIRI_STORY.pampaNote)}</p>
            </div>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src="/images/temple/sanctum-deities.webp"
              alt="Sanctum Deities of Annavaram"
              className="rounded-2xl col-span-2 h-72 w-full object-cover border border-[#C49A52]/40 shadow-lg"
            />
            <img
              src="/images/temple/ratnagiri-hill-view.webp"
              alt="Ratnagiri Hill View"
              loading="lazy"
              className="rounded-xl h-44 w-full object-cover border border-[#74502F]/30"
            />
            <img
              src="/images/temple/hills-pampa-river.webp"
              alt="Pampa River Valley"
              loading="lazy"
              className="rounded-xl h-44 w-full object-cover border border-[#74502F]/30"
            />
          </div>
        </div>
      </section>

      {/* Architecture & Heritage Features */}
      <section id="architecture" className="py-16 sm:py-24 bg-[#EAE0D0]/70 border-y border-[#74502F]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'SACRED ARCHITECTURE', te: 'ఆలయ శిల్పకళ' }}
            title={{ en: 'Cosmic Chariot, Gopuram & Sundial', te: 'రథాకృతి ఆలయం, రాజగోపురం & నీడ గడియారం' }}
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {ARCHITECTURE_FEATURES.map((feat) => (
              <article key={feat.id} className="heritage-card bg-[#F4EBDD] overflow-hidden">
                <img
                  src={feat.image}
                  alt={t(feat.title)}
                  loading="lazy"
                  className="w-full h-60 object-cover"
                />
                <div className="p-6 space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#D58A36]">
                    {t(feat.subtitle)}
                  </p>
                  <h3 className={`font-display text-2xl font-semibold text-[#351018] ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(feat.title)}
                  </h3>
                  <p className={`text-sm text-[#76685A] leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(feat.description)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Historical Timeline */}
      <section id="timeline" className="py-16 sm:py-24 bg-[#351018] text-[#F4EBDD]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'CHRONICLE OF RATNAGIRI', te: 'కాలక్రమం' }}
            title={{ en: 'Historical & Spiritual Milestones', te: 'రత్నగిరి చారిత్రక మైలురాళ్ళు' }}
            dark
          />
          <div className="mt-12 space-y-6">
            {RATNAGIRI_STORY.timeline.map((item) => (
              <div
                key={item.year}
                className="rounded-2xl bg-[#521B25]/60 border border-[#C49A52]/35 p-6 sm:p-7 flex flex-col sm:flex-row gap-4 sm:gap-8 items-start"
              >
                <span className="shrink-0 px-4 py-1.5 rounded-full bg-[#C49A52] text-[#17100F] font-bold text-xs tracking-wider">
                  {item.year}
                </span>
                <div>
                  <h3 className={`font-display text-2xl font-semibold text-[#F4EBDD] ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(item.title)}
                  </h3>
                  <p className={`mt-2 text-sm text-[#F4EBDD]/85 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t(item.description)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link
              to="/darshan-sevas"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C49A52] text-[#17100F] text-sm font-semibold"
            >
              <span>{t({ en: 'Explore Darshan & Sevas', te: 'దర్శనం & సేవలు చూడండి' })}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/stay-guide"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#521B25] text-[#F4EBDD] border border-[#C49A52]/40 text-sm font-semibold"
            >
              <span>{t({ en: 'Plan Your Visit', te: 'యాత్రా మార్గదర్శి' })}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};
