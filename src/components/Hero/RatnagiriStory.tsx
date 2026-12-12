import React, { useEffect, useRef, useState } from 'react';
import { useLanguage, type BilingualText } from '../../context/LanguageContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import { respSet } from '../../lib/imageVariants';

// PROJECT RATNAGIRI - Stage B: the signature pinned scroll story.
// Four sequential states (Sacred Hill, Temple, Divine Destination, Pilgrimage),
// scroll-driven on desktop via GSAP ScrollTrigger pinning. Mobile and
// reduced-motion visitors get the same content as a calm vertical stack.
// The deity photograph is never scaled, parallaxed or morphed: a plain
// crossfade reveal only.

interface StoryState {
  id: string;
  eyebrow: BilingualText;
  title: BilingualText;
  body: BilingualText;
  image: string;
  alt: string;
  sacred?: boolean; // deity image: opacity reveal only, no transform
}

const STORY_STATES: StoryState[] = [
  {
    id: 'sacred-hill',
    eyebrow: { en: 'STATE 01 · THE SACRED HILL', te: 'దశ 01 · పవిత్ర కొండ',
  hi: 'चरण 01 · पवित्र पर्वत' },
    title: { en: 'Ratnagiri, Hill of the Sacred Gem', te: 'రత్నగిరి, దివ్య రత్న కొండ',
  hi: 'रत्नगिरि, पवित्र रत्न का पर्वत' },
    body: {
      en: 'About 300 feet above the Godavari plains, with the sacred Pampa River at its foothills, Ratnagiri has drawn pilgrims since the temple was consecrated in 1891.',
      te: 'గోదావరి మైదానానికి సుమారు 300 అడుగుల ఎత్తులో, పవిత్ర పంపా నది అడుగున, 1891లో ఆలయ ప్రతిష్ఠ జరిగినప్పటి నుండి రత్నగిరి యాత్రికులను ఆకర్షిస్తోంది.',
  hi: 'गोदावरी के मैदानों से लगभग 300 फुट ऊपर, तलहटी में पवित्र पम्पा नदी के साथ, 1891 में मंदिर की प्रतिष्ठा के बाद से रत्नगिरि तीर्थयात्रियों को अपनी ओर खींचता रहा है।',
    },
    image: '/images/temple/ratnagiri-hill-view.webp',
    alt: 'Ratnagiri Hill rising above the Godavari plains',
  },
  {
    id: 'the-temple',
    eyebrow: { en: 'STATE 02 · THE TEMPLE', te: 'దశ 02 · ఆలయం',
  hi: 'चरण 02 · मंदिर' },
    title: { en: 'A Chariot of Stone and Light', te: 'రాతి రథాకార ఆలయం',
  hi: 'पत्थर और प्रकाश का रथ' },
    body: {
      en: 'The two-tier shrine is built like a cosmic chariot, a carved stone wheel at each corner, standing against the Eastern Ghats sky.',
      te: 'రెండు అంతస్తుల ఈ ఆలయం విశ్వ రథంలా నిర్మించబడింది, నాలుగు మూలలా పొరిగిన రాతి చక్రాలతో తూర్పు కనుమల ఆకాశానికి ఎదురుగా నిలుస్తుంది.',
  hi: 'दो मंज़िला मंदिर ब्रह्मांडीय रथ की तरह बना है, हर कोने पर तराशा हुआ पत्थर का पहिया, पूर्वी घाट के आकाश के सामने खड़ा।',
    },
    image: '/images/temple/complex-view.webp',
    alt: 'Chariot-shaped main temple complex atop Ratnagiri Hill',
  },
  {
    id: 'divine-destination',
    eyebrow: { en: 'STATE 03 · THE DIVINE DESTINATION', te: 'దశ 03 · దివ్య గమ్యం',
  hi: 'चरण 03 · दिव्य गंतव्य' },
    title: { en: 'The Lord of Truth Himself', te: 'సత్య స్వరూపుడైన స్వామి',
  hi: 'स्वयं सत्य के स्वामी' },
    body: {
      en: 'Inside the sanctum, Sri Veera Venkata Satyanarayana Swamy manifests in the rare Trimurtyatmaka form, flanked by Anantha Lakshmi Satyavati Ammavaru and Lord Shiva.',
      te: 'గర్భాలయంలో శ్రీ వీర వెంకట సత్యనారాయణ స్వామి అరుదైన త్రిమూర్త్యాత్మక రూపంలో, అనంత లక్ష్మీ సత్యవతి అమ్మవారు మరియు పరమేశ్వరులతో కొలువై ఉన్నారు.',
  hi: 'गर्भगृह में श्री वीर वेंकट सत्यनारायण स्वामी दुर्लभ त्रिमूर्त्यात्मक स्वरूप में विराजमान हैं, दोनों ओर अनंत लक्ष्मी सत्यवती अम्मावारु और भगवान शिव।',
    },
    image: '/images/temple/sanctum-deities.webp',
    alt: 'Sri Veera Venkata Satyanarayana Swamy with Anantha Lakshmi Satyavati Ammavaru and Lord Shiva in the sanctum',
    sacred: true,
  },
  {
    id: 'the-pilgrimage',
    eyebrow: { en: 'STATE 04 · THE PILGRIMAGE', te: 'దశ 04 · యాత్ర',
  hi: 'चरण 04 · तीर्थयात्रा' },
    title: { en: 'Every Step Becomes a Vow', te: 'ప్రతి అడుగూ ఒక మొక్కు',
  hi: 'हर कदम एक व्रत बन जाता है' },
    body: {
      en: 'Climb the stone steps or ride the Ghat Road, join the daily Vratham, and share the free Annadanam meal served to every pilgrim on the hill.',
      te: 'రాతి మెట్లు ఎక్కండి లేదా ఘాట్ రోడ్డులో చేరండి, రోజువారీ వ్రతంలో పాల్గొనండి, కొండపై ప్రతి యాత్రికుడికి అందించే ఉచిత అన్నదానాన్ని పంచుకోండి.',
  hi: 'पत्थर की सीढ़ियाँ चढ़िए या घाट रोड से जाइए, प्रतिदिन के व्रत में सम्मिलित हों, और पर्वत पर हर तीर्थयात्री को दिए जाने वाले निःशुल्क अन्नदान भोजन में सहभागी बनें।',
    },
    image: '/images/temple/temple-steps.webp',
    alt: 'Stone steps climbing Ratnagiri Hill to the temple',
  },
];

const PIN_MIN_WIDTH = 1024;

export const RatnagiriStory: React.FC = () => {
  const { t, lang } = useLanguage();
  const { reducedMotion } = useAccessibility();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setPinned(false);
      return;
    }
    const mq = window.matchMedia(`(min-width: ${PIN_MIN_WIDTH}px)`);
    if (!mq.matches) {
      setPinned(false);
      return;
    }
    setPinned(true);
    let revert: (() => void) | undefined;
    let cancelled = false;

    void (async () => {
      // The pinned story sits well below the fold. Wait until it is nearly in view
      // before pulling GSAP + ScrollTrigger, so first load stays light.
      const near = sectionRef.current;
      if (near && 'IntersectionObserver' in window) {
        await new Promise<void>((resolve) => {
          const io = new IntersectionObserver(
            (entries) => {
              if (!entries.some((e) => e.isIntersecting)) return;
              io.disconnect();
              resolve();
            },
            { rootMargin: '200px 0px' }
          );
          io.observe(near);
          if (cancelled) {
            io.disconnect();
            resolve();
          }
        });
      }
      if (cancelled || !sectionRef.current) return;
      const [g, st] = await Promise.all([
        (await import('../../lib/motionCore')).loadGsap(),
        (await import('../../lib/motionCore')).loadScrollTrigger(),
      ]);
      if (cancelled || !sectionRef.current) return;
      const gsap = g.default;
      const { ScrollTrigger } = st;
      const section = sectionRef.current;
      const stages = stageRefs.current.filter(Boolean) as HTMLDivElement[];
      const dots = dotRefs.current.filter(Boolean) as HTMLSpanElement[];
      if (stages.length !== STORY_STATES.length) return;

      const ctx = gsap.context(() => {
        gsap.set(stages, { autoAlpha: 0 });
        gsap.set(stages[0], { autoAlpha: 1 });
        dots.forEach((d, i) => d.classList.toggle('is-active', i === 0));

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=3200',
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(
                STORY_STATES.length - 1,
                Math.floor(self.progress * STORY_STATES.length)
              );
              dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
            },
          },
        });

        STORY_STATES.forEach((state, i) => {
          if (i === 0) return;
          const stage = stages[i];
          const img = stage.querySelector('img');
          const textBlock = stage.querySelector('.story-text');
          // Crossfade into the next state. Sacred imagery fades only, never transforms.
          tl.to(stages[i - 1], { autoAlpha: 0, duration: 0.55 }, `state-${i}`)
            .fromTo(
              stage,
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 0.55 },
              `state-${i}+=0.15`
            );
          if (!state.sacred && img) {
            tl.fromTo(
              img,
              { scale: 1.09 },
              { scale: 1, duration: 1.15, ease: 'power1.out' },
              `state-${i}+=0.15`
            );
          }
          if (textBlock) {
            tl.fromTo(
              textBlock,
              { y: 34, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.5 },
              `state-${i}+=0.35`
            );
          }
        });

        // Settle the final state so the exit feels natural, then unpin.
        tl.to({}, { duration: 0.5 });
      }, section);

      const { scheduleScrollTriggerRefresh } = await import('../../lib/motionCore');
      void scheduleScrollTriggerRefresh();
      const refreshOnLoad = () => ScrollTrigger.refresh();
      section.querySelectorAll('img').forEach((img) => {
        if (!img.complete) img.addEventListener('load', refreshOnLoad, { once: true });
      });
      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label={t({ en: 'The story of Ratnagiri', te: 'రత్నగిరి కథ',
  hi: 'रत्नगिरि की कथा' })}
      className={`relative bg-[#2E0B14] text-[#FBF7F0] overflow-hidden ${pinned ? 'h-screen' : ''}`}
    >
      {pinned ? (
        // Pinned theater: states absolutely stacked, driven by scroll.
        <div className="relative h-full w-full">
          {STORY_STATES.map((state, i) => (
            <div
              key={state.id}
              ref={(el) => {
                stageRefs.current[i] = el;
              }}
              className="absolute inset-0"
              style={{ visibility: i === 0 ? 'visible' : 'hidden' }}
            >
              <img
                src={state.image}
                srcSet={respSet(state.image)}
                sizes="(max-width: 1200px) 100vw, 1200px"
                alt={state.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2E0B14] via-[#2E0B14]/45 to-[#2E0B14]/60" />
              <div className="story-text relative z-10 h-full flex flex-col items-center justify-center text-center px-6 max-w-3xl mx-auto">
                <span className="text-[11px] uppercase tracking-[0.28em] text-[#F5A623] font-semibold">
                  {t(state.eyebrow)}
                </span>
                <h2
                  className={`mt-4 font-display text-4xl lg:text-6xl font-semibold leading-tight ${lang === 'te' ? 'font-telugu' : ''}`}
                >
                  {t(state.title)}
                </h2>
                <div className="gold-hairline w-40 my-6" aria-hidden="true" />
                <p
                  className={`text-base lg:text-lg text-[#FBF7F0]/85 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}
                >
                  {t(state.body)}
                </p>
              </div>
            </div>
          ))}
          {/* Progress dots */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3" aria-hidden="true">
            {STORY_STATES.map((state, i) => (
              <span
                key={state.id}
                ref={(el) => {
                  dotRefs.current[i] = el;
                }}
                className="story-dot block w-2 h-2 rounded-full bg-[#FBF7F0]/35 transition-all duration-300 [&.is-active]:bg-[#F5A623] [&.is-active]:scale-150"
              />
            ))}
          </div>
        </div>
      ) : (
        // Calm stacked version: mobile, reduced motion, no-JS.
        <div className="divide-y divide-[#F5A623]/20">
          {STORY_STATES.map((state) => (
            <article key={state.id} className="relative">
              <img
                src={state.image}
                srcSet={respSet(state.image)}
                sizes="(max-width: 640px) 92vw, 900px"
                alt={state.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-72 sm:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2E0B14] via-[#2E0B14]/40 to-transparent" aria-hidden="true" />
              <div className="relative z-10 -mt-24 px-5 pb-8 max-w-2xl mx-auto text-center">
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#F5A623] font-semibold">
                  {t(state.eyebrow)}
                </span>
                <h2
                  className={`mt-2 font-display text-2xl sm:text-3xl font-semibold ${lang === 'te' ? 'font-telugu' : ''}`}
                >
                  {t(state.title)}
                </h2>
                <p
                  className={`mt-3 text-sm sm:text-base text-[#FBF7F0]/85 leading-relaxed ${lang === 'te' ? 'font-telugu' : ''}`}
                >
                  {t(state.body)}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
