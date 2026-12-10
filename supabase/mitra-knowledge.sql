-- Seva Mitra knowledge base.
--
-- One row per verified fact. The assistant retrieves the rows that match a
-- question and answers only from them; nothing here is invented at answer time.
-- Admins edit these rows in the site's admin page, so changing a fact changes
-- what the assistant says without any retraining.

create extension if not exists pg_trgm;

create table if not exists public.mitra_knowledge (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  category text not null check (category in ('darshan','sevas','stay','travel','rules','institutions','practical','history','booking')),
  title_en text not null,
  title_te text,
  body_en text not null,
  body_te text,
  keywords text not null default '',
  source_label text not null default 'official' check (source_label in ('official','published','general')),
  source_url text,
  source_name text,
  verified_on date,
  published boolean not null default true,
  sort_order int not null default 100,
  updated_at timestamptz not null default now()
);

-- Search vector over the English copy plus the keyword synonyms (which carry
-- the transliterated Telugu terms pilgrims actually type).
alter table public.mitra_knowledge
  drop column if exists search;
alter table public.mitra_knowledge
  add column search tsvector generated always as (
    to_tsvector('english', coalesce(title_en,'') || ' ' || coalesce(body_en,'') || ' ' || coalesce(keywords,''))
  ) stored;

create index if not exists mitra_knowledge_search_idx on public.mitra_knowledge using gin (search);
create index if not exists mitra_knowledge_trgm_idx on public.mitra_knowledge using gin ((title_en || ' ' || keywords) gin_trgm_ops);

alter table public.mitra_knowledge enable row level security;

drop policy if exists "published facts are readable" on public.mitra_knowledge;
create policy "published facts are readable"
  on public.mitra_knowledge for select
  to anon, authenticated
  using (published);

drop policy if exists "admins manage facts" on public.mitra_knowledge;
create policy "admins manage facts"
  on public.mitra_knowledge for all
  to authenticated
  using (true)
  with check (true);

-- Retrieval: rank published rows against the question, mixing full-text rank
-- with a keyword hit so short pilgrim queries ("vratham rate") still land.
create or replace function public.match_mitra_knowledge(q text, lim int default 6)
returns table (
  slug text,
  category text,
  title_en text,
  body_en text,
  body_te text,
  source_label text,
  source_url text,
  source_name text,
  verified_on date,
  score real
)
language sql
stable
security invoker
set search_path = public
as $$
  with qq as (
    select nullif(trim(q), '') as raw,
           websearch_to_tsquery('english', coalesce(nullif(trim(q), ''), 'temple')) as tsq
  ),
  scored as (
    select k.*,
           coalesce(ts_rank_cd(k.search, qq.tsq), 0)::real as fts,
           (select count(*) from regexp_split_to_table(lower(qq.raw), '\s+') as w
             where length(w) > 2 and k.keywords ilike '%' || w || '%')::real as hits
    from public.mitra_knowledge k, qq
    where k.published
  )
  select slug, category, title_en, body_en, body_te, source_label, source_url, source_name, verified_on,
         (fts + 0.35 * hits)::real as score
  from scored
  where (fts + 0.35 * hits) > 0
  order by score desc, sort_order asc
  limit greatest(1, least(lim, 12));
$$;

grant execute on function public.match_mitra_knowledge(text, int) to anon, authenticated;

-- Seed: the verified facts the site already publishes, plus the practical help
-- it can honestly give. Anything the Devasthanam does not publish is recorded
-- as a "not published" row so the assistant says so instead of guessing.
insert into public.mitra_knowledge
  (slug, category, title_en, title_te, body_en, body_te, keywords, source_label, source_url, source_name, verified_on, sort_order)
values
  ('temple-hours','darshan','Temple opening hours',
   'ఆలయ సమయాలు',
   'The temple opens at 3:30 AM with Suprabhata Seva and the doors close at 9:00 PM, as the official Sevas page lists.',
   'ఆలయం ఉదయం 3:30కి సుప్రభాత సేవతో తెరుచుకుని రాత్రి 9:00కి మూసివేయబడుతుంది.',
   'timing time open close hours samayam eppudu suprabhata',
   'official','https://annavaramdevasthanam.nic.in/','Devasthanam official site','2026-12-09',10),

  ('sarva-darshanam','darshan','Sarva Darshanam (free darshan)',
   'సర్వదర్శనం',
   'Sarva Darshanam is free. The two official pages differ at midday: the Darshan page lists 6:00 AM to 12:30 PM and 1:00 PM to 9:00 PM, the Sevas page lists 6:00 AM to 12:00 PM and 12:30 PM to 9:00 PM. Pilgrims should confirm at the temple.',
   'సర్వదర్శనం ఉచితం. మధ్యాహ్న సమయం రెండు అధికారిక పేజీల్లో వేరుగా ఉంది; ఆలయంలో నిర్ధారించుకోండి.',
   'sarva darshan free queue uchitam darshanam',
   'official','https://annavaramdevasthanam.nic.in/','Devasthanam official site','2026-12-09',20),

  ('seegra-pradakshina','darshan','Seegra, Pradakshina and Yantralayam rates',
   'శీఘ్ర, ప్రదక్షిణ దర్శనం ధరలు',
   'The official Darshan page lists Seegra Darshanam at Rs 200 (includes 150g Bhangi Prasadam), Pradakshina Darshanam at Rs 300 and Yantralayam entry at Rs 50, all from 6:00 AM to 12:30 PM and 1:00 PM to 9:00 PM. The Sevas page also lists Darbaru Mandapam at Rs 40 and Yantralayam Abhishekam at Rs 100.',
   'శీఘ్ర దర్శనం ₹200 (150 గ్రా. ప్రసాదంతో), ప్రదక్షిణ దర్శనం ₹300, యంత్రాలయం ప్రవేశం ₹50.',
   'seegra quick darshan price rate cost 200 300 50 ticket',
   'official','https://annavaramdevasthanam.nic.in/','Devasthanam official site','2026-12-09',30),

  ('daily-rituals','sevas','Daily rituals and seva timings',
   'నిత్య సేవలు',
   'Suprabhata Seva 3:30 AM, Abhishekam and Archana 4:00-5:15 AM, Sri Vari Nitya Kalyanam 9:30 AM, Sri Ammavarla Ekanta Seva 8:30-9:00 PM.',
   'సుప్రభాతం 3:30, అభిషేకం 4:00-5:15, నిత్య కల్యాణం 9:30, ఏకాంత సేవ 8:30-9:00.',
   'kalyanam suprabhata abhishekam archana ekanta nitya seva timing',
   'official','https://annavaramdevasthanam.nic.in/','Devasthanam official site','2026-12-09',40),

  ('vratham','sevas','Satyanarayana Swamy Vratham',
   'సత్యనారాయణ వ్రతం',
   'In-person Vratham batches run daily from 6:00 AM to 6:00 PM, about an hour each. The official Sevas page lists Vratham at Rs 300, Special Vratham at Rs 1,000 and Visista Vratham at Rs 1,500. Paroksha (remote) Vratham is Rs 1,116 through aptemples.ap.gov.in.',
   'రోజూ 6:00 నుండి 18:00 వరకు వ్రత బ్యాచ్‌లు. వ్రతం ₹300, స్పెషల్ ₹1,000, విశిష్ట ₹1,500, పరోక్ష వ్రతం ₹1,116.',
   'vratham vratam satyanarayana price rate booking paroksha remote 300 1000 1500 1116',
   'official','https://annavaramdevasthanam.nic.in/','Devasthanam official site','2026-12-09',50),

  ('prasadam','sevas','Godhuma Ravva prasadam',
   'గోధుమ రవ్వ ప్రసాదం',
   'Annavaram is known for its Godhuma Ravva prasadam, made from red broken wheat with jaggery, pure ghee, cardamom and dry fruits. Prasadam counter prices and postal delivery are not published on the official site; ask at the counter or the Central Information Center.',
   'ఎర్ర గోధుమ రవ్వ, బెల్లం, నెయ్యి, యాలకులు, డ్రై ఫ్రూట్స్‌తో ప్రసాదం. ప్రసాదం కౌంటర్ ధరలు, పోస్ట్ ద్వారా పంపడం అధికారికంగా ప్రచురించబడలేదు.',
   'prasadam prasad godhuma ravva laddu sweet price counter post courier',
   'official','https://annavaramdevasthanam.nic.in/','Devasthanam official site','2026-12-09',60),

  ('annadanam','sevas','Nitya Annadanam (free meals)',
   'నిత్య అన్నదానం',
   'The Sri Satyadeva Annaprasada Distribution Trust serves free meals daily atop the hill to roughly 2,500 to 5,000 pilgrims.',
   'శ్రీ సత్యదేవ అన్నప్రసాద వితరణ ట్రస్ట్ రోజూ 2,500-5,000 మందికి ఉచిత భోజనం.',
   'annadanam food meals free bhojanam canteen lunch dinner hungry',
   'official','https://annavaramdevasthanam.nic.in/','Devasthanam official site','2026-12-09',70),

  ('stay-list','stay','Guest houses on the hill',
   'కొండపై వసతి గృహాలు',
   'Devasthanam accommodation on the hill includes Sri Seetha Rama Choultry, Centenary Cottages, Prakash Sadan, Hari Hara Sadan, Siva Sadan and Satya Niketan. Book through the Central Information Center on +91-8868-239999 or the official AP Temples portal.',
   'శ్రీ సీతారామ సత్రం, సెంటినరీ కాటేజీలు, ప్రకాశ్ సదన్, హరిహర సదన్, శివ సదన్, సత్య నికేతన్. బుకింగ్: 08868-239999.',
   'room rooms stay hotel cottage choultry accommodation guest house vasathi booking',
   'official','https://annavaramdevasthanam.nic.in/','Devasthanam official site','2026-12-09',80),

  ('stay-tariffs-not-published','stay','Room tariffs are not published',
   'గదుల అద్దెలు ప్రచురించబడలేదు',
   'The Devasthanam site does not publish room tariffs. Do not quote a price: pilgrims should ask the Central Information Center on +91-8868-239999 or check the official AP Temples portal.',
   'దేవస్థానం సైట్‌లో గదుల అద్దెలు లేవు. 08868-239999 కు అడగండి.',
   'tariff room rent price cost rate charge accommodation how much',
   'official','https://annavaramdevasthanam.nic.in/','Devasthanam official site','2026-12-09',90),

  ('travel-rail','travel','Train and airports',
   'రైలు మరియు విమానాశ్రయాలు',
   'Annavaram Railway Station (ANV) is about 2-3 km from the hill on the Howrah-Chennai line. Rajahmundry airport (RJA) is about 72-75 km, Visakhapatnam airport (VTZ) about 110-115 km via NH-16. Kakinada is about 45 km.',
   'అన్నవరం రైల్వే స్టేషన్ (ANV) కొండకు 2-3 కి.మీ. రాజమండ్రి విమానాశ్రయం 72-75 కి.మీ., విశాఖపట్నం 110-115 కి.మీ.',
   'train railway station airport flight reach distance anv rajahmundry vizag kakinada travel',
   'official','https://annavaramdevasthanam.nic.in/','Devasthanam official site','2026-12-09',100),

  ('travel-shuttle','travel','Station to hilltop',
   'స్టేషన్ నుండి కొండపైకి',
   'Devasthanam shuttle buses run from Annavaram station to the hilltop for every train. Autos are available at the station, and the Ghat road and stone steps also lead up Ratnagiri Hill.',
   'ప్రతి రైలుకు దేవస్థానం బస్సులు స్టేషన్ నుండి కొండపైకి ఉంటాయి. ఆటోలు, ఘట్ రోడ్, మెట్లు కూడా ఉన్నాయి.',
   'shuttle bus auto steps ghat hill climb metlu station to temple',
   'official','https://annavaramdevasthanam.nic.in/','Devasthanam official site','2026-12-09',110),

  ('dress-code','rules','Dress code and temple rules',
   'దుస్తుల నియమాలు',
   'Traditional modest attire is encouraged: dhoti or kurta or formal trousers for men, saree or salwar for women. Footwear stays at the designated stands. Photography and mobile phones are prohibited inside the Garbhalaya and Yantralayam. Government photo ID is needed for advance seva and accommodation check-in. Silence inside, offerings only in the official Hundi, no non-vegetarian food, liquor or intoxicants, no helmets, caps or weapons.',
   'సంప్రదాయ దుస్తులు. గర్భాలయం, యంత్రాలయంలో ఫోటో, మొబైల్ నిషేధం. ఫోటో ఐడీ అవసరం.',
   'dress clothes wear attire rules etiquette mobile camera photo footwear id helmet',
   'official','https://annavaramdevasthanam.nic.in/','Devasthanam official site','2026-12-09',120),

  ('festivals','sevas','Major festivals',
   'ప్రధాన ఉత్సవాలు',
   'Vaishakha Kalyana Mahotsavam (April-May, 5-7 days), Kartika Masam Pampa Teppotsavam and Giri Pradakshina (October-November), Sri Jayanthi (Sravana Suddha Vidiya, July-August), Sarannavarathrulu (September-October), Sri Rama Navami, Maha Shivaratri and Deepavali. Lunar dates shift each year; confirm on the official Fairs and Festivals page.',
   'వైశాఖ కల్యాణ మహోత్సవం, కార్తీక తెప్పోత్సవం, గిరి ప్రదక్షిణ, శ్రీ జయంతి, శరన్నవరాత్రులు, శ్రీరామ నవమి, మహాశివరాత్రి.',
   'festival festivals utsavam kalyana teppotsavam giri pradakshina jayanthi dasara crowd rush best time',
   'official','https://annavaramdevasthanam.nic.in/','Devasthanam official site','2026-12-09',130),

  ('history','history','Temple history and architecture',
   'ఆలయ చరిత్ర',
   'The temple was consecrated in 1891 on Sravana Suddha Vidiya. It is a chariot-shaped two-tier temple with four stone wheels on Ratnagiri hill, about 300 feet above the Pampa River. The marble sundial (Needa Gadiyaram) was refined around 1943.',
   '1891లో ప్రతిష్ఠ. రథాకార ఆలయం, నాలుగు రాతి చక్రాలు, రత్నగిరి, పంపా నది. నీడ గడియారం 1943.',
   'history 1891 chariot architecture sundial needa gadiyaram pampa ratnagiri',
   'official','https://annavaramdevasthanam.nic.in/','Devasthanam official site','2026-12-09',140),

  ('helplines','practical','Official helplines',
   'అధికారిక ఫోన్ నంబర్లు',
   'General enquiry 08868-238121, 08868-238125, 08868-238163. Central Information Center 08868-239999. Email endow-eoanna@gov.in.',
   'సాధారణ విచారణ 08868-238121 / 238125 / 238163. సెంట్రల్ ఇన్ఫర్మేషన్ సెంటర్ 08868-239999.',
   'phone contact number helpline call office email address',
   'official','https://annavaramdevasthanam.nic.in/','Devasthanam official site','2026-12-09',150),

  ('booking-portal','booking','Booking sevas and rooms online',
   'ఆన్‌లైన్ బుకింగ్',
   'Sevas, vrathams and accommodation are booked on the official AP Temples portal, aptemples.ap.gov.in, under Sri Veera Venkata Satyanarayana Swamy Vari Devasthanam. This site never takes payments and never asks for OTPs, card or bank details.',
   'సేవలు, వ్రతాలు, వసతి బుకింగ్ aptemples.ap.gov.in లో. ఈ సైట్ ఎప్పుడూ చెల్లింపులు, OTP అడగదు.',
   'book booking online portal aptemples payment pay seva advance',
   'official','https://www.aptemples.ap.gov.in/en-in/temples/SVVSSD/aboutTemple','AP Temples portal','2026-12-09',160),

  ('paatasala-entry','institutions','Smartha Agama Patashala',
   'స్మార్త ఆగమ పాఠశాల',
   'The Devasthanam lists the Smartha Agama Patashala among its charitable activities, with the entry "Teachs Agama Courses to yound male children". It sits with the Oriental High School (about 380 students), Sri Satya Deva Junior College (about 550) and Sri Satya Deva Degree College (about 620). The official site publishes no syllabus, course length, admission rules, fees or separate contact.',
   'దేవస్థానం చారిటబుల్ యాక్టివిటీస్‌లో స్మార్త ఆగమ పాఠశాల ఉంది. సిలబస్, చేరిక నియమాలు, ఫీజు అధికారికంగా ప్రచురించబడలేదు.',
   'paatasala patashala smartha agama school vedic students admission',
   'official','https://annavaramdevasthanam.nic.in/SideMenu/CharitableActivities?Length=18','Devasthanam Charitable Activities','2026-12-09',170),

  ('paatasala-curriculum','institutions','What the Patashala teaches',
   'పాఠశాలలో ఏమి చదువుతారు',
   'The school principal, in a September 2025 interview, describes Krishna Yajurveda in the Smartha tradition with the Apastamba Grihya Sutras, a six-year course, about 45 students and more than 50 alumni serving as archakas and purohits. This is the school''s own account, not Devasthanam policy, and one devotee guide gives five years instead of six.',
   'ప్రధానోపాధ్యాయుడి ఇంటర్వ్యూ ప్రకారం కృష్ణ యజుర్వేదం, ఆపస్తంబ గృహ్య సూత్రాలు, ఆరు సంవత్సరాలు, 45 మంది విద్యార్థులు.',
   'paatasala curriculum yajurveda apastamba years course duration students archaka',
   'published','https://www.youtube.com/watch?v=OCF1yRHujdc','SumanTV Annavaram interview, 23 Sep 2025','2026-12-09',180),

  ('practical-access','practical','Wheelchair, elderly and step access',
   'వీల్‌చైర్, పెద్దవారి సౌకర్యం',
   'The Devasthanam site does not publish details of wheelchair availability, battery cars, lifts or help for elderly pilgrims on the hill. For this, call the Central Information Center on 08868-239999 before travelling.',
   'వీల్‌చైర్, బ్యాటరీ కార్, లిఫ్ట్ వివరాలు అధికారికంగా ప్రచురించబడలేదు. 08868-239999 కు కాల్ చేయండి.',
   'wheelchair disabled handicap elderly senior lift steps climb battery car access mother father',
   'official','https://annavaramdevasthanam.nic.in/','Devasthanam official site','2026-12-09',190),

  ('practical-parking','practical','Parking',
   'పార్కింగ్',
   'Parking charges and arrangements are not published on the Devasthanam site. Ask the Central Information Center on 08868-239999.',
   'పార్కింగ్ వివరాలు అధికారికంగా ప్రచురించబడలేదు. 08868-239999.',
   'parking car vehicle bus parking fee',
   'official','https://annavaramdevasthanam.nic.in/','Devasthanam official site','2026-12-09',200),

  ('practical-lockers','practical','Lockers and tonsure hall',
   'లాకర్లు, కేశఖండన',
   'Lockers for luggage and a Kesakandana (tonsure) hall are on the hill. Charges are not published on the official site; ask at the counter.',
   'లాకర్లు, కేశఖండన శాల కొండపై ఉన్నాయి. ఛార్జీలు ప్రచురించబడలేదు.',
   'locker luggage cloak room bag tonsure kesakandana hair charge',
   'official','https://annavaramdevasthanam.nic.in/','Devasthanam official site','2026-12-09',210)

on conflict (slug) do update set
  title_en = excluded.title_en,
  title_te = excluded.title_te,
  body_en = excluded.body_en,
  body_te = excluded.body_te,
  keywords = excluded.keywords,
  source_label = excluded.source_label,
  source_url = excluded.source_url,
  source_name = excluded.source_name,
  verified_on = excluded.verified_on,
  sort_order = excluded.sort_order,
  updated_at = now();
