import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, FileText, Info, Landmark, Megaphone, PlayCircle, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { PageHero } from '../../components/Hero/PageHero';
import { SectionHeading } from '../../components/Cards/SectionHeading';
import { OFFICIAL_CONTACTS, OFFICIAL_PORTALS } from '../../data/officialLinks';
import { OFFICIAL_ANNOUNCEMENTS } from '../../data/announcements';

// Everything on these pages comes from the Devasthanam's own pages or the
// Devasthanam's own YouTube channel. Where the official site publishes nothing,
// the page says so instead of filling the gap with a guess.
const CHECKED = '15 December 2026';
const DONATIONS_URL = 'https://annavaramdevasthanam.nic.in/Home/Donations';
const TRUST_BOARD_URL = 'https://annavaramdevasthanam.nic.in/SideMenu/TrustBoard?Length=18';
const RTI_URL = 'https://annavaramdevasthanam.nic.in/Home/RTI';
const ANNADHANAM_URL = 'https://annavaramdevasthanam.nic.in/SideMenu/Annadhanam?Length=18';

const Section: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark = false }) => (
  <section className={`pt-8 pb-8 sm:pt-14 sm:pb-14 ${dark ? 'bg-[#2E0B14] text-[#FBF7F0]' : 'bg-[#FBF7F0]'}`}>
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
  </section>
);

const Note: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { lang } = useLanguage();
  return (
    <p className={`mt-6 rounded-lg border border-[#2E0B14]/25 bg-[#FBF7F0] p-4 text-xs text-[#2E0B14]/80 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}>
      {children}
    </p>
  );
};

const SourceLine: React.FC<{ href: string; label: string }> = ({ href, label }) => (
  <p className="mt-3 text-xs text-[#2E0B14]/70">
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#F5A623]">
      {label}
    </a>
  </p>
);

/* ------------------------------------------------------------------ donations */

// Mirrors the Devasthanam's own donations table row for row: same order, same
// scheme names, same bank, IFSC, account and UPI or online-portal column. Do not
// edit a digit here without reading it back off the official page first.
const DONATION_SCHEMES: Array<{
  scheme: { en: string; te: string };
  bank: string;
  ifsc: string;
  account: string;
  upi?: string;
}> = [
  {
    scheme: { en: 'Satya Deva Donations Scheme', te: 'సత్యదేవ విరాళాల పథకం' },
    bank: 'State Bank of India, Annavaram',
    ifsc: 'SBIN0002690',
    account: '11313336151',
    upi: 'eosvvsd@sbi',
  },
  {
    scheme: { en: 'Cottage Donations Scheme', te: 'కాటేజ్ విరాళాల పథకం' },
    bank: 'State Bank of India',
    ifsc: 'SBIN0021804',
    account: '37460007010',
  },
  {
    scheme: { en: 'Gosamrakshana Scheme', te: 'గోసంరక్షణ పథకం' },
    bank: 'State Bank of India',
    ifsc: 'SBIN0002690',
    account: '35271817412',
  },
  {
    scheme: { en: 'Diamond Crown Scheme', te: 'డైమండ్ కిరీట పథకం' },
    bank: 'State Bank of India',
    ifsc: 'SBIN0002690',
    account: '35271817412',
  },
  {
    scheme: { en: 'E-Hundi', te: 'ఇ-హుండీ' },
    bank: 'State Bank of India, Annavaram',
    ifsc: 'SBIN0002690',
    account: '11313336151',
    upi: 'eosvvsd@sbi',
  },
  {
    scheme: { en: 'E-Hundi', te: 'ఇ-హుండీ' },
    bank: 'Union Bank Of India',
    ifsc: 'UBIN0800295',
    account: '002912010000037',
  },
  {
    scheme: { en: 'Sri Swami Vari Abhishekam (On the day of Makha Nakshatram)', te: 'శ్రీ స్వామివారి అభిషేకం (మఖ నక్షత్రం రోజు)' },
    bank: 'HDFC BANK',
    ifsc: 'HDFC0004010',
    account: '50100143509400',
  },
];

const ANNADANAM_TIERS = [
  { tier: { en: 'Maharajaposhakulu', te: 'మహారాజపోషకులు' }, amount: '₹1,00,000 and above' },
  { tier: { en: 'Rajaposhakulu', te: 'రాజపోషకులు' }, amount: '₹50,000 – ₹1,00,000' },
  { tier: { en: 'Poshakulu', te: 'పోషకులు' }, amount: '₹10,000 – ₹50,000' },
  { tier: { en: 'Daatalu', te: 'దాతలు' }, amount: '₹1,000 – ₹10,000' },
];

export const DonationsPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const telugu = lang === 'te' ? 'font-telugu' : '';
  return (
    <main>
      <PageHero
        eyebrow={{ en: 'ANNADANAM · GOSAMRAKSHANA · SCHEMES', te: 'అన్నదానం · గోసంరక్షణ · పథకాలు' }}
        title={{ en: 'Donations to the Devasthanam', te: 'దేవస్థానానికి విరాళాలు' }}
        subtitle={{
          en: 'The donation schemes, bank accounts and UPI details exactly as the Devasthanam publishes them, with the official page linked for every scheme.',
          te: 'దేవస్థానం ప్రచురించిన విరాళాల పథకాలు, బ్యాంకు ఖాతాలు, UPI వివరాలు, ప్రతి పథకానికి అధికారిక పేజీ లింకుతో.',
        }}
        breadcrumb={{ en: 'Donations', te: 'విరాళాలు' }}
        image="/images/official/annadanam.webp"
      />

      <Section>
        <SectionHeading
          icon="kalash"
          eyebrow={{ en: 'VERIFIED FROM THE DEVASTHANAM', te: 'దేవస్థానం నుండి ధృవీకరించినది' }}
          title={{ en: 'Donation schemes and bank details', te: 'విరాళాల పథకాలు, బ్యాంకు వివరాలు' }}
          subtitle={{
            en: 'Transcribed from the Devasthanam donations page. The temple office is the authority on these details; check them on the official site before you transfer anything.',
            te: 'దేవస్థానం విరాళాల పేజీ నుండి యథాతథంగా తీసుకోబడింది. ఈ వివరాలకు ఆలయ కార్యాలయమే అధికారం; డబ్బు పంపే ముందు అధికారిక సైట్‌లో నిర్ధారించుకోండి.',
          }}
        />

        <div className="mt-8 overflow-x-auto rounded-lg border border-[#2E0B14]/30" role="region" tabIndex={0} aria-label={t({ en: 'Donation schemes table, scrollable', te: 'విరాళాల పథకాల పట్టిక' })}>
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#2E0B14] text-[#F5A623]">
              <tr>
                <th className="p-3">{t({ en: 'Scheme', te: 'పథకం' })}</th>
                <th className="p-3">{t({ en: 'Bank', te: 'బ్యాంకు' })}</th>
                <th className="p-3">IFSC</th>
                <th className="p-3">{t({ en: 'Account number', te: 'ఖాతా సంఖ్య' })}</th>
                <th className="p-3">{t({ en: 'UPI / online', te: 'UPI / ఆన్‌లైన్' })}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2E0B14]/15 bg-[#FBF7F0]">
              {DONATION_SCHEMES.map((row, i) => (
                <tr key={`${row.scheme.en}-${i}`}>
                  <td className={`p-3 font-medium text-[#2E0B14] ${telugu}`}>{t(row.scheme)}</td>
                  <td className="p-3 text-[#2E0B14]/80">{row.bank}</td>
                  <td className="p-3 font-mono text-[11px] text-[#2E0B14]">{row.ifsc}</td>
                  <td className="p-3 font-mono text-[11px] text-[#2E0B14]">{row.account}</td>
                  <td className="p-3 font-mono text-[11px] text-[#2E0B14]">
                    {row.upi ?? (
                      <a
                        href={OFFICIAL_PORTALS.apTemplesBooking}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-[#F5A623]"
                      >
                        {t({ en: 'AP Temples portal', te: 'ఏపీ టెంపుల్స్ పోర్టల్' })}
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <SourceLine href={DONATIONS_URL} label={t({ en: 'Official donations page (annavaramdevasthanam.nic.in)', te: 'అధికారిక విరాళాల పేజీ' })} />
        <Note>
          {t({
            en: 'This guide never collects money and has no payment page. If a link here ever leads somewhere other than the Devasthanam or the AP Temples portal, do not pay.',
            te: 'ఈ గైడ్ ఎప్పుడూ డబ్బు స్వీకరించదు, పేమెంట్ పేజీ లేదు. ఇక్కడి లింకు దేవస్థానం లేదా ఏపీ టెంపుల్స్ పోర్టల్ కాకుండా వేరే చోటికి తీసుకెళ్తే డబ్బు పంపవద్దు.',
          })}
        </Note>
      </Section>

      <Section dark>
        <SectionHeading
          icon="lamp"
          eyebrow={{ en: 'NITYA ANNADHANAM', te: 'నిత్య అన్నదానం' }}
          title={{ en: 'The Annadana Prasadam trust', te: 'అన్నదాన ప్రసాద ట్రస్ట్' }}
          subtitle={{
            en: 'Free annadanam is served every day at the temple, funded by the interest on the trust corpus and by devotees. The Devasthanam publishes four donor tiers.',
            te: 'ఆలయంలో ప్రతిరోజూ ఉచిత అన్నదానం జరుగుతుంది; ట్రస్ట్ నిధుల వడ్డీ, భక్తుల విరాళాలతో ఇది నడుస్తుంది. దేవస్థానం నాలుగు దాత స్థాయిలను ప్రచురించింది.',
          }}
          dark
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ANNADANAM_TIERS.map((row) => (
            <div key={row.tier.en} className="rounded-lg border border-[#F5A623]/35 bg-[#2E0B14] p-5">
              <p className={`font-display text-xl font-semibold text-[#F5A623] ${telugu}`}>{t(row.tier)}</p>
              <p className="mt-1 text-sm text-[#FBF7F0]/85">{row.amount}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-[#FBF7F0]/80">
          <a href={ANNADHANAM_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#F5A623]">
            {t({ en: 'Official Annadhanam page', te: 'అధికారిక అన్నదానం పేజీ' })}
          </a>
        </p>
        <p className="mt-2 text-xs text-[#FBF7F0]/70">
          {t({
            en: 'The Devasthanam states that donations to the Annadana Prasadam scheme are exempt under Section 80G of the Income Tax Act. Confirm the receipt with the office.',
            te: 'అన్నదాన ప్రసాద పథకం విరాళాలు ఆదాయపు పన్ను చట్టం సెక్షన్ 80G కింద మినహాయింపు అని దేవస్థానం పేర్కొంది. రసీదు విషయంలో కార్యాలయంలో నిర్ధారించుకోండి.',
          })}
        </p>
      </Section>

      <Section>
        <SectionHeading
          icon="lotus"
          eyebrow={{ en: 'HOW TO DONATE ONLINE', te: 'ఆన్‌లైన్ విరాళం' }}
          title={{ en: 'The official online route', te: 'అధికారిక ఆన్‌లైన్ మార్గం' }}
          subtitle={{
            en: 'The Devasthanam routes online seva and donation payments through the AP Temples portal. Donation enquiries at the temple are handled by the superintendent on 9491249990.',
            te: 'ఆన్‌లైన్ సేవలు, విరాళాల చెల్లింపులను దేవస్థానం ఏపీ టెంపుల్స్ పోర్టల్ ద్వారా నిర్వహిస్తుంది. విరాళాల విచారణలకు సూపరింటెండెంట్ 9491249990.',
          }}
        />
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={OFFICIAL_PORTALS.apTemplesBooking}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#2E0B14] px-6 py-3 text-sm font-semibold text-[#FBF7F0]"
          >
            <Landmark className="h-4 w-4 text-[#F5A623]" />
            {t({ en: 'AP Temples portal', te: 'ఏపీ టెంపుల్స్ పోర్టల్' })}
          </a>
          <Link to="/faq-contact" className="inline-flex items-center gap-2 rounded-md border border-[#2E0B14]/40 px-6 py-3 text-sm font-semibold text-[#2E0B14]">
            {t({ en: 'Temple phone numbers', te: 'ఆలయ ఫోన్ నంబర్లు' })}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <Note>
          {t({
            en: `Checked against the Devasthanam pages on ${CHECKED}. This is an unofficial guide; the Devasthanam's own page is the authority.`,
            te: `${CHECKED} నాటికి దేవస్థానం పేజీలతో సరిపోల్చి చూశాము. ఇది అనధికారిక గైడ్; అధికారం దేవస్థానం పేజీదే.`,
          })}
        </Note>
      </Section>
    </main>
  );
};

/* -------------------------------------------------------------------- notices */

export const NoticesPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const telugu = lang === 'te' ? 'font-telugu' : '';
  return (
    <main>
      <PageHero
        eyebrow={{ en: 'TEMPLE ANNOUNCEMENTS', te: 'ఆలయ ప్రకటనలు' }}
        title={{ en: 'Notices', te: 'ప్రకటనలు' }}
        subtitle={{
          en: 'What the Devasthanam currently announces, and an honest note on what it does not publish.',
          te: 'దేవస్థానం ప్రస్తుతం ప్రకటిస్తున్న విషయాలు, ప్రచురించని విషయాలపై నిజాయితీ గమనిక.',
        }}
        breadcrumb={{ en: 'Notices', te: 'ప్రకటనలు' }}
        image="/images/temple/east-gopuram-01.webp"
      />

      <Section>
        <SectionHeading
          icon="bell"
          eyebrow={{ en: 'WHAT THE OFFICIAL SITE SAYS TODAY', te: 'అధికారిక సైట్ ఇప్పుడు చెప్పేది' }}
          title={{ en: 'Standing announcements', te: 'శాశ్వత ప్రకటనలు' }}
          subtitle={{
            en: 'The Devasthanam announces through its home page and the temple notice boards rather than a dated notices archive. These are the standing announcements it publishes, kept with their verification date.',
            te: 'దేవస్థానం తన హోమ్ పేజీ, ఆలయ నోటీసు బోర్డుల ద్వారా ప్రకటిస్తుంది; తేదీలతో ప్రకటనల ఆర్కైవ్ లేదు. అది ప్రచురించే శాశ్వత ప్రకటనలు ఇక్కడ, ధృవీకరణ తేదీతో.',
          }}
        />
        <div className="mt-8 space-y-4">
          {OFFICIAL_ANNOUNCEMENTS.map((item) => (
            <article key={item.id} className="heritage-card p-5 sm:p-6">
              <p className="text-[10px] uppercase tracking-widest text-[#F5A623]">{t(item.category)}</p>
              <h3 className={`mt-1 font-display text-xl font-semibold text-[#2E0B14] ${telugu}`}>{t(item.title)}</h3>
              <p className={`mt-2 text-sm text-[#2E0B14]/80 leading-relaxed ${telugu}`}>{t(item.summary)}</p>
              <p className="mt-3 text-xs text-[#2E0B14]/65">
                {t({ en: 'Verified', te: 'ధృవీకరించినది' })}: {item.verifiedDate} ·{' '}
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#F5A623]">
                  {t({ en: 'official source', te: 'అధికారిక మూలం' })}
                </a>
              </p>
            </article>
          ))}
        </div>
        <Note>
          {t({
            en: `We looked for a dated notices page on annavaramdevasthanam.nic.in on ${CHECKED} and found none. This page is not a substitute for the temple notice board: for a closure, a change of timing or a festival arrangement, call the temple office before you travel.`,
            te: `${CHECKED} నాడు annavaramdevasthanam.nic.in లో తేదీలతో కూడిన నోటీసు పేజీ కోసం చూశాము, లేదు. ఈ పేజీ ఆలయ నోటీసు బోర్డుకు ప్రత్యామ్నాయం కాదు: ఆలయ మూసివేత, వేళల మార్పు, ఉత్సవ ఏర్పాట్ల కోసం ప్రయాణానికి ముందు ఆలయ కార్యాలయానికి ఫోన్ చేయండి.`,
          })}
        </Note>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={OFFICIAL_PORTALS.devasthanamHome} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-[#2E0B14] px-5 py-2.5 text-xs font-semibold text-[#FBF7F0]">
            <Megaphone className="h-4 w-4 text-[#F5A623]" />
            {t({ en: 'Official site home page', te: 'అధికారిక సైట్ హోమ్ పేజీ' })}
          </a>
          <a href={`tel:${OFFICIAL_CONTACTS.primaryPhones[0].replace(/-/g, '')}`} className="inline-flex items-center gap-2 rounded-md border border-[#2E0B14]/40 px-5 py-2.5 text-xs font-semibold text-[#2E0B14]">
            {t({ en: 'Temple office', te: 'ఆలయ కార్యాలయం' })}: {OFFICIAL_CONTACTS.primaryPhones[0]}
          </a>
        </div>
      </Section>
    </main>
  );
};

/* -------------------------------------------------------------------- tenders */

export const TendersPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const telugu = lang === 'te' ? 'font-telugu' : '';
  return (
    <main>
      <PageHero
        eyebrow={{ en: 'PROCUREMENT', te: 'కొనుగోళ్లు' }}
        title={{ en: 'Tenders', te: 'టెండర్లు' }}
        subtitle={{
          en: 'No tender list is published by the Devasthanam today. Here is where tenders for the temple actually appear, and how to ask.',
          te: 'ఈ రోజు దేవస్థానం టెండర్ల జాబితా ప్రచురించడం లేదు. టెండర్లు వాస్తవంగా ఎక్కడ వస్తాయి, ఎలా అడగాలి అనేది ఇక్కడ.',
        }}
        breadcrumb={{ en: 'Tenders', te: 'టెండర్లు' }}
        image="/images/official/transport.webp"
      />

      <Section>
        <div className="heritage-card p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#F5A623]" />
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-semibold text-[#2E0B14]">
                {t({ en: 'We found no published tender list', te: 'ప్రచురిత టెండర్ల జాబితా కనబడలేదు' })}
              </h2>
              <p className={`text-sm text-[#2E0B14]/80 leading-relaxed ${telugu}`}>
                {t({
                  en: `On ${CHECKED} the Devasthanam site carried no tenders page and no tender notices. Rather than invent a list, this page says so and points you to the offices that do publish them.`,
                  te: `${CHECKED} నాడు దేవస్థానం సైట్‌లో టెండర్ల పేజీ గానీ టెండర్ నోటీసులు గానీ లేవు. జాబితా కల్పించడం కంటే ఇది నిజం చెప్పి, వాటిని ప్రచురించే కార్యాలయాలను చూపుతుంది.`,
                })}
              </p>
              <ul className={`space-y-2 text-sm text-[#2E0B14]/80 list-disc pl-5 ${telugu}`}>
                <li>
                  {t({
                    en: 'Andhra Pradesh Endowments Department, which administers this devasthanam, publishes departmental procurement through the state portals.',
                    te: 'ఈ దేవస్థానాన్ని నిర్వహించే ఆంధ్రప్రదేశ్ దేవాదాయ శాఖ తన కొనుగోళ్లను రాష్ట్ర పోర్టల్స్ ద్వారా ప్రచురిస్తుంది.',
                  })}
                </li>
                <li>
                  {t({
                    en: 'The temple office can tell you whether a particular work is out for tender and which office to approach.',
                    te: 'ఏదైనా పనికి టెండర్ ఉందా, ఏ కార్యాలయాన్ని సంప్రదించాలా అని ఆలయ కార్యాలయం చెబుతుంది.',
                  })}
                </li>
                <li>
                  {t({
                    en: 'We do not publish contact addresses for tender submissions. Get them in writing from the office, never from a forwarded message.',
                    te: 'టెండర్ సమర్పణ చిరునామాలు మేము ప్రచురించము. వాటిని కార్యాలయం నుండి లిఖితపూర్వకంగా తీసుకోండి, ఫార్వర్డ్ సందేశం నుండి కాదు.',
                  })}
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={OFFICIAL_PORTALS.devasthanamHome} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-[#2E0B14] px-5 py-2.5 text-xs font-semibold text-[#FBF7F0]">
            <FileText className="h-4 w-4 text-[#F5A623]" />
            {t({ en: 'Official site', te: 'అధికారిక సైట్' })}
          </a>
          <Link to="/faq-contact" className="inline-flex items-center gap-2 rounded-md border border-[#2E0B14]/40 px-5 py-2.5 text-xs font-semibold text-[#2E0B14]">
            {t({ en: 'Executive Officer contact', te: 'కార్యనిర్వహణాధికారి సంప్రదింపు' })}
          </Link>
        </div>
      </Section>
    </main>
  );
};

/* ------------------------------------------------------------------------ RTI */

export const RtiPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const telugu = lang === 'te' ? 'font-telugu' : '';
  return (
    <main>
      <PageHero
        eyebrow={{ en: 'RIGHT TO INFORMATION', te: 'సమాచార హక్కు' }}
        title={{ en: 'RTI at the Devasthanam', te: 'దేవస్థానంలో సమాచార హక్కు' }}
        subtitle={{
          en: 'How a right-to-information request reaches this devasthanam, what the official site publishes, and what it does not.',
          te: 'ఈ దేవస్థానానికి సమాచార హక్కు దరఖాస్తు ఎలా చేరుతుంది, అధికారిక సైట్ ఏమి ప్రచురిస్తుంది, ఏమి చేయదు.',
        }}
        breadcrumb={{ en: 'RTI', te: 'సమాచార హక్కు' }}
        image="/images/official/history.webp"
      />

      <Section>
        <SectionHeading
          icon="conch"
          eyebrow={{ en: 'THE PUBLIC AUTHORITY', te: 'ప్రజా అధికారి' }}
          title={{ en: 'Where a request goes', te: 'దరఖాస్తు ఎక్కడికి' }}
          subtitle={{
            en: 'The Devasthanam is administered by the Endowments Department, Government of Andhra Pradesh, under the Andhra Pradesh Charitable and Hindu Religious Institutions and Endowments Act, 1987.',
            te: 'ఈ దేవస్థానం ఆంధ్రప్రదేశ్ ప్రభుత్వ దేవాదాయ శాఖ పరిధిలో, ఆంధ్రప్రదేశ్ ధార్మిక, హిందూ మత సంస్థల ఎండోమెంట్ల చట్టం 1987 కింద నిర్వహించబడుతుంది.',
          }}
        />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="heritage-card p-6 space-y-3">
            <h3 className="font-display text-xl font-semibold text-[#2E0B14]">
              {t({ en: 'Written request', te: 'లిఖిత దరఖాస్తు' })}
            </h3>
            <p className={`text-sm text-[#2E0B14]/80 leading-relaxed ${telugu}`}>
              {t({ en: 'Send it to the office of the public authority:', te: 'ప్రజా అధికారి కార్యాలయానికి పంపండి:' })}
            </p>
            <p className={`text-sm text-[#2E0B14] ${telugu}`}>{t(OFFICIAL_CONTACTS.executiveOfficerTitle)}</p>
            <p className={`text-sm text-[#2E0B14]/80 ${telugu}`}>{t(OFFICIAL_CONTACTS.address)}</p>
            <p className="text-sm text-[#2E0B14]">
              <a href={`mailto:${OFFICIAL_CONTACTS.officialEmail}`} className="underline hover:text-[#F5A623]">
                {OFFICIAL_CONTACTS.officialEmail}
              </a>
            </p>
          </div>
          <div className="heritage-card p-6 space-y-3">
            <h3 className="font-display text-xl font-semibold text-[#2E0B14]">
              {t({ en: 'What the official page publishes', te: 'అధికారిక పేజీ ఏమి ప్రచురిస్తుంది' })}
            </h3>
            <p className={`text-sm text-[#2E0B14]/80 leading-relaxed ${telugu}`}>
              {t({
                en: `The Devasthanam keeps an RTI page on its own site. When we checked on ${CHECKED}, it did not name the Public Information Officer, the appellate authority, or a fee schedule. Ask the office for those names before you file.`,
                te: `${CHECKED} నాడు చూసినప్పుడు దేవస్థానం సైట్‌లోని RTI పేజీలో ప్రజా సమాచార అధికారి పేరు, అప్పీల్ అధికారి పేరు, రుసుము వివరాలు లేవు. దరఖాస్తు చేసే ముందు ఆ పేర్లను కార్యాలయంలో అడగండి.`,
              })}
            </p>
            <p className={`text-sm text-[#2E0B14]/80 leading-relaxed ${telugu}`}>
              {t({
                en: 'The application fee and the way it is paid follow the Andhra Pradesh Right to Information Rules; confirm the current amount at the office rather than trusting an old figure.',
                te: 'దరఖాస్తు రుసుము, చెల్లింపు విధానం ఆంధ్రప్రదేశ్ సమాచార హక్కు నిబంధనల ప్రకారం ఉంటాయి; పాత మొత్తాన్ని నమ్మకుండా కార్యాలయంలో నిర్ధారించుకోండి.',
              })}
            </p>
          </div>
        </div>
        <SourceLine href={RTI_URL} label={t({ en: 'Official RTI page (annavaramdevasthanam.nic.in)', te: 'అధికారిక RTI పేజీ' })} />
        <Note>
          {t({
            en: 'This page explains the route; it is not legal advice and it is not an official RTI portal. File with the Devasthanam office or the state RTI portal.',
            te: 'ఈ పేజీ మార్గాన్ని వివరిస్తుంది; ఇది న్యాయ సలహా కాదు, అధికారిక RTI పోర్టల్ కాదు. దేవస్థానం కార్యాలయం లేదా రాష్ట్ర RTI పోర్టల్‌లో దరఖాస్తు చేయండి.',
          })}
        </Note>
      </Section>
    </main>
  );
};

/* ----------------------------------------------------------------- trust board */

const TRUSTEES = [
  {
    name: 'Sri I. V. Rohit',
    role: { en: 'Founder Family Member and Chair Person', te: 'వ్యవస్థాపక కుటుంబ సభ్యుడు, చైర్ పర్సన్' },
  },
  {
    name: 'Sri V. Subbarao',
    role: { en: 'Deputy Collector and Executive Officer', te: 'డిప్యూటీ కలెక్టర్, కార్యనిర్వహణాధికారి' },
  },
];

export const TrustBoardPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const telugu = lang === 'te' ? 'font-telugu' : '';
  return (
    <main>
      <PageHero
        eyebrow={{ en: 'GOVERNANCE', te: 'పరిపాలన' }}
        title={{ en: 'Trust Board', te: 'ట్రస్ట్ బోర్డు' }}
        subtitle={{
          en: 'The board the Endowments Department constituted for this devasthanam, as published by the temple itself.',
          te: 'దేవాదాయ శాఖ ఈ దేవస్థానానికి ఏర్పాటు చేసిన బోర్డు, ఆలయం తన వెబ్‌సైట్‌లో ప్రచురించినట్టు.',
        }}
        breadcrumb={{ en: 'Trust Board', te: 'ట్రస్ట్ బోర్డు' }}
        image="/images/temple/complex-view.webp"
      />

      <Section>
        <SectionHeading
          icon="temple"
          eyebrow={{ en: 'CONSTITUTED 06.02.2023', te: '06.02.2023న ఏర్పాటు' }}
          title={{ en: 'Members published by the Devasthanam', te: 'దేవస్థానం ప్రచురించిన సభ్యులు' }}
          subtitle={{
            en: 'The order was issued under Section 15(1) of the Andhra Pradesh Charitable and Hindu Religious Institutions and Endowments Act, 1987. The Devasthanam page lists the members below.',
            te: 'ఈ ఉత్తర్వు ఆంధ్రప్రదేశ్ ధార్మిక, హిందూ మత సంస్థల ఎండోమెంట్ల చట్టం 1987 సెక్షన్ 15(1) కింద జారీ అయింది. దేవస్థానం పేజీలో ఉన్న సభ్యులు కింద ఉన్నారు.',
          }}
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {TRUSTEES.map((member) => (
            <div key={member.name} className="heritage-card p-6">
              <Building2 className="h-5 w-5 text-[#F5A623]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-xl font-semibold text-[#2E0B14]">{member.name}</h3>
              <p className={`mt-1 text-sm text-[#2E0B14]/80 ${telugu}`}>{t(member.role)}</p>
            </div>
          ))}
        </div>
        <SourceLine href={TRUST_BOARD_URL} label={t({ en: 'Official Trust Board page', te: 'అధికారిక ట్రస్ట్ బోర్డు పేజీ' })} />
        <Note>
          {t({
            en: `The official page shows these two entries when we checked on ${CHECKED}. A trust board usually has more members, and the office may not have published the full list. Treat this as what is published, not as the complete board.`,
            te: `${CHECKED} నాడు అధికారిక పేజీలో ఈ రెండు పేర్లే ఉన్నాయి. ట్రస్ట్ బోర్డులో సాధారణంగా మరిన్ని సభ్యులు ఉంటారు; పూర్తి జాబితా ప్రచురించి ఉండకపోవచ్చు. ఇది ప్రచురితమైనది మాత్రమే, పూర్తి బోర్డు కాదు.`,
          })}
        </Note>
      </Section>
    </main>
  );
};

/* ---------------------------------------------------------------- video gallery */

const OFFICIAL_VIDEOS = [
  {
    id: 'wRz0s99n5K8',
    title: {
      en: '136th Satyavidhiya appearance day of Sri Veera Venkata Satyanarayana Swamy',
      te: 'శ్రీ వీర వేంకట సత్యనారాయణ స్వామి 136వ సత్యవిధేయ ఆవిర్భావ దినోత్సవం',
    },
  },
  {
    id: 'adO11T8cugE',
    title: { en: 'Ugadi celebrations 2026 at the temple', te: 'ఆలయంలో ఉగాది వేడుకలు 2026' },
  },
  {
    id: 'M6t8UNW5jx0',
    title: { en: 'Rathasapthami Surya aradhana on the hill', te: 'రథసప్తమి సూర్య ఆరాధన' },
  },
  {
    id: 'Ktv--ml13Jw',
    title: { en: 'Bhogi and Sankranti celebrations', te: 'భోగి, సంక్రాంతి వేడుకలు' },
  },
  {
    id: 'sEuQsXKtuIM',
    title: { en: 'Koti Tulasi Patri Puja 2026', te: 'కోటి తులసి పత్రి పూజ 2026' },
  },
  {
    id: 'R7KEHE3gx3w',
    title: { en: 'Khadgamala Puja, a new Arjitha Seva at the Vanadurga temple', te: 'ఖడ్గమాల పూజ, వనదుర్గ ఆలయంలో కొత్త ఆర్జిత సేవ' },
  },
  {
    id: 'x5oZbfpRcFo',
    title: { en: 'Jathara mahotsavams at the Vanadurga Ammavari temple', te: 'వనదుర్గ అమ్మవారి ఆలయంలో జాతర మహోత్సవాలు' },
  },
  {
    id: 'hZLfmy9tEzU',
    title: { en: 'Invitation to the 2026 Kalyana Mahotsavam', te: '2026 కళ్యాణ మహోత్సవ ఆహ్వాన పత్రిక' },
  },
];

export const VideoGalleryPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const telugu = lang === 'te' ? 'font-telugu' : '';
  return (
    <main>
      <PageHero
        eyebrow={{ en: 'OFFICIAL CHANNEL · @AnnavaramDevasthanamLive', te: 'అధికారిక ఛానల్' }}
        title={{ en: 'Video Gallery', te: 'వీడియో గ్యాలరీ' }}
        subtitle={{
          en: 'Utsavams, sevas and temple life from the Devasthanam’s own YouTube channel, played here instead of sending you away to watch them.',
          te: 'దేవస్థానం సొంత యూట్యూబ్ ఛానల్ నుండి ఉత్సవాలు, సేవలు, ఆలయ దృశ్యాలు, ఇక్కడే చూడవచ్చు.',
        }}
        breadcrumb={{ en: 'Video Gallery', te: 'వీడియో గ్యాలరీ' }}
        image="/images/temple/sunset-ratnagiri.webp"
      />

      <Section>
        <SectionHeading
          icon="lamp"
          eyebrow={{ en: 'PLAYED FROM THE OFFICIAL CHANNEL', te: 'అధికారిక ఛానల్ నుండి' }}
          title={{ en: 'Recent videos from the Devasthanam', te: 'దేవస్థానం ఇటీవలి వీడియోలు' }}
          subtitle={{
            en: 'Each player is the Devasthanam’s own upload. We do not re-host, cut or re-upload any of them.',
            te: 'ప్రతి ప్లేయర్ దేవస్థానం సొంత అప్‌లోడ్. వాటిని మేము హోస్ట్ చేయము, కత్తిరించము, తిరిగి అప్‌లోడ్ చేయము.',
          }}
        />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {OFFICIAL_VIDEOS.map((video) => (
            <figure key={video.id} className="heritage-card overflow-hidden">
              <div className="aspect-video w-full bg-[#2E0B14]">
                <iframe
                  src={`https://www.youtube.com/embed/${video.id}`}
                  title={t(video.title)}
                  loading="lazy"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
              <figcaption className={`p-4 text-sm font-medium text-[#2E0B14] ${telugu}`}>{t(video.title)}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={OFFICIAL_PORTALS.youtubeLive}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#2E0B14] px-6 py-3 text-sm font-semibold text-[#FBF7F0]"
          >
            <PlayCircle className="h-4 w-4 text-[#F5A623]" />
            {t({ en: 'Open the channel on YouTube', te: 'యూట్యూబ్‌లో ఛానల్ తెరవండి' })}
          </a>
          <span className="inline-flex items-center gap-2 text-xs text-[#2E0B14]/70">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            {t({ en: 'Official Devasthanam uploads only', te: 'దేవస్థానం అధికారిక అప్‌లోడ్లు మాత్రమే' })}
          </span>
        </div>
        <Note>
          {t({
            en: `Titles are the channel’s own, and the list was taken from it on ${CHECKED}. A live darshan stream appears only when the temple runs one; this page does not promise a live feed.`,
            te: `${CHECKED} నాడు ఛానల్ నుండి తీసుకున్న జాబితా; శీర్షికలు ఛానల్‌వే. ఆలయం ప్రసారం చేసినప్పుడే ప్రత్యక్ష ప్రసారం ఉంటుంది; ఈ పేజీ ఎప్పుడూ ప్రత్యక్ష ప్రసారం ఇస్తుందని చెప్పదు.`,
          })}
        </Note>
      </Section>
    </main>
  );
};
