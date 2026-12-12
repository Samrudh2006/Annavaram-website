import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ExternalLink, GraduationCap, Info, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { toTelHref } from '../../lib/phoneLink';
import { PageHero } from '../../components/Hero/PageHero';
import { SectionHeading } from '../../components/Cards/SectionHeading';
import { OFFICIAL_CONTACTS, OFFICIAL_PORTALS, VERIFICATION_DATE } from '../../data/officialLinks';

const HERO_IMAGE = '/images/temple/temple-panorama.webp';

const CHARITABLE_ACTIVITIES_URL = 'https://annavaramdevasthanam.nic.in/SideMenu/CharitableActivities?Length=18';
const CGF_URL = 'https://admin.tms.ap.gov.in/portal/info/CGF';
const INTERVIEW_URL = 'https://www.youtube.com/watch?v=OCF1yRHujdc';
const AJ_URL = 'https://www.andhrajyothy.com/2022/andhra-pradesh/east-godavari/annavaram-vedha-school-studentsngtsandhrapradesh-762486.html';
const SAKSHI_URL = 'https://www.sakshi.com/news/district/endowment-department-principal-secratary-annavaram-visit-482590';

const JUMP_LINKS = [
  { href: '#official', label: { en: 'Official record', te: 'అధికారిక నివేదిక' } },
  { href: '#inside', label: { en: 'Inside the school', te: 'పాఠశాల లోపల' } },
  { href: '#tradition', label: { en: 'Smartha & Agama', te: 'స్మార్త, ఆగమ అంటే' } },
  { href: '#unpublished', label: { en: 'What is not published', te: 'ప్రచురించని విషయాలు' } },
];

const FACTS = [
  {
    icon: GraduationCap,
    label: { en: 'Official name', te: 'అధికారిక పేరు' },
    value: { en: 'Smartha Agama Patashala', te: 'స్మార్త ఆగమ పాఠశాల' },
    note: {
      en: 'The devasthanam spelling. Press reports and the school itself also write Sri Satyadeva Smartha Agama Patashala.',
      te: 'దేవస్థానం వాడే స్పెల్లింగ్. వార్తాపత్రికలు, పాఠశాల వారు శ్రీ సత్యదేవ స్మార్త ఆగమ పాఠశాల అని కూడా రాస్తారు.',
    },
  },
  {
    icon: BookOpen,
    label: { en: 'What is taught', te: 'ఏం బోధిస్తారు' },
    value: { en: 'Agama courses, in the devasthanam wording', te: 'దేవస్థానం పేర్కొన్నట్టు ఆగమ విద్య' },
    note: {
      en: 'The principal, in a September 2025 interview, describes Krishna Yajurveda in the Smartha tradition with the Apastamba Grihya Sutras.',
      te: 'సెప్టెంబర్ 2025 ఇంటర్వ్యూలో ప్రధాన అధ్యాపకులు స్మార్త శాఖలోని కృష్ణ యజుర్వేదం, ఆపస్తంభ గృహ్య సూత్రాలు బోధిస్తున్నట్టు చెప్పారు.',
    },
  },
  {
    icon: MapPin,
    label: { en: 'Where', te: 'ఎక్కడ' },
    value: { en: 'On Ratnagiri hill, near the temple', te: 'రత్నగిరి కొండపై, ఆలయానికి సమీపంలో' },
    note: {
      en: 'Press reports and the school interview place it in a quiet, wooded part of the hill, with students living on site.',
      te: 'ప్రెస్ కథనాలు, పాఠశాల ఇంటర్వ్యూ ప్రకారం ఇది కొండపై ప్రశాంతమైన, చెట్ల మధ్య ఉన్న ప్రాంతం; విద్యార్థులు అక్కడే నివసిస్తారు.',
    },
  },
  {
    icon: Info,
    label: { en: 'Run by', te: 'నిర్వహణ' },
    value: {
      en: 'Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam',
      te: 'శ్రీ వీర వెంకట సత్యనారాయణ స్వామి వారి దేవస్థానం',
    },
    note: {
      en: 'A devasthanam under the Andhra Pradesh Endowments Department, which funds Veda and Agama patashalas through its Common Good Fund.',
      te: 'ఆంధ్రప్రదేశ్ దేవాదాయ శాఖ పరిధిలోని దేవస్థానం; ఆ శాఖ తన కామన్ గుడ్ ఫండ్ ద్వారా వేద, ఆగమ పాఠశాలలకు నిధులు అందిస్తుంది.',
    },
  },
];

const DAILY_RHYTHM = [
  {
    en: 'Up before sunrise, around 4:30 am, for the daily rites, then recitation of the previous day lessons.',
    te: 'సూర్యోదయానికి ముందే, సుమారు 4:30కి లేచి నిత్యకృత్యాలు పూర్తి చేసుకుని, మునుపటి రోజు పాఠాలను ఆవృత్తం చేసుకుంటారు.',
  },
  {
    en: 'Three sandhyavandanams a day, morning, noon and evening, with Gayatri japa.',
    te: 'రోజుకు మూడు పూటలా సంధ్యావందనం, గాయత్రీ జపం.',
  },
  {
    en: 'Class from about 9:30 am, a break at noon for lunch and rest, more class from 2 pm, recitation again in the evening.',
    te: 'సుమారు 9:30కి తరగతి, మధ్యాహ్నం భోజనం, విశ్రాంతి; మళ్లీ 2 గంటలకు తరగతి, సాయంత్రం ఆవృత్తం.',
  },
  {
    en: 'An hour of play at 5 pm, dinner, recitation, and sleep by 9 pm.',
    te: 'సాయంత్రం 5 గంటలకు ఒక గంట ఆట, భోజనం, ఆవృత్తం, తొమ్మిది గంటలకు నిద్ర.',
  },
  {
    en: 'No mobile phones or electronic devices. Parents visit about once a month, and briefly.',
    te: 'మొబైల్ ఫోన్లు, ఎలక్ట్రానిక్ పరికరాలు అనుమతించరు. తల్లిదండ్రులు నెలకు ఒకసారి, కొద్దిసేపు మాత్రమే వచ్చి వెళ్తారు.',
  },
];

const SOURCES = [
  {
    status: { en: 'Official', te: 'అధికారికం' },
    label: {
      en: 'Devasthanam, Charitable Activities: the Smartha Agama Patashala entry and the other Vidyadanam institutions.',
      te: 'దేవస్థానం, ధర్మకార్యాలు: స్మార్త ఆగమ పాఠశాల, మిగిలిన విద్యాదాన సంస్థల వివరాలు.',
    },
    url: CHARITABLE_ACTIVITIES_URL,
    host: 'annavaramdevasthanam.nic.in',
  },
  {
    status: { en: 'Official', te: 'అధికారికం' },
    label: {
      en: 'AP Endowments, Common Good Fund: departmental support for Veda and Agama patashalas.',
      te: 'ఏపీ దేవాదాయ శాఖ, కామన్ గుడ్ ఫండ్: వేద, ఆగమ పాఠశాలలకు శాఖ సహాయం.',
    },
    url: CGF_URL,
    host: 'admin.tms.ap.gov.in',
  },
  {
    status: { en: 'Published account', te: 'ప్రచురిత కథనం' },
    label: {
      en: 'SumanTV Annavaram, Annavaram Vedic School, 23 September 2025: principal and students interviewed at the school.',
      te: 'సుమన్ టీవీ అన్నవరం, అన్నవరం వేదపాఠశాల, 23 సెప్టెంబర్ 2025: పాఠశాలలో ప్రధాన అధ్యాపకులు, విద్యార్థుల ఇంటర్వ్యూ.',
    },
    url: INTERVIEW_URL,
    host: 'youtube.com',
  },
  {
    status: { en: 'Published account', te: 'ప్రచురిత కథనం' },
    label: {
      en: 'Andhra Jyothy, 14 August 2022: the Veda Patashala building inaugurated on the hill.',
      te: 'ఆంధ్రజ్యోతి, 14 ఆగస్టు 2022: కొండపై వేద పాఠశాల భవనం ప్రారంభం.',
    },
    url: AJ_URL,
    host: 'andhrajyothy.com',
  },
  {
    status: { en: 'Published account', te: 'ప్రచురిత కథనం' },
    label: {
      en: 'Sakshi, January 2017: the Smartha, Agama and Veda patashala buildings under construction on Satyagiri.',
      te: 'సాక్షి, జనవరి 2017: సత్యగిరిపై స్మార్త, ఆగమ, వేద పాఠశాల భవనాల నిర్మాణం.',
    },
    url: SAKSHI_URL,
    host: 'sakshi.com',
  },
];

export const PaatasalaPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const telugu = lang === 'te' ? 'font-telugu' : '';

  return (
    <main>
      <PageHero
        eyebrow={{ en: 'VIDYADANAM · THE DEVASHANAM SCHOOLS', te: 'విద్యాదానం · దేవస్థాన విద్యాసంస్థలు' }}
        title={{ en: 'Smartha Agama Paatasala', te: 'స్మార్త ఆగమ పాఠశాల',
  hi: 'स्मार्त आगम पाठशाला' }}
        subtitle={{
          en: 'The devasthanam Vedic and Agama school on Ratnagiri hill: what the official site publishes, what its principal describes, and what is still unverified.',
          te: 'రత్నగిరి కొండపై దేవస్థానం నడిపే స్మార్త, ఆగమ విద్యా కేంద్రం: అధికారిక వెబ్‌సైట్‌లో ఉన్నది, ప్రధాన అధ్యాపకులు చెప్పినది, ఇంకా ధృవీకరించనిది.',
        }}
        breadcrumb={{ en: 'Smartha Agama Paatasala', te: 'స్మార్త ఆగమ పాఠశాల',
  hi: 'स्मार्त आगम पाठशाला' }}
        image={HERO_IMAGE}
      />

      <nav aria-label="Paatasala page sections" className="bg-[#FBF7F0] border-b border-[#2E0B14]/25 py-3 px-4">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-semibold">
          {JUMP_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`px-3.5 py-1.5 rounded-md bg-[#FBF7F0] text-[#2E0B14] border border-[#2E0B14]/25 hover:border-[#F5A623] transition-colors ${telugu}`}
            >
              {t(item.label)}
            </a>
          ))}
        </div>
      </nav>

      <section id="official" className="pt-8 pb-8 sm:pt-14 sm:pb-14 bg-[#FBF7F0]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
          <SectionHeading
            eyebrow={{ en: 'ON THE DEVASHANAM RECORD', te: 'దేవస్థానం నివేదికలో' }}
            title={{ en: 'What the devasthanam itself says', te: 'దేవస్థానం తన వెబ్‌సైట్‌లో ఏం చెబుతోంది' }}
            align="left"
          />
          <div className={`space-y-4 text-[#2E0B14]/90 leading-relaxed ${telugu}`}>
            <p>
              {t({
                en: 'The devasthanam lists the Smartha Agama Patashala among its charitable activities, in a section headed Vidyadanam, the gift of learning. The whole of its entry says that the school teaches Agama courses to young male children.',
                te: 'దేవస్థానం తన ధర్మకార్యాల జాబితాలో, విద్యాదానం శీర్షిక కింద స్మార్త ఆగమ పాఠశాలను చేర్చింది. ఆ పాఠశాల గురించి అక్కడ ఇచ్చిన పూర్తి వివరణ ఒకే వాక్యం: చిన్న వయసు మగ పిల్లలకు ఆగమ విద్యను బోధిస్తుంది.',
              })}
            </p>
            <p>
              {t({
                en: 'It stands with three other institutions on the same list: the Oriental High School (classes 6 to 10, about 380 students), Sri Satya Deva Junior College (MPC, BiPC, CEC and HEC groups, about 550 students) and Sri Satya Deva Degree College (B.Sc, B.Com and B.A, about 620 students).',
                te: 'అదే జాబితాలో మరో మూడు సంస్థలు ఉన్నాయి: ఓరియంటల్ హైస్కూల్ (6 నుంచి 10వ తరగతి, సుమారు 380 మంది విద్యార్థులు), శ్రీ సత్యదేవ జూనియర్ కాలేజీ (MPC, BiPC, CEC, HEC గ్రూపులు, సుమారు 550 మంది), శ్రీ సత్యదేవ డిగ్రీ కాలేజీ (B.Sc, B.Com, B.A, సుమారు 620 మంది).',
              })}
            </p>
            <p>
              {t({
                en: 'On the pages we checked, that is the whole of the official description. The devasthanam site publishes no syllabus, course length, admission rules, fees or separate contact for the school.',
                te: 'మేము చూసిన పేజీల్లో అధికారిక వివరణ ఇంతే. పాఠశాల పాఠ్యాంశాలు, కోర్సు కాలవ్యవధి, ప్రవేశ నిబంధనలు, రుసుములు, ప్రత్యేక సంప్రదింపు నంబర్ దేవస్థానం వెబ్‌సైట్‌లో లేవు.',
              })}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
            {FACTS.map((fact) => (
              <article key={fact.value.en} className="heritage-card bg-[#FBF7F0] p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-[#F5A623]">
                  <fact.icon className="w-4 h-4" aria-hidden="true" />
                  <span className="text-[11px] uppercase tracking-[0.2em] font-semibold">{t(fact.label)}</span>
                </div>
                <h3 className={`font-display text-lg font-semibold text-[#2E0B14] ${telugu}`}>{t(fact.value)}</h3>
                <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${telugu}`}>{t(fact.note)}</p>
              </article>
            ))}
          </div>

          <p className="text-xs text-[#2E0B14]/70">
            {t({ en: 'Source:', te: 'ఆధారం:' })}{' '}
            <a href={CHARITABLE_ACTIVITIES_URL} target="_blank" rel="noopener noreferrer" className="underline font-semibold">
              annavaramdevasthanam.nic.in · Charitable Activities
            </a>
            .
          </p>
        </div>
      </section>

      <section id="inside" className="py-16 sm:py-20 bg-[#FBF7F0]/70 border-t border-[#2E0B14]/20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeading
            eyebrow={{ en: 'REPORTED FROM INSIDE', te: 'పాఠశాల లోపలి నుంచి' }}
            title={{ en: 'A day at the paatasala', te: 'పాఠశాలలో ఒక రోజు' }}
            subtitle={{
              en: 'In September 2025 a local devotee news channel filmed inside the school and spoke to its principal and students. This is what that account describes.',
              te: 'సెప్టెంబర్ 2025లో స్థానిక భక్తి వార్తా ఛానెల్ పాఠశాలలో చిత్రీకరించి ప్రధాన అధ్యాపకులు, విద్యార్థులతో మాట్లాడింది. ఆ కథనం చెప్పినది ఇది.',
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 heritage-card bg-[#FBF7F0] p-6 sm:p-8">
              <h3 className={`font-display text-xl font-semibold text-[#2E0B14] mb-4 ${telugu}`}>
                {t({ en: 'The daily rhythm', te: 'రోజువారీ క్రమం' })}
              </h3>
              <ul className={`space-y-3 text-sm text-[#2E0B14]/85 leading-relaxed ${telugu}`}>
                {DAILY_RHYTHM.map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#F5A623] shrink-0" aria-hidden="true" />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-lg bg-[#2E0B14] text-[#FBF7F0] p-6 border border-[#F5A623]/40">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#F5A623] font-semibold">
                  {t({ en: 'As described in the interview', te: 'ఇంటర్వ్యూలో చెప్పినట్టు' })}
                </p>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-display text-4xl font-semibold text-[#F5A623]">45</span>
                  <span className={`text-sm text-[#FBF7F0]/85 ${telugu}`}>
                    {t({ en: 'students in the school, across the first five years', te: 'మంది విద్యార్థులు, మొదటి ఐదు సంవత్సరాలలో' })}
                  </span>
                </div>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-display text-4xl font-semibold text-[#F5A623]">50+</span>
                  <span className={`text-sm text-[#FBF7F0]/85 ${telugu}`}>
                    {t({
                      en: 'former students now serving as archakas in temples and as purohits',
                      te: 'మాజీ విద్యార్థులు ఇప్పుడు దేవాలయాల్లో అర్చకులుగా, పురోహితులుగా సేవ చేస్తున్నారు',
                    })}
                  </span>
                </div>
              </div>
              <p className={`text-xs text-[#2E0B14]/70 leading-relaxed ${telugu}`}>
                {t({
                  en: 'We found no second published source for these details. Read them as one school describing its own day, not as devasthanam policy.',
                  te: 'ఈ వివరాలకు మరో ప్రచురిత ఆధారం మాకు దొరకలేదు. ఇవి దేవస్థానం విధానం కాదు; పాఠశాల తన రోజును తాను వివరించినట్టు చదవాలి.',
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="tradition" className="py-16 sm:py-20 bg-[#FBF7F0] border-t border-[#2E0B14]/20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
          <SectionHeading
            eyebrow={{ en: 'BACKGROUND', te: 'నేపథ్యం' }}
            title={{ en: 'What Smartha and Agama mean', te: 'స్మార్త, ఆగమ అంటే ఏమిటి' }}
            align="left"
          />
          <div className={`space-y-4 text-[#2E0B14]/90 leading-relaxed ${telugu}`}>
            <p>
              {t({
                en: 'Smartha is the tradition that follows the smriti texts and the Advaita line of Adi Shankara. Smarta households and temples worship five deities together, Shiva, Vishnu, Devi, Surya and Ganesha, in what is called panchayatana worship.',
                te: 'స్మార్త అనేది స్మృతి గ్రంథాలను, ఆది శంకరుల అద్వైత సంప్రదాయాన్ని అనుసరించే శాఖ. స్మార్త కుటుంబాలు, ఆలయాలు శివుడు, విష్ణువు, దేవి, సూర్యుడు, గణేశుడు అనే ఐదు దేవతలను కలిసి పూజిస్తాయి; దీన్ని పంచాయతన పూజ అంటారు.',
              })}
            </p>
            <p>
              {t({
                en: 'Agama is the body of texts that sets out how a temple is built, how its deity is consecrated, and how daily and festival worship is performed. A priest trained in Agama conducts temple ritual.',
                te: 'ఆగమం అంటే ఆలయం ఎలా నిర్మించాలి, మూలవిరాట్టును ఎలా ప్రతిష్ఠించాలి, నిత్య, ఉత్సవ పూజలు ఎలా చేయాలి అనేది వివరించే గ్రంథ సమూహం. ఆగమ శిక్షణ పొందిన అర్చకులే ఆలయ ఆరాధనను నిర్వహిస్తారు.',
              })}
            </p>
            <p className="text-sm text-[#2E0B14]/70">
              {t({
                en: 'This is general background, not a description of this school syllabus, which the devasthanam does not publish.',
                te: 'ఇది సాధారణ నేపథ్యం మాత్రమే; దేవస్థానం ప్రచురించని ఈ పాఠశాల పాఠ్యాంశాల వివరణ కాదు.',
              })}
            </p>
          </div>
        </div>
      </section>

      <section id="unpublished" className="py-16 sm:py-20 bg-[#FBF7F0]/70 border-t border-[#2E0B14]/20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeading
            eyebrow={{ en: 'NOT YET VERIFIED', te: 'ఇంకా ధృవీకరించలేదు' }}
            title={{ en: 'What the official site does not answer', te: 'అధికారిక వెబ్‌సైట్‌లో లేని వివరాలు' }}
            align="left"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                q: { en: 'Admission: who can apply, at what age, and when.', te: 'ప్రవేశాలు: ఎవరు, ఏ వయసులో, ఎప్పుడు దరఖాస్తు చేయాలి.' },
                a: { en: 'Not published. No admission notice appears on the devasthanam site.', te: 'ప్రచురించలేదు. దేవస్థానం వెబ్‌సైట్‌లో ప్రవేశ నోటీసు లేదు.' },
              },
              {
                q: { en: 'Cost: tuition, food, lodging, and any stipend.', te: 'ఖర్చు: బోధన, భోజనం, వసతి, స్టైపెండ్.' },
                a: {
                  en: 'Not published. Devotee guides describe free study and food, but none of it is stated by the devasthanam.',
                  te: 'ప్రచురించలేదు. భక్తి వెబ్‌సైట్లు ఉచిత విద్య, భోజనం అంటున్నాయి, కానీ దేవస్థానం అలా ప్రకటించలేదు.',
                },
              },
              {
                q: { en: 'Course length.', te: 'కోర్సు కాలవ్యవధి.' },
                a: {
                  en: 'Reported differently: the principal describes six years, while a devotee guide says five. We could not settle it, so we state neither.',
                  te: 'వివిధ కథనాలు: ప్రధాన అధ్యాపకులు ఆరు సంవత్సరాలని, ఓ భక్తి వెబ్‌సైట్ ఐదు సంవత్సరాలని చెబుతున్నాయి. నిర్ధారణ కాలేదు, కాబట్టి ఏదీ రాయలేదు.',
                },
              },
              {
                q: { en: 'Visiting or contacting the school directly.', te: 'పాఠశాలను నేరుగా సందర్శించడం, సంప్రదించడం.' },
                a: {
                  en: 'No separate number or email is published. Enquiries go through the devasthanam office.',
                  te: 'ప్రత్యేక ఫోన్ నంబర్ లేదా ఈమెయిల్ లేదు. విచారణలు దేవస్థానం కార్యాలయం ద్వారానే.',
                },
              },
            ].map((item) => (
              <article key={item.q.en} className="heritage-card bg-[#FBF7F0] p-6 space-y-2">
                <h3 className={`font-display text-base font-semibold text-[#2E0B14] ${telugu}`}>{t(item.q)}</h3>
                <p className={`text-sm text-[#2E0B14]/75 leading-relaxed ${telugu}`}>{t(item.a)}</p>
              </article>
            ))}
          </div>

          <div className="rounded-lg border border-[#F5A623]/50 bg-[#FBF7F0] p-6 sm:p-8 space-y-4">
            <h3 className={`font-display text-xl font-semibold text-[#2E0B14] ${telugu}`}>
              {t({ en: 'Ask the devasthanam office', te: 'దేవస్థానం కార్యాలయాన్ని సంప్రదించండి' })}
            </h3>
            <p className={`text-sm text-[#2E0B14]/80 leading-relaxed ${telugu}`}>
              {t({
                en: 'For admission, timings to visit, or anything else about the school, the devasthanam office is the only verified route. These numbers and the address are the ones published on the official site.',
                te: 'ప్రవేశాలు, సందర్శన సమయాలు, పాఠశాలకు సంబంధించిన ఇతర విషయాల కోసం దేవస్థానం కార్యాలయమే ధృవీకరించిన మార్గం. ఈ నంబర్లు, చిరునామా అధికారిక వెబ్‌సైట్‌లో ఇచ్చినవి.',
              })}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-sm text-[#2E0B14]">
              <Phone className="w-4 h-4 text-[#F5A623]" aria-hidden="true" />
              {OFFICIAL_CONTACTS.primaryPhones.map((phone) => (
                <a key={phone} href={toTelHref(phone)} className="font-semibold underline">
                  {phone}
                </a>
              ))}
              <a href={`mailto:${OFFICIAL_CONTACTS.officialEmail}`} className="font-semibold underline">
                {OFFICIAL_CONTACTS.officialEmail}
              </a>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={CHARITABLE_ACTIVITIES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#F5A623] text-[#2E0B14] text-sm font-semibold"
              >
                <span>{t({ en: 'Official Charitable Activities page', te: 'అధికారిక ధర్మకార్యాల పేజీ' })}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                to="/faq-contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#2E0B14] text-[#FBF7F0] border border-[#F5A623]/40 text-sm font-semibold"
              >
                <span>{t({ en: 'More contacts & FAQ', te: 'ఇతర సంప్రదింపులు & సందేహాలు' })}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#2E0B14] text-[#FBF7F0]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
          <SectionHeading
            eyebrow={{ en: 'SOURCE REGISTER', te: 'ఆధారాల జాబితా' }}
            title={{ en: 'Where every line above comes from', te: 'పైన రాసిన ప్రతి విషయం ఎక్కడి నుంచి' }}
            dark
            align="left"
          />
          <ul className="space-y-3">
            {SOURCES.map((source) => (
              <li key={source.url} className="rounded-lg border border-[#F5A623]/30 bg-[#2E0B14]/60 p-4 sm:p-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#F5A623] font-semibold">{t(source.status)}</p>
                <p className={`mt-1.5 text-sm text-[#FBF7F0]/90 leading-relaxed ${telugu}`}>{t(source.label)}</p>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#F5A623] underline break-all"
                >
                  {source.host}
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p className={`text-xs text-[#FBF7F0]/70 leading-relaxed ${telugu}`}>
            {t({
              en: `Checked against the official portals and the published accounts above on ${VERIFICATION_DATE}. This is an unofficial devotee page; the devasthanam site is the authority.`,
              te: `అధికారిక పోర్టల్స్, పైన పేర్కొన్న ప్రచురిత కథనాలతో ${VERIFICATION_DATE} నాటికి సరిపోల్చబడింది. ఇది అధికారికం కాని భక్తుల పేజీ; అధికారిక ఆధారం దేవస్థానం వెబ్‌సైట్ మాత్రమే.`,
            })}{' '}
            <a href={OFFICIAL_PORTALS.devasthanamHome} target="_blank" rel="noopener noreferrer" className="underline">
              annavaramdevasthanam.nic.in
            </a>
          </p>
        </div>
      </section>
    </main>
  );
};

export default PaatasalaPage;
