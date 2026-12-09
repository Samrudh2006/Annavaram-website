import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, RotateCcw, Send, ShieldAlert, X } from 'lucide-react';
import { FAQ_LIST } from '../../data/faq';
import { OFFICIAL_CONTACTS, OFFICIAL_PORTALS } from '../../data/officialLinks';

type MitraLang = 'en' | 'te' | 'tenglish';

interface ChatMessage {
  id: string;
  sender: 'user' | 'mitra';
  text: string;
  route?: string;
  routeLabel?: string;
}

const SUGGESTED_CHIPS: Record<MitraLang, string[]> = {
  en: ['Darshan timings?', 'Vratham rates?', 'Book rooms?', 'Prasadam & Sundial?', 'How to reach?', 'Festivals?'],
  te: ['దర్శన సమయాలు?', 'వ్రతం ధరలు?', 'వసతి గదులు?', 'ప్రసాదం?', 'ఎలా చేరుకోవాలి?', 'ఉత్సవాలు?'],
  tenglish: ['Darshan timings?', 'Vratham rate?', 'Rooms booking?', 'Prasadam?', 'Travel & Station?', 'Helplines?'],
};

const GREETINGS: Record<MitraLang, string> = {
  en: 'Namaskaram! I am Seva Mitra. Ask me about verified Darshan timings, Satyanarayana Vratham rates, accommodation, or travel to Ratnagiri. I never collect OTPs or payments.',
  te: 'నమస్కారం! నేను సేవా మిత్ర. ధృవీకరించబడిన దర్శన వేళలు, సత్యనారాయణ వ్రతం ధరలు, వసతి మరియు ప్రయాణ వివరాల గురించి అడగండి.',
  tenglish: 'Namaskaram! Nenu Seva Mitra. Verified Darshan timings, Vratham rates, rooms, leda travel gurinchi adagandi. Nenu payments leda OTPs collect cheyanu.',
};

export const SevaMitraWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [mitraLang, setMitraLang] = useState<MitraLang>('en');
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'greet', sender: 'mitra', text: GREETINGS.en },
  ]);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);
  const dockRef = React.useRef<HTMLDivElement>(null);
  // True while the dock would sit on top of a link or button at the bottom of
  // the screen. The dock then tucks away, so it never covers a control; it
  // returns as soon as the control has scrolled past.
  const [tucked, setTucked] = useState(false);
  const navigate = useNavigate();

  React.useEffect(() => {
    if (open) {
      setTucked(false);
      return;
    }
    let frame = 0;
    let hidden = false;
    const check = () => {
      frame = 0;
      const dock = dockRef.current;
      if (!dock) return;
      const r = dock.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) return;
      const area = r.width * r.height;
      let overlap = 0;
      let targetRatio = 0;
      const targets = document.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea');
      targets.forEach((el) => {
        if (dock.contains(el)) return;
        const style = window.getComputedStyle(el);
        if (style.visibility === 'hidden' || style.display === 'none' || style.pointerEvents === 'none') return;
        const b = el.getBoundingClientRect();
        if (b.width < 24 || b.height < 16) return;
        if (b.bottom <= 0 || b.top >= window.innerHeight) return;
        const ix = Math.min(r.right, b.right) - Math.max(r.left, b.left);
        const iy = Math.min(r.bottom, b.bottom) - Math.max(r.top, b.top);
        if (ix > 0 && iy > 0) {
          const shared = ix * iy;
          overlap = Math.max(overlap, shared);
          targetRatio = Math.max(targetRatio, shared / (b.width * b.height));
        }
      });
      // Hysteresis, so the dock does not flicker at the threshold.
      const ratio = overlap / area;
      // A control is covered if the dock eats any real part of it, or a small
      // control is mostly hidden behind it.
      const next = hidden ? ratio > 0.01 || targetRatio > 0.1 : ratio > 0.03 || targetRatio > 0.25;
      if (next !== hidden) {
        hidden = next;
        setTucked(next);
      }
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(check);
    };
    check();
    const timer = window.setInterval(check, 1500);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.clearInterval(timer);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [open]);

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleLangChange = (next: MitraLang) => {
    setMitraLang(next);
    setMessages((prev) => [
      ...prev,
      { id: `lang-${Date.now()}`, sender: 'mitra', text: GREETINGS[next] },
    ]);
  };

  const resolveReply = (query: string): ChatMessage => {
    const q = query.toLowerCase();

    // Safety guard: never accept payments, OTPs, or banking details
    if (/(otp|pin|card|cvv|upi|pay|bank|password)/.test(q)) {
      return {
        id: `m-${Date.now()}`,
        sender: 'mitra',
        text:
          mitraLang === 'te'
            ? 'భద్రతా సూచన: సేవా మిత్ర ఎప్పుడూ OTPలు, కార్డ్ వివరాలు లేదా చెల్లింపులను స్వీకరించదు. దయచేసి అధికారిక aptemples.ap.gov.in పోర్టల్‌ను మాత్రమే ఉపయోగించండి.'
            : mitraLang === 'tenglish'
            ? 'Safety Alert: Seva Mitra eppudu OTPs, card details leda payments teesukodu. Official aptemples.ap.gov.in portal matrame vadandi.'
            : 'Safety Notice: Seva Mitra never accepts payments, OTPs, or banking details. Please complete all bookings directly on the official aptemples.ap.gov.in portal.',
      };
    }

    // Score-based curated FAQ matching so multi-keyword queries find the exact best answer
    let bestMatch = null as (typeof FAQ_LIST)[number] | null;
    let bestScore = 0;
    for (const item of FAQ_LIST) {
      let score = 0;
      for (const k of item.keywords) {
        if (q.includes(k)) score += 2;
      }
      if (item.question.en.toLowerCase().includes(q) || item.question.te.includes(query)) {
        score += 3;
      }
      if (score > bestScore) {
        bestScore = score;
        bestMatch = item;
      }
    }
    const match = bestScore > 0 ? bestMatch : null;

    if (match) {
      const text =
        mitraLang === 'te'
          ? match.answer.te
          : mitraLang === 'tenglish'
          ? match.tenglishAnswer
          : match.answer.en;

      const routeMap: Record<string, { route: string; label: string }> = {
        Darshan: { route: '/darshan-sevas', label: 'Open Darshan & Sevas' },
        Sevas: { route: '/darshan-sevas#sevas', label: 'View Sevas & Vratham' },
        Accommodation: { route: '/stay-guide', label: 'Open Stay & Guide' },
        Travel: { route: '/stay-guide', label: 'View Travel & Map' },
      };
      const nav = routeMap[match.category];

      return {
        id: `m-${Date.now()}`,
        sender: 'mitra',
        text: `${text}\n\n— Source: annavaramdevasthanam.nic.in / aptemples.ap.gov.in`,
        route: nav?.route,
        routeLabel: nav?.label,
      };
    }

    return {
      id: `m-${Date.now()}`,
      sender: 'mitra',
      text:
        mitraLang === 'te'
          ? `దీనికి సంబంధించిన ఖచ్చితమైన సమాచారం కోసం దయచేసి అధికారిక సెంట్రల్ ఇన్ఫర్మేషన్ సెంటర్ (${OFFICIAL_CONTACTS.croAccommodationPhone}) లేదా annavaramdevasthanam.nic.in ను సంప్రదించండి.`
          : mitraLang === 'tenglish'
          ? `Ee vishayam lo exact official info kosam dayachesi Central Information Center (${OFFICIAL_CONTACTS.croAccommodationPhone}) ki call cheyandi leda annavaramdevasthanam.nic.in chudandi.`
          : `I only share verified Devasthanam information. For this specific query, please contact the official Central Information Center at ${OFFICIAL_CONTACTS.croAccommodationPhone} or visit annavaramdevasthanam.nic.in.`,
      route: '/faq-contact',
      routeLabel: 'Open FAQ & Helplines',
    };
  };

  const handleSend = async (textToSend?: string) => {
    const clean = (textToSend ?? input).trim();
    if (!clean || isTyping) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: 'user', text: clean };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    // Safety guard runs client-side immediately before any network call
    if (/(otp|pin|card|cvv|upi|pay|bank|password)/.test(clean.toLowerCase())) {
      setMessages((prev) => [...prev, resolveReply(clean)]);
      setIsTyping(false);
      return;
    }

    try {
      const resp = await fetch('/api/seva-mitra', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: clean, lang: mitraLang }),
      });
      if (resp.ok) {
        const data = (await resp.json()) as { reply?: string; liveAi?: boolean };
        if (data.liveAi && data.reply) {
          setMessages((prev) => [
            ...prev,
            { id: `ai-${Date.now()}`, sender: 'mitra', text: data.reply! },
          ]);
          setIsTyping(false);
          return;
        }
      }
    } catch {
      // Offline / local dev without Cloudflare Worker: fall back seamlessly to curated engine
    }

    window.setTimeout(() => {
      const botMsg = resolveReply(clean);
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 260);
  };

  return (
    <div
      ref={dockRef}
      data-tucked={tucked ? 'true' : 'false'}
      className="seva-dock fixed right-3 z-[60] sm:right-5"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="mb-3 w-[calc(100vw-2.5rem)] sm:w-96 rounded-lg bg-[#FBF7F0] border-2 border-[#F5A623] shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#2E0B14] text-[#FBF7F0] px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img loading="lazy" decoding="async"
                  src="/images/brand/seva-mitra-garuda.webp"
                  alt="Seva Mitra Garuda"
                  className="w-9 h-9 rounded-full bg-[#FBF7F0] p-0.5 object-contain border border-[#F5A623]"
                />
                <div>
                  <h2 className="font-display text-lg font-semibold leading-none text-[#FBF7F0]">
                    Seva Mitra
                  </h2>
                  <span className="text-[10px] text-[#F5A623] tracking-wider uppercase">
                    Verified Pilgrim Guide
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setMessages([{ id: `greet-${Date.now()}`, sender: 'mitra', text: GREETINGS[mitraLang] }])}
                  aria-label="Reset conversation"
                  title="Reset conversation"
                  className="p-1.5 rounded-full hover:bg-[#2E0B14] text-[#F5A623] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setMinimized((m) => !m)}
                  aria-label="Minimize Seva Mitra"
                  className="p-1.5 rounded-full hover:bg-[#2E0B14] text-[#FBF7F0] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Seva Mitra"
                  className="p-1.5 rounded-full hover:bg-[#2E0B14] text-[#FBF7F0] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {!minimized && (
              <>
                {/* Language Switcher */}
                <div className="px-3 py-2 bg-[#FBF7F0] border-b border-[#2E0B14]/20 flex items-center justify-between gap-2">
                  <div className="flex gap-1">
                    {(['en', 'te', 'tenglish'] as const).map((l) => (
                      <button
                        key={l}
                        type="button"
                        onClick={() => handleLangChange(l)}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                          mitraLang === l
                            ? 'bg-[#2E0B14] text-[#F5A623]'
                            : 'bg-[#FBF7F0] text-[#2E0B14] hover:bg-[#2E0B14]/10'
                        }`}
                      >
                        {l === 'en' ? 'English' : l === 'te' ? 'తెలుగు' : 'Tenglish'}
                      </button>
                    ))}
                  </div>
                  <a
                    href={OFFICIAL_PORTALS.apTemplesBooking}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2E0B14] hover:underline"
                  >
                    <span>Portal</span>
                  </a>
                </div>

                {/* Messages */}
                <div className="p-3.5 space-y-3 max-h-72 overflow-y-auto bg-[#FBF7F0]">
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                          m.sender === 'user'
                            ? 'bg-[#2E0B14] text-[#FBF7F0] rounded-br-sm'
                            : 'bg-[#FBF7F0] text-[#2E0B14] border border-[#2E0B14]/25 rounded-bl-sm'
                        } ${mitraLang === 'te' ? 'font-telugu' : ''}`}
                      >
                        {m.text}
                      </div>
                      {m.route && m.routeLabel && (
                        <button
                          type="button"
                          onClick={() => navigate(m.route!)}
                          className="mt-1.5 text-[11px] font-semibold text-[#2E0B14] hover:text-[#F5A623] underline cursor-pointer"
                        >
                          {m.routeLabel} →
                        </button>
                      )}
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex items-start">
                      <div className="rounded-lg rounded-bl-sm px-3.5 py-2 bg-[#FBF7F0] border border-[#2E0B14]/25 text-xs text-[#2E0B14]/75">
                        ...
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Suggested Chips */}
                <div className="px-3 py-2 flex flex-wrap gap-1.5 bg-[#FBF7F0]/60 border-t border-[#2E0B14]/15">
                  {SUGGESTED_CHIPS[mitraLang].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => handleSend(chip)}
                      className={`px-2.5 py-1 rounded-md bg-[#FBF7F0] border border-[#2E0B14]/30 text-[11px] text-[#2E0B14] hover:border-[#F5A623] transition-colors cursor-pointer ${
                        mitraLang === 'te' ? 'font-telugu' : ''
                      }`}
                    >
                      {chip}
                    </button>
                  ))}
                </div>

                {/* Input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="p-2.5 bg-[#FBF7F0] border-t border-[#2E0B14]/25 flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={
                      mitraLang === 'te'
                        ? 'మీ ప్రశ్నను టైప్ చేయండి...'
                        : 'Ask about darshan, sevas, stay...'
                    }
                    className="flex-1 px-3 py-2 rounded-md bg-[#FBF7F0] border border-[#2E0B14]/30 text-xs text-[#2E0B14] focus:outline-none focus:border-[#F5A623]"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="p-2 rounded-md bg-[#2E0B14] hover:bg-[#2E0B14] text-[#F5A623] cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>

                <div className="px-3 py-1.5 bg-[#2E0B14] text-[10px] text-[#FBF7F0]/75 flex items-center gap-1.5">
                  <ShieldAlert className="w-3 h-3 text-[#F5A623] shrink-0" />
                  <span>Curated verified info · Never share OTPs or bank details</span>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Natural Free-Standing Mascot Trigger (No Box Container) */}
      <button
        type="button"
        onClick={() => {
          setOpen((o) => !o);
          setMinimized(false);
        }}
        aria-label="Open Seva Mitra Assistant"
        className="group relative flex flex-col items-end sm:flex-row gap-0.5 sm:gap-1.5 bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-none"
      >
        <span className="mb-0 sm:mb-12 inline-flex items-center gap-2 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-md bg-[#F5A623] group-hover:bg-[#F5A623] text-[#2E0B14] text-[13px] sm:text-sm font-semibold tracking-wide shadow-[0_10px_24px_rgba(23,16,15,0.45)] border border-[#FBF7F0]/60 transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-300 group-hover:-translate-y-0.5">
          <span className="w-2 h-2 rounded-full bg-[#2E0B14] animate-pulse" />
          <span>{mitraLang === 'te' ? 'సేవా మిత్ర' : 'Seva Mitra'}</span>
        </span>
        <img loading="lazy" decoding="async"
          src="/images/brand/seva-mitra-garuda-full.webp"
          alt="Seva Mitra Garuda"
          className="h-24 sm:h-32 w-auto object-contain drop-shadow-[0_16px_28px_rgba(23,16,15,0.55)] transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-1 select-none"
        />
      </button>
    </div>
  );
};
