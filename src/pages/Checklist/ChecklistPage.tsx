import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Circle, Printer, RotateCcw, ShieldCheck, ExternalLink } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PageHero } from '../../components/Hero/PageHero';
import { SectionHeading } from '../../components/Cards/SectionHeading';
import { CHECKLIST_GROUPS } from '../../data/checklist';
import { linkifyPhones } from '../../lib/phoneLink';
import { CODE_OF_CONDUCT } from '../../data/devasthanamServices';
import { OFFICIAL_PORTALS, VERIFICATION_DATE } from '../../data/officialLinks';

const STORAGE_KEY = 'annavaram-checklist-v1';

const loadChecked = (): Record<string, boolean> => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
};

export const ChecklistPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const [checked, setChecked] = useState<Record<string, boolean>>(loadChecked);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      /* storage unavailable */
    }
  }, [checked]);

  const total = useMemo(
    () => CHECKLIST_GROUPS.reduce((sum, g) => sum + g.items.length, 0),
    []
  );
  const doneCount = useMemo(
    () =>
      CHECKLIST_GROUPS.reduce(
        (sum, g) => sum + g.items.filter((i) => checked[i.id]).length,
        0
      ),
    [checked]
  );

  const toggle = (id: string) =>
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  const reset = () => setChecked({});

  const teluguFont = lang === 'te' ? 'font-telugu' : '';

  return (
    <main>
      <PageHero
        eyebrow={{ en: 'PILGRIM CHECKLIST', te: 'యాత్రికుల జాబితా' }}
        title={{ en: 'Prepare for Your Ratnagiri Yatra', te: 'రత్నగిరి యాత్రకు సిద్ధమవ్వండి' }}
        subtitle={{
          en: 'A printable checklist of what to bring, the dress code, and temple rules, compiled from official Devasthanam information.',
          te: 'తీసుకువెళ్లాల్సినవి, వస్త్రధారణ మరియు ఆలయ నియమాల ప్రింట్ చేసుకోగల జాబితా, అధికారిక దేవస్థానం సమాచారం ఆధారంగా.',
        }}
        breadcrumb={{ en: 'Pilgrim Checklist', te: 'యాత్రికుల జాబితా',
  hi: 'तीर्थयात्री सूची' }}
        image="/images/temple/entrance-arch.webp"
      />

      <section className="pt-8 pb-8 sm:pt-14 sm:pb-14 bg-[#FBF7F0]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={{ en: 'TICK OFF AS YOU PACK', te: 'సిద్ధమయ్యే కొద్దీ గుర్తు పెట్టండి' }}
            title={{ en: 'Your Visit Checklist', te: 'మీ యాత్రా జాబితా' }}
          />

          {/* Progress + actions */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 no-print">
            <p className={`text-sm font-semibold text-[#2E0B14]/80 ${teluguFont}`}>
              {t({ en: `${doneCount} of ${total} done`, te: `${total}లో ${doneCount} పూర్తయ్యాయి` })}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={reset}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#2E0B14]/30 text-xs font-semibold text-[#2E0B14] hover:bg-[#2E0B14]/10 transition-colors cursor-pointer relative after:content-[''] after:absolute after:inset-x-0 after:-inset-y-[6px] ${teluguFont}`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {t({ en: 'Reset', te: 'రీసెట్' })}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#2E0B14] text-[#F5A623] border border-[#F5A623]/50 text-xs font-semibold hover:bg-[#2E0B14]/90 transition-colors cursor-pointer relative after:content-[''] after:absolute after:inset-x-0 after:-inset-y-[6px] ${teluguFont}`}
              >
                <Printer className="w-3.5 h-3.5" />
                {t({ en: 'Print checklist', te: 'జాబితాను ప్రింట్ చేయండి' })}
              </button>
            </div>
          </div>
          <div className="mt-3 h-1.5 rounded-full bg-[#2E0B14]/10 overflow-hidden no-print" aria-hidden="true">
            <div
              className="h-full bg-[#F5A623] transition-[width] duration-300"
              style={{ width: `${total ? (doneCount / total) * 100 : 0}%` }}
            />
          </div>

          {/* Groups */}
          <div className="mt-10 space-y-10">
            {CHECKLIST_GROUPS.map((group) => {
              const groupDone = group.items.filter((i) => checked[i.id]).length;
              return (
                <section key={group.id} aria-labelledby={`cg-${group.id}`} className="heritage-card p-6 sm:p-8">
                  <div className="flex items-baseline justify-between gap-3 border-b border-[#2E0B14]/15 pb-3">
                    <h2
                      id={`cg-${group.id}`}
                      className={`font-display text-xl sm:text-2xl font-semibold text-[#2E0B14] ${teluguFont}`}
                    >
                      {t(group.title)}
                    </h2>
                    <span className="text-xs font-semibold text-[#2E0B14]/60 whitespace-nowrap">
                      {groupDone}/{group.items.length}
                    </span>
                  </div>
                  {group.note && (
                    <p className={`mt-3 text-sm text-[#2E0B14]/75 leading-relaxed ${teluguFont}`}>
                      {t(group.note)}
                    </p>
                  )}
                  <ul className="mt-4 space-y-2.5">
                    {group.items.map((item) => {
                      const isDone = !!checked[item.id];
                      return (
                        <li key={item.id}>
                          <label
                            className={`flex items-start gap-3 rounded-md px-3 py-2.5 cursor-pointer transition-colors ${
                              isDone ? 'bg-[#F5A623]/15' : 'hover:bg-[#2E0B14]/5'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isDone}
                              onChange={() => toggle(item.id)}
                              className="peer sr-only"
                            />
                            <span aria-hidden="true" className="mt-0.5 shrink-0 text-[#F5A623]">
                              {isDone ? (
                                <CheckCircle2 className="w-5 h-5" />
                              ) : (
                                <Circle className="w-5 h-5 text-[#2E0B14]/40" />
                              )}
                            </span>
                            <span
                              className={`text-sm leading-relaxed ${
                                isDone
                                  ? 'text-[#2E0B14]/55 line-through'
                                  : 'text-[#2E0B14]/85'
                              } ${teluguFont}`}
                            >
                              {linkifyPhones(t(item.text))}
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              );
            })}
          </div>

          {/* Temple rules: official code of conduct */}
          <section aria-labelledby="temple-rules" className="mt-14">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-6 h-6 text-[#F5A623]" />
              <h2
                id="temple-rules"
                className={`font-display text-2xl sm:text-3xl font-semibold text-[#2E0B14] ${teluguFont}`}
              >
                {t({ en: 'Temple Rules (Official Code of Conduct)', te: 'ఆలయ నియమాలు (అధికారిక ఆచార సంహిత)' })}
              </h2>
            </div>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="heritage-card p-6">
                <h3 className={`font-semibold text-[#2E0B14] text-base mb-3 ${teluguFont}`}>
                  {t({ en: 'Please do', te: 'చేయవలసినవి' })}
                </h3>
                <ul className="space-y-2.5 list-disc list-inside">
                  {CODE_OF_CONDUCT.dos.map((rule, i) => (
                    <li key={i} className={`text-sm text-[#2E0B14]/80 leading-relaxed ${teluguFont}`}>
                      {t(rule)}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="heritage-card p-6">
                <h3 className={`font-semibold text-[#2E0B14] text-base mb-3 ${teluguFont}`}>
                  {t({ en: "Please don't", te: 'చేయకూడనివి' })}
                </h3>
                <ul className="space-y-2.5 list-disc list-inside">
                  {CODE_OF_CONDUCT.donts.map((rule, i) => (
                    <li key={i} className={`text-sm text-[#2E0B14]/80 leading-relaxed ${teluguFont}`}>
                      {t(rule)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Source note */}
          <div className="mt-10 rounded-md border border-[#F5A623]/50 bg-[#F5A623]/10 px-5 py-4">
            <p className={`text-xs sm:text-sm text-[#2E0B14]/80 leading-relaxed ${teluguFont}`}>
              {t({
                en: `Compiled from this site's verified data, sourced from the official Devasthanam and AP Government portals. Last verified ${VERIFICATION_DATE}.`,
                te: `ఈ సైట్ ధృవీకరించిన సమాచారం నుండి సంకలనం; అధికారిక దేవస్థానం మరియు ఏపీ ప్రభుత్వ పోర్టళ్ల ఆధారంగా. చివరిగా ధృవీకరించిన తేదీ ${VERIFICATION_DATE}.`,
              })}{' '}
              <a
                href={OFFICIAL_PORTALS.devasthanamHome}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#2E0B14] hover:text-[#F5A623] underline underline-offset-2"
              >
                annavaramdevasthanam.nic.in
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};
