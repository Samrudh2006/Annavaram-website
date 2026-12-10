-- Seva Mitra knowledge base, expanded coverage.
--
-- Every row here was read off the Devasthanam's own pages on 2026-12-10.
-- Where the Devasthanam publishes nothing, the row says so and points at the
-- office instead of filling the gap with a guess. Idempotent: safe to re-run.

insert into public.mitra_knowledge
  (slug, category, title_en, title_te, body_en, body_te, keywords, source_label, source_url, source_name, verified_on, sort_order)
values

  ('darshan-methods','darshan','The four darshan queues',
   'నాలుగు దర్శన వరుసలు',
   'The Devasthanam runs four darshan queues, all open 6:00 AM to 12:30 PM and 1:00 PM to 9:00 PM: Sarva Darshanam (free), Seegra Darshanam (Rs 200, includes 150g Bhangi prasadam), Pradakshina Darshanam (Rs 300) and Yantralayam entry (Rs 50). Each paid queue is a separate line, not a different darshan time.',
   'నాలుగు దర్శన వరుసలు, అన్నీ 6:00-12:30 మరియు 13:00-21:00: సర్వదర్శనం (ఉచితం), శీఘ్ర దర్శనం (₹200), ప్రదక్షిణ దర్శనం (₹300), యంత్రాలయం (₹50).',
   'darshan queue types free paid seegra pradakshina yantralayam ticket rate 200 300 50',
   'official','https://annavaramdevasthanam.nic.in/SideMenu/Darshan?Length=18','Devasthanam Darshan page','2026-12-10',60),

  ('darshan-timings-detail','darshan','Darshan timings and the midday break',
   'దర్శన సమయాలు, మధ్యాహ్న విరామం',
   'Darshan runs 6:00 AM to 12:30 PM and 1:00 PM to 9:00 PM, so there is a half-hour break at midday. The temple doors close at 9:00 PM and open again at 3:30 AM with Suprabhata Seva. The Sevas page gives the morning close as 12:00 PM and the evening start as 12:30 PM, so treat the exact half hour as approximate and confirm at the temple.',
   'దర్శనం 6:00-12:30, 13:00-21:00. మధ్యాహ్నం అరగంట విరామం. రాత్రి 9:00కి తలుపులు మూసి ఉదయం 3:30కి సుప్రభాతంతో తెరుస్తారు.',
   'darshan timing break midday close night hours eppudu samayam',
   'official','https://annavaramdevasthanam.nic.in/SideMenu/Darshan?Length=18','Devasthanam Darshan page','2026-12-10',61),

  ('darbaru-seva','darshan','Darbaru Mandapam and Darbaru Seva',
   'దర్బారు మండపం, దర్బారు సేవ',
   'Darbaru Mandapam entry is Rs 40 per ticket and runs 6:00 PM to 7:00 PM. Sri Swamy Vari Darbaru Seva follows 7:30 PM to 8:30 PM, and Sri Ammavarla Ekanta Seva 8:30 PM to 9:00 PM. Buy the ticket at the counter on the day.',
   'దర్బారు మండపం టికెట్ ₹40, సాయంత్రం 6:00-7:00. దర్బారు సేవ 7:30-8:30, ఏకాంత సేవ 8:30-9:00.',
   'darbaru darbar mandapam evening seva 40 ticket 7pm',
   'official','https://annavaramdevasthanam.nic.in/SideMenu/Sevas?Length=18','Devasthanam Sevas page','2026-12-10',62),

  ('seva-rate-list','sevas','Seva rates and who may attend',
   'సేవల ధరలు',
   'Official Sevas page rates: Suprabhata Seva Rs 116 (one person), Vratham Rs 300, Special Vratham Rs 1,000, Visista Vratham Rs 1,500, Laksha Patri Pooja Rs 2,500 (8:00 AM), Ammavari Laksha Kunkumarchana Rs 2,500 (8:00 AM), Nitya Kalyanam Rs 1,116 (9:30 AM), Pavalimpu Seva Rs 50 (2:00 PM), Abhishekam at Yantralayam Rs 100 (8:00 AM to 12:00 PM), Makha-star Abhishekam Rs 3,000. Vrathams allow a couple or a single person.',
   'సేవల ధరలు: సుప్రభాతం ₹116, వ్రతం ₹300, స్పెషల్ వ్రతం ₹1,000, విశిష్ట వ్రతం ₹1,500, లక్ష పత్రి పూజ ₹2,500, లక్ష కుంకుమార్చన ₹2,500, నిత్య కల్యాణం ₹1,116, పవళింపు సేవ ₹50, అభిషేకం ₹100.',
   'seva rates price list cost tickets suprabhata vratham kalyanam pooja abhishekam 116 300 1000 1500 2500 1116',
   'official','https://annavaramdevasthanam.nic.in/SideMenu/Sevas?Length=18','Devasthanam Sevas page','2026-12-10',63),

  ('nitya-kalyanam-seva','sevas','Nitya Kalyanam (daily wedding of the Lord)',
   'నిత్య కల్యాణం',
   'Sri Swamy Vari Nitya Kalyanam is performed daily at 9:30 AM and costs Rs 1,116 for a couple or a single person. It includes 1 kg prasadam, 300g Bangi prasadam, a kanduva and a blouse piece. The remote (paroksha) version costs Rs 1,500 and is booked online.',
   'నిత్య కల్యాణం రోజూ ఉదయం 9:30కి, ₹1,116. 1 కిలో ప్రసాదం, 300 గ్రా. బంగి, కండువా, బ్లౌజ్ పీస్ ఇస్తారు. పరోక్ష కల్యాణం ₹1,500.',
   'kalyanam wedding daily 9:30 1116 1500 couple prasadam',
   'official','https://annavaramdevasthanam.nic.in/SideMenu/Sevas?Length=18','Devasthanam Sevas page','2026-12-10',64),

  ('homams','sevas','Homams performed at the Devasthanam',
   'హోమాలు',
   'Ayushya Homam Rs 1,116 daily 9:00 AM; Vanadurga Ammavari Chandi Homam Rs 1,116 every Friday; Pratyangiri Homam Rs 750 on Pournami and Amavasya at 9:00 AM; Kanakadurga Chandi Homam on Mula nakshatram Rs 1,116; Surya Namaskaramulu Rs 1,116 every Sunday. Most are performed on the devotee''s behalf (paroksha), so you do not have to be present.',
   'ఆయుష్య హోమం ₹1,116 రోజూ 9:00; చండీ హోమం ₹1,116 ప్రతి శుక్రవారం; ప్రత్యంగిరి హోమం ₹750 పౌర్ణమి/అమావాస్య 9:00; సూర్య నమస్కారాలు ₹1,116 ప్రతి ఆదివారం.',
   'homam homa pooja ayushya chandi pratyangiri surya namaskaram 1116 750 friday pournami',
   'official','https://annavaramdevasthanam.nic.in/Home/OnlineServices','Devasthanam Online Services page','2026-12-10',65)

on conflict (slug) do update set
  category = excluded.category,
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

insert into public.mitra_knowledge
  (slug, category, title_en, title_te, body_en, body_te, keywords, source_label, source_url, source_name, verified_on, sort_order)
values

  ('paroksha-booking','booking','Book a seva from home (Paroksha Seva)',
   'పరోక్ష సేవ బుకింగ్',
   'Sevas can be performed on your behalf without travelling. Register on the AP Endowments portal (aptemples.ap.gov.in, temple code SVVSSD) and choose Paroksha Seva. For help call +91-8519813124. For the Vratham in absentia, send name, gotram, bank transaction details and address on WhatsApp to +91-9491249990.',
   'పరోక్ష సేవ కోసం aptemples.ap.gov.in లో నమోదు చేసి సేవ ఎంచుకోండి. సహాయానికి +91-8519813124. వ్రతం కోసం పేరు, గోత్రం, బ్యాంక్ వివరాలు, చిరునామా WhatsApp +91-9491249990కి పంపండి.',
   'online booking paroksha seva remote book aptemples register whatsapp contact',
   'official','https://annavaramdevasthanam.nic.in/Home/OnlineServices','Devasthanam Online Services page','2026-12-10',70),

  ('annadanam-donation','sevas','Nitya Annadanam: donate for free meals',
   'నిత్య అన్నదానం విరాళం',
   'Nitya Annadanam accepts contributions from Rs 500 upwards. Pay into Union Bank of India, Annavaram, IFSC UBIN0800295, account 002910011006480, or State Bank of India, Annavaram, IFSC SBIN0002690, account 11313336729. The Devasthanam does not publish meal timings for the annadanam hall; ask at the office.',
   'నిత్య అన్నదానానికి కనీసం ₹500. యూనియన్ బ్యాంక్ IFSC UBIN0800295 ఖాతా 002910011006480; ఎస్‌బీఐ IFSC SBIN0002690 ఖాతా 11313336729. భోజన సమయాలు ప్రచురించలేదు.',
   'annadanam donation free meals food bank account ifsc 500 donate annaprasadam',
   'official','https://annavaramdevasthanam.nic.in/Home/OnlineServices','Devasthanam Online Services page','2026-12-10',71),

  ('stay-room-rates','stay','Choultry and guest house rents',
   'బస చౌల్ట్రీల అద్దెలు',
   'Rent per room per day: Sri Seetha Rama Choultry Rs 200 (94 rooms), Old Centenary Cottages Rs 400 (64), New Centenary Cottages Rs 500 (32), Sri Vana Durga Choultry Rs 200 (12), Satya Niketan downhill Rs 200 (62), Prakash Sadan ordinary Rs 650 (41), Prakash Sadan AC Rs 1,050 (44), Prakash Sadan double Rs 1,600, Hari Hara Sadan Rs 600 (51), Hari Hara Sadan single Rs 400, Hari Hara Sadan AC Rs 950 (84), Siva Sadan Rs 1,680 (116), Siva Sadan suite Rs 2,500 (20).',
   'గది అద్దె రోజుకు: సీతారామ చౌల్ట్రీ ₹200, పాత సెంటెనరీ ₹400, కొత్త సెంటెనరీ ₹500, వనదుర్గ ₹200, సత్య నికేతన్ ₹200, ప్రకాశ్ సాదన్ ₹650/₹1,050, హరిహర సాదన్ ₹600/₹950, శివ సాదన్ ₹1,680, సూట్ ₹2,500.',
   'room rent choultry guest house accommodation price rates stay booking 200 400 650 1050 1680 2500',
   'official','https://annavaramdevasthanam.nic.in/SideMenu/Accommodation?Length=18','Devasthanam Accommodation page','2026-12-10',80),

  ('stay-advance-booking','stay','Advance room reservation',
   'ముందస్తు బస బుకింగ్',
   'Advance reservation is available for every choultry except Prakash Sadan. Pay one day rent plus 50% extra. Book at any Meeseva centre in Andhra Pradesh or Telangana, or send a demand draft for one and a half times the rent, 30 days ahead, drawn in favour of "Executive Officer, Sri V.V.S.S. Devasthanam, Annavaram", payable at Annavaram. The Devasthanam also provides lockers for luggage. Central information centre: +91-8868-239999.',
   'ప్రకాశ్ సాదన్ తప్ప మిగిలిన అన్ని చౌల్ట్రీలకు ముందస్తు బుకింగ్ ఉంది. ఒక రోజు అద్దె + 50% చెల్లించాలి. మీసేవ కేంద్రాల్లో లేదా 30 రోజుల ముందు డీడీ ద్వారా బుక్ చేసుకోవచ్చు.',
   'advance booking reservation meeseva demand draft dd 30 days room booking choultry',
   'official','https://annavaramdevasthanam.nic.in/SideMenu/Accommodation?Length=18','Devasthanam Accommodation page','2026-12-10',81),

  ('stay-marriage','stay','Rooms and hall for a wedding',
   'పెళ్లికి గదులు, మండపం',
   'A marriage party can reserve two rooms plus a marriage hall by giving photocopies of the ID cards of the bride, groom and both sets of parents, and the sumuhurtham paper (five copies), paying one and a half times the rent, 30 days before the date. Purohit, bhajantries, decoration and food are arranged by the family; licence holders at the temple provide them. The temple does not register marriages.',
   'పెళ్లి కోసం రెండు గదులు, మండపం బుక్ చేసుకోవచ్చు: వధువు, వరుడు, తల్లిదండ్రుల ఐడీ జిరాక్స్, సుముహూర్తం పత్రిక (5 కాపీలు), అద్దెలో ఒకటిన్నర రెట్లు. వివాహ నమోదు ఉండదు.',
   'marriage wedding hall booking rooms sumuhurtham purohit registration mandapam',
   'official','https://annavaramdevasthanam.nic.in/SideMenu/Accommodation?Length=18','Devasthanam Accommodation page','2026-12-10',82),

  ('stay-halls','stay','Halls and marriage mandapams',
   'హాళ్లు, కల్యాణ మండపాలు',
   'Hall rent per day: Vishnu Sadan small halls Rs 3,000 (26 halls), Vishnu Sadan big halls Rs 5,000 (12), Seetha Rama Choultry halls and stage Rs 5,000 each, Old CC stage Rs 5,000, New CC stage Rs 10,000, Prakash Sadan canteen hall Rs 15,000, Prakash Sadan north road Rs 15,000, south road Rs 25,000, Hari Hara Sadan parking place Rs 25,000, Old Kalyana Mandapam I and II Rs 35,000 each, Vayavya and Nairuthi Vrata Mandapams Rs 50,000 each, Pampa Choultry halls downhill Rs 700 to Rs 3,000.',
   'హాల్ అద్దె రోజుకు: విష్ణు సాదన్ చిన్న హాలు ₹3,000, పెద్ద హాలు ₹5,000, కొత్త సీసీ స్టేజ్ ₹10,000, పాత కళ్యాణ మండపం ₹35,000, వ్రత మండపాలు ₹50,000.',
   'hall mandapam rent marriage function venue 3000 5000 35000 50000 booking',
   'official','https://annavaramdevasthanam.nic.in/SideMenu/Accommodation?Length=18','Devasthanam Accommodation page','2026-12-10',83),

  ('travel-road','travel','Reaching Annavaram by road',
   'రోడ్డు మార్గం',
   'Annavaram sits on National Highway 16 between Kathipudi and Tuni in East Godavari district. It is 80 km from Rajahmundry, 120 km from Visakhapatnam and 50 km from Kakinada. APSRTC runs Rajahmundry to Visakhapatnam buses via Annavaram every half hour, and Tuni to Kakinada buses via Annavaram every 15 minutes. Express buses from Visakhapatnam, Rajahmundry and Kakinada are frequent.',
   'అన్నవరం జాతీయ రహదారి 16పై కతిపూడి, తుని మధ్య ఉంది. రాజమహేంద్రవరం 80 కి.మీ., విశాఖపట్నం 120 కి.మీ., కాకినాడ 50 కి.మీ. రాజమహేంద్రవరం-విశాఖ బస్సులు ప్రతి అరగంటకు, తుని-కాకినాడ బస్సులు ప్రతి 15 నిమిషాలకు.',
   'road bus how to reach distance highway nh16 rtc rajahmundry visakhapatnam kakinada tuni travel',
   'official','https://annavaramdevasthanam.nic.in/SideMenu/Locations?Length=18','Devasthanam How to Reach page','2026-12-10',90),

  ('travel-air','travel','Nearest airports',
   'సమీప విమానాశ్రయాలు',
   'Visakhapatnam airport is about two hours away and Rajahmundry airport about one hour. From either, take a train or an APSRTC bus to Annavaram.',
   'విశాఖపట్నం విమానాశ్రయం సుమారు 2 గంటలు, రాజమహేంద్రవరం విమానాశ్రయం 1 గంట. అక్కడి నుండి రైలు లేదా బస్సు.',
   'airport flight visakhapatnam rajahmundry how to reach air travel',
   'official','https://annavaramdevasthanam.nic.in/SideMenu/Locations?Length=18','Devasthanam How to Reach page','2026-12-10',91),

  ('travel-devasthanam-buses','travel','Devasthanam buses and daily services',
   'దేవస్థానం బస్సులు',
   'The Devasthanam runs buses between the hilltop and Annavaram railway station for every train. It also runs one bus a day from the hill to Simhachalam at 7:30 AM, and to Kotipalli at 6:00 AM and 12:00 PM. Buses also run downhill to uphill through the day.',
   'ప్రతి రైలుకు కొండపై నుండి రైల్వే స్టేషన్‌కు దేవస్థానం బస్సులు ఉంటాయి. సింహాచలం ఉదయం 7:30, కోటిపల్లి 6:00 మరియు 12:00కి.',
   'devasthanam bus shuttle station hill simhachalam kotipalli timings transport',
   'official','https://annavaramdevasthanam.nic.in/SideMenu/Facilities?Length=18','Devasthanam Facilities page','2026-12-10',92)

on conflict (slug) do update set
  category = excluded.category,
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

insert into public.mitra_knowledge
  (slug, category, title_en, title_te, body_en, body_te, keywords, source_label, source_url, source_name, verified_on, sort_order)
values

  ('rules-what-not-to-wear','rules','What not to wear or carry inside',
   'ఆలయంలో ధరించకూడనివి, తీసుకెళ్లకూడనివి',
   'From the Devasthanam''s own code of conduct: no footwear inside the premises, no helmets, caps, turbans or hats, no entering in only a loin cloth, no weapons. Do not wear flowers or garlands in the gardens, do not eat food brought from outside or chew betel leaves inside, and do not consume non-vegetarian food or liquor in the area.',
   'పాదరక్షలు, హెల్మెట్లు, టోపీలు, తలపాగాలు లోపల వేయకూడదు; ఆయుధాలు తీసుకెళ్లకూడదు; బయటి ఆహారం, తమలపాకులు వద్దు; మాంసం, మద్యం వద్దు.',
   'dress code rules what to wear footwear shoes helmet cap weapons non veg liquor flowers',
   'official','https://annavaramdevasthanam.nic.in/SideMenu/CodeofConduct?Length=18','Devasthanam Code of Conduct page','2026-12-10',100),

  ('rules-conduct','rules','Conduct inside the temple',
   'ఆలయంలో ప్రవర్తన',
   'Keep silence inside and chant Om Sri Satya Devaya Namah to yourself. Do pradakshinam before entering, wait your turn in the queue, and put offerings only in the hundi. Do not prostrate (sastanga danda pranamam) inside the temple, do not sit with your back to the deity, do not pay obeisance with one hand, do not approach touts for quick darshan or rooms, and do not buy prasadam from street vendors.',
   'లోపల మౌనం పాటించండి, క్యూలో వేచి ఉండండి, కానుకలు హుండీలోనే వేయండి. లోపల సాష్టాంగ నమస్కారం చేయకూడదు; తౌతులను ఆశ్రయించకండి; వీధి విక్రయదారుల ప్రసాదం కొనకండి.',
   'rules conduct behaviour queue hundi pranamam touts silence discipline',
   'official','https://annavaramdevasthanam.nic.in/SideMenu/CodeofConduct?Length=18','Devasthanam Code of Conduct page','2026-12-10',101),

  ('festival-calendar','sevas','Festival days through the year',
   'సంవత్సరమంతా పండుగలు',
   'Official festival list: Ugadi (Panchanga sravanam), Sri Rama Navami (Sitarama Kalyanotsavam), Chaitra Bahula Shasti to Amavasya (Kanaka Durgamma Jatara Mahotsavam), 1 April (Saraswathi Pooja), Krishna Jayanti (Utla Sambaram), Vinayaka Chavithi (Ganapathi Navaratri utsavams), Devi Navaratrulu (Mahanyasa Abhishekam and Laksha Kunkumarchana at Yantralayam), Vijaya Dasami (Jammi Pooja), Deepavali (Deepotsavam), Karthika Suddha Dwadasi (boat festival on the Pampa), Karthika Pournami (Giri Pradakshina, Jyothi Toranam), Kanuma (Prabha Utsavam), Maha Sivaratri (Mahanyasa Abhishekam and Laksha Bilwarchana).',
   'పండుగలు: ఉగాది, శ్రీరామనవమి, కనకదుర్గ జాతర, ఏప్రిల్ 1 సరస్వతీ పూజ, కృష్ణాష్టమి, వినాయక చవితి, దేవీ నవరాత్రులు, విజయదశమి, దీపావళి, కార్తీక ద్వాదశి, కార్తీక పౌర్ణమి, కనుమ, మహాశివరాత్రి.',
   'festival festivals list ugadi rama navami navaratri sivaratri karthika pournami deepavali calendar',
   'official','https://annavaramdevasthanam.nic.in/SideMenu/FairsFestivals?Length=18','Devasthanam Fairs and Festivals page','2026-12-10',110),

  ('annual-kalyanam','sevas','Annual Kalyanam (Brahmotsavam)',
   'వార్షిక కల్యాణ మహోత్సవం',
   'The Lord''s annual wedding runs six days from Vaisakha Suddha Ekadasi (April-May): Dasami the groom is decorated and Rama and Sita invite the village, Ekadasi the Divya Kalyanam is performed in the presence of Sri Sita Ramulu, Dwadasi Pradhana Sthalipaka Homam and Ravana Vahanam, Trayodasi Kalyanasadasyam and Ponna Vahanam, Chathurdasi Viharam in the garden and the car festival at night, Purnima Chakra Teertham and Sri Pushpa Yaga Mahotsavam. Contact the Superintendent on +91-9491249984 or the AEO on +91-9491249983.',
   'వార్షిక కళ్యాణం వైశాఖ శుద్ధ ఏకాదశి నుండి ఆరు రోజులు (ఏప్రిల్-మే). వివరాలకు సూపరింటెండెంట్ +91-9491249984, AEO +91-9491249983.',
   'annual kalyanam brahmotsavam vaisakha ekadasi festival six days date april may contacts',
   'official','https://annavaramdevasthanam.nic.in/Home/SriSwamyVariNityaKalyanam','Devasthanam Kalyanam page','2026-12-10',111),

  ('swamy-jayanti','sevas','Swamy Vari Jayanti',
   'స్వామి వారి జయంతి',
   'The Lord''s birthday is celebrated on the second day of Sravana Suddha (the day of his descent), with great celebration at the temple. The Devasthanam also holds Grama Sevas on every Ekadasi day during Dhanurmasam.',
   'స్వామి వారి జయంతి శ్రవణ శుద్ధ విదియ నాడు జరుగుతుంది. ధనుర్మాసంలో ప్రతి ఏకాదశికి గ్రామ సేవలు.',
   'jayanti birthday sravana swamy vari jayanti festival',
   'official','https://annavaramdevasthanam.nic.in/SideMenu/FairsFestivals?Length=18','Devasthanam Fairs and Festivals page','2026-12-10',112),

  ('history-architecture','history','Temple history and the chariot shape',
   'ఆలయ చరిత్ర, రథ ఆకృతి',
   'The idol was found on Ratnagiri hill and installed on Sravana Suddha Vidiya of the Telugu year Khara, 1891 AD. A small shed came first, a stone temple was built in 1933-34, and it was rebuilt again in 2011-12. The main temple is shaped like a chariot with four wheels at the corners. The idol is about 13 feet tall and represents Brahma at the base, Siva in the middle and Vishnu at the top, which is why both Vaishnava and Saiva devotees worship here. About 300 stone steps lead to the top of the hill, which is roughly 300 feet above sea level.',
   'విగ్రహం 1891లో రత్నగిరిపై లభించి ప్రతిష్ఠించబడింది. 1933-34లో రాతి ఆలయం, 2011-12లో పునర్నిర్మాణం. ఆలయం రథ ఆకృతిలో ఉంది; విగ్రహం సుమారు 13 అడుగులు, బ్రహ్మ-శివ-విష్ణు స్వరూపం. సుమారు 300 మెట్లు.',
   'history temple architecture chariot 1891 1933 2011 steps 300 feet idol trimurti brahma vishnu siva',
   'official','https://annavaramdevasthanam.nic.in/Home/About','Devasthanam Temple History page','2026-12-10',120),

  ('history-name','history','Why the place is called Annavaram',
   'అన్నవరం పేరు వెనుక కథ',
   'Two explanations are given. One is that the area was known for constant free feeding, and annam means food in Telugu. The other is that the deity grants anina varam, the boon you wished for. The hill is named Ratnagiri after Ratnakara, son of Meru, and the sacred Pampa river touches the foot of the hill.',
   'అన్నం పంపిణీ వల్లా, లేదా "అనిన వరం" ఇచ్చే దేవుడు కాబట్టా అన్నవరం అనే పేరు వచ్చింది. కొండ పేరు రత్నగిరి; పంపా నది కొండ కాలివద్ద ప్రవహిస్తుంది.',
   'annavaram name meaning history ratnagiri pampa river anina varam annam',
   'official','https://annavaramdevasthanam.nic.in/Home/About','Devasthanam Temple History page','2026-12-10',121),

  ('practical-dispensary','practical','Hospital and medical help at the temple',
   'ఆలయంలో వైద్య సహాయం',
   'The Devasthanam lists a free dispensary among its facilities and publishes a doctor''s number in its contact list: 9392908616. Opening hours, the list of medicines and whether a doctor is on duty at night are not published, so call that number or ask at the office on +91-8868-238121.',
   'దేవస్థానం ఉచిత డిస్పెన్సరీ ఉంది; డాక్టర్ నంబర్ 9392908616. సమయాలు, మందుల వివరాలు ప్రచురించలేదు. ఆ నంబర్‌కు లేదా కార్యాలయం +91-8868-238121కు కాల్ చేయండి.',
   'dispensary medical doctor medicine first aid health hospital emergency 9392908616',
   'official','https://annavaramdevasthanam.nic.in/ContactInformation/Contact','Devasthanam Contact page','2026-12-10',130),

  ('practical-annadanam-hall','practical','Free meals (annadanam) at the temple',
   'అన్నదానం భోజనం',
   'The Devasthanam lists Annadanam as a temple facility and publishes two numbers for it: the annadanam superintendent on 9290023323 and the annadanam enquiry line on 9392908606. Hall, meal timings and any ticket are not published, so call one of those numbers before you plan a meal there. To sponsor meals, contributions start at Rs 500 (see the Nitya Annadanam entry).',
   'అన్నదానం ఉంది; అన్నదానం సూపరింటెండెంట్ 9290023323, విచారణ 9392908606. సమయాలు, స్థలం ప్రచురించలేదు. విరాళం ₹500 నుండి.',
   'annadanam free food meals lunch prasadam dining hall timings 9290023323 9392908606',
   'official','https://annavaramdevasthanam.nic.in/ContactInformation/Contact','Devasthanam Contact page','2026-12-10',131),

  ('contact-office','practical','Temple office and section phone numbers',
   'కార్యాలయ, విభాగాల ఫోన్ నంబర్లు',
   'Executive Office, Sri S V V S S Devasthanam, Annavaram 533406, East Godavari district. Office phones 08868-238121, 08868-238125, 08868-238163, fax 08868-238124, email endow-eoanna[at]gov[dot]in. Central information centre: +91-8868-239999. Section numbers from the same page: temple AEO 9491249990, temple superintendent 9392908619, vratam tickets 8074251662, accommodation 9392908620, annadanam superintendent 9290023323, annadanam enquiry 9392908606, paroksha seva 9550250333, hospital doctor 9392908616, kesakandana 6301465351, transport gosala 7013858713, security 8984261861.',
   'విషయాల కార్యాలయం, అన్నవరం 533406. ఫోన్ 08868-238121, 238125, 238163. కేంద్ర సమాచార కేంద్రం +91-8868-239999. విభాగాలు: ఆలయ AEO 9491249990, వ్రత టికెట్లు 8074251662, బస 9392908620, అన్నదానం 9290023323, పరోక్ష సేవ 9550250333, ఆసుపత్రి డాక్టర్ 9392908616.',
   'contact phone number office address call centre enquiry helpline section numbers hospital annadanam accommodation vratam 08868 238121 239999',
   'official','https://annavaramdevasthanam.nic.in/ContactInformation/Contact','Devasthanam Contact page','2026-12-10',132)

on conflict (slug) do update set
  category = excluded.category,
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

-- Corrections to rows written before the Accommodation page was read in full.
-- The tariffs ARE published, so the old "not published" row would have made the
-- assistant deny a fact the Devasthanam prints. It is removed, not left beside
-- the new one, so two answers can never contradict each other.
delete from public.mitra_knowledge where slug = 'stay-tariffs-not-published';

insert into public.mitra_knowledge
  (slug, category, title_en, title_te, body_en, body_te, keywords, source_label, source_url, source_name, verified_on, sort_order)
values
  ('stay-tariffs','stay','Room tariffs are published',
   'గదుల అద్దెలు ప్రచురించబడ్డాయి',
   'The Devasthanam''s Accommodation page prints every room tariff, from Sri Seetha Rama Choultry at Rs 200 a day up to the Siva Sadan suite at Rs 2,500. See the choultry rent list for the full table. Do not quote a rate that is not in that table.',
   'దేవస్థానం అకామడేషన్ పేజీలో అన్ని గదుల అద్దెలు ఉన్నాయి: సీతారామ చౌల్ట్రీ ₹200 నుండి శివ సాదన్ సూట్ ₹2,500 వరకు.',
   'tariff room rent price cost rate charge accommodation how much list',
   'official','https://annavaramdevasthanam.nic.in/SideMenu/Accommodation?Length=18','Devasthanam Accommodation page','2026-12-10',90),

  ('helplines','practical','Official helplines',
   'అధికారిక ఫోన్ నంబర్లు',
   'General enquiry 08868-238121, 08868-238125, 08868-238163, fax 08868-238124. Central information centre 08868-239999. Email as the Devasthanam prints it: endow-eoanna[at]gov[dot]in.',
   'సాధారణ విచారణ 08868-238121 / 238125 / 238163. సెంట్రల్ ఇన్ఫర్మేషన్ సెంటర్ 08868-239999.',
   'phone contact number helpline call office email address',
   'official','https://annavaramdevasthanam.nic.in/ContactInformation/Contact','Devasthanam Contact page','2026-12-10',150)

on conflict (slug) do update set
  category = excluded.category,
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
