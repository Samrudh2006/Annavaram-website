import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, RotateCcw, Send, ShieldAlert, X } from 'lucide-react';
import { FAQ_LIST } from '../../data/faq';
import { OFFICIAL_CONTACTS, OFFICIAL_PORTALS } from '../../data/officialLinks';
import { useDockVisible } from '../../lib/useDockVisible';

type MitraLang = 'en' | 'te' | 'tenglish';

interface ChatMessage {
  id: string;
  sender: 'user' | 'mitra';
  text: string;
  route?: string;
  routeLabel?: string;
  mode?: 'official' | 'web' | 'mixed' | 'offline';
  sources?: { title: string; url: string; label: string }[];
}

const SUPABASE_URL =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() ||
  'https://utnrogbxyndihnodszzt.supabase.co';
const SUPABASE_PUBLISHABLE_KEY =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ||
  'sb_publishable_tUyvRtJpH-pTQMbObegYrQ_-93nuq1V';
const ASSISTANT_URL = `${SUPABASE_URL}/functions/v1/seva-mitra`;
const REQUEST_TIMEOUT_MS = 9000;

/** Stable per-tab id, used only for the assistant's own rate limiting. */
const sessionId = (() => {
  try {
    const key = 'seva-mitra-session';
    let value = window.sessionStorage.getItem(key);
    if (!value) {
      value = (crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`).slice(0, 64);
      window.sessionStorage.setItem(key, value);
    }
    return value;
  } catch {
    return 'anon';
  }
})();

const SUGGESTED_CHIPS: Record<MitraLang, string[]> = {
  en: ['Darshan timings?', 'Vratham rates?', 'Book rooms?', 'How to reach?', 'Wheelchair access?', 'Festivals?'],
  te: ['దర్శన సమయాలు?', 'వ్రతం ధరలు?', 'వసతి గదులు?', 'ఎలా చేరుకోవాలి?', 'వీల్‌చైర్ సౌకర్యం?', 'ఉత్సవాలు?'],
  tenglish: ['Darshan timings?', 'Vratham rate?', 'Rooms booking?', 'Travel & Station?', 'Wheelchair?', 'Festivals?'],
};

const GREETINGS: Record<MitraLang, string> = {
  en: 'Namaskaram! I am Seva Mitra. Ask me anything about the visit: darshan timings, vratham rates, rooms, travel, what to wear, access for elders, or the devasthanam schools. I never ask for OTPs or payments.',
  te: 'నమస్కారం! నేను సేవా మిత్ర. దర్శనం, వ్రతం, వసతి, ప్రయాణం, దుస్తులు, పెద్దవారి సౌకర్యం లేదా దేవస్థానం పాఠశాలల గురించి ఏదైనా అడగండి. నేను ఎప్పుడూ OTP లేదా చెల్లింపులు అడగను.',
  tenglish: 'Namaskaram! Nenu Seva Mitra. Darshanam, vratham, rooms, travel, dress, peddavari facility leda devasthanam schools gurinchi emaina adagandi. Nenu eppudu OTPs leda payments adaganu.',
};

/** FAQ entries that actually state a price. Used to stop a price question being answered with something else. */
const PRICE_ENTRY_IDS = new Set(['faq-seegra', 'faq-vratham', 'faq-yantralayam']);
const PRICE_INTENT = /(price|cost|rate|fee|fees|charge|charges|how much|entha|dhara|ticket rate|rupee|₹)/;

const formatTime = (d: Date) => d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

export const SevaMitraWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [mitraLang, setMitraLang] = useState<MitraLang>('en');
  const [input, setInput] = useState('');
  const [pending, setPending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'greet', sender: 'mitra', text: GREETINGS.en },
  ]);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  const dockVisible = useDockVisible();

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, pending]);

  // Move focus into the dialog when it opens, and back to the trigger when it closes.
  React.useEffect(() => {
    if (!open) return;
    const isWide = window.matchMedia('(min-width: 640px)').matches;
    if (isWide) inputRef.current?.focus();
    else panelRef.current?.focus();
    return () => triggerRef.current?.focus();
  }, [open]);

  // Escape closes the assistant.
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const handleLangChange = (next: MitraLang) => {
    setMitraLang(next);
    setMessages((prev) => [
      ...prev,
      { id: `lang-${Date.now()}`, sender: 'mitra', text: GREETINGS[next] },
    ]);
  };

  const unknownReply = (query: string): ChatMessage => {
    const suggestions = SUGGESTED_CHIPS[mitraLang].slice(0, 3).join(' · ');
    return {
      id: `m-${Date.now()}`,
      sender: 'mitra',
      text:
        mitraLang === 'te'
          ? `దీనికి ఖచ్చితమైన సమాచారం నా దగ్గర లేదు. దయచేసి సెంట్రల్ ఇన్ఫర్మేషన్ సెంటర్ (${OFFICIAL_CONTACTS.croAccommodationPhone}) కు కాల్ చేయండి. ఇవి కూడా అడగవచ్చు: ${suggestions}`
          : mitraLang === 'tenglish'
          ? `Deeni ki exact info naa daggara ledu. Dayachesi Central Information Center (${OFFICIAL_CONTACTS.croAccommodationPhone}) ki call cheyandi. Evi kuda adagochu: ${suggestions}`
          : `I do not have a verified answer for "${query.slice(0, 60)}". Please call the official Central Information Center at ${OFFICIAL_CONTACTS.croAccommodationPhone}. Things I can answer right now: ${suggestions}.`,
      route: '/faq-contact',
      routeLabel: 'Open FAQ & Helplines',
      mode: 'offline',
    };
  };

  /** Offline / unreachable fallback: the curated verified answers. */
  const resolveReply = (query: string): ChatMessage => {
    const q = query.toLowerCase();

    if (/(otp|\bpin\b|\bcvv\b|\bupi\b|password|card number|bank account)/.test(q)) {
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

    // A price question must be answered by an entry that states a price.
    const asksPrice = PRICE_INTENT.test(q);
    if (bestMatch && asksPrice && !PRICE_ENTRY_IDS.has(bestMatch.id)) {
      const priced = FAQ_LIST.filter((f) => PRICE_ENTRY_IDS.has(f.id) && f.keywords.some((k) => q.includes(k)));
      bestMatch = priced[0] ?? null;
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
        mode: 'offline',
      };
    }

    return unknownReply(query);
  };

  /** Ask the grounded assistant. Returns null when it is unreachable or refuses. */
  const askAssistant = async (
    question: string,
  ): Promise<{ reply: string; mode: 'official' | 'web' | 'mixed'; sources: { title: string; url: string; label: string }[] } | null> => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const resp = await fetch(ASSISTANT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ query: question, lang: mitraLang, sessionId }),
        signal: controller.signal,
      });
      if (!resp.ok) return null;
      const data = (await resp.json()) as {
        reply?: string | null;
        mode?: 'official' | 'web' | 'mixed';
        sources?: { title: string; url: string; label: string }[];
      };
      const reply = data.reply?.trim();
      if (!reply) return null;
      return { reply, mode: data.mode ?? 'official', sources: data.sources ?? [] };
    } catch {
      return null;
    } finally {
      window.clearTimeout(timer);
    }
  };

  const handleSend = async (textToSend?: string) => {
    const clean = (textToSend ?? input).trim();
    if (!clean) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: 'user', text: clean };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setPending(true);

    const answer = await askAssistant(clean);
    setPending(false);

    if (answer) {
      setMessages((prev) => [
        ...prev,
        { id: `ai-${Date.now()}`, sender: 'mitra', text: answer.reply, mode: answer.mode, sources: answer.sources },
      ]);
      return;
    }
    setMessages((prev) => [...prev, resolveReply(clean)]);
  };

  return (
    <div
      className={`seva-dock fixed right-3 z-[60] sm:right-5 transition-transform duration-300 ${
        !open && !dockVisible ? 'translate-y-[130%] pointer-events-none' : ''
      }`}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id="seva-mitra-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="seva-mitra-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            className="fixed inset-x-0 bottom-0 z-[70] flex max-h-[85dvh] flex-col overflow-hidden rounded-t-2xl border-2 border-[#F5A623] bg-[#FBF7F0] shadow-2xl outline-none sm:static sm:z-auto sm:mb-3 sm:w-96 sm:max-h-[min(34rem,80dvh)] sm:rounded-lg"
          >
            {/* Header */}
            <div className="bg-[#2E0B14] text-[#FBF7F0] px-4 py-3 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/images/brand/seva-mitra-garuda.webp"
                  alt=""
                  className="w-9 h-9 rounded-full bg-[#FBF7F0] p-0.5 object-contain border border-[#F5A623]"
                />
                <div>
                  <h2 id="seva-mitra-title" className="font-display text-lg font-semibold leading-none text-[#FBF7F0]">
                    Seva Mitra
                  </h2>
                  <span className="text-[10px] text-[#F5A623] tracking-wider uppercase">
                    Verified Pilgrim Guide
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={() =>
                    setMessages([{ id: `greet-${Date.now()}`, sender: 'mitra', text: GREETINGS[mitraLang] }])
                  }
                  aria-label="Reset conversation"
                  title="Reset conversation"
                  className="p-2.5 min-w-11 min-h-11 inline-flex items-center justify-center rounded-full hover:bg-[#2E0B14] text-[#F5A623] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setMinimized((m) => !m)}
                  aria-label={minimized ? 'Expand Seva Mitra' : 'Minimize Seva Mitra'}
                  aria-expanded={!minimized}
                  className="p-2.5 min-w-11 min-h-11 inline-flex items-center justify-center rounded-full hover:bg-[#2E0B14] text-[#FBF7F0] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close Seva Mitra"
                  className="p-2.5 min-w-11 min-h-11 inline-flex items-center justify-center rounded-full hover:bg-[#2E0B14] text-[#FBF7F0] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {!minimized && (
              <>
                {/* Language Switcher */}
                <div className="px-3 py-2 bg-[#FBF7F0] border-b border-[#2E0B14]/20 flex items-center justify-between gap-2 shrink-0">
                  <div className="flex gap-1">
                    {(['en', 'te', 'tenglish'] as const).map((l) => (
                      <button
                        key={l}
                        type="button"
                        onClick={() => handleLangChange(l)}
                        aria-pressed={mitraLang === l}
                        className={`px-3 min-h-11 inline-flex items-center rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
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
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2E0B14] hover:underline min-h-11 px-1"
                  >
                    <span>Portal</span>
                  </a>
                </div>

                {/* Messages */}
                <div
                  className="flex-1 min-h-0 p-3.5 space-y-3 overflow-y-auto bg-[#FBF7F0]"
                  aria-live="polite"
                  aria-relevant="additions text"
                  aria-label="Conversation with Seva Mitra"
                >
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
                        {m.sender === 'mitra' && (
                          <span className="block mt-1 text-[10px] text-[#2E0B14]/55">
                            {m.mode === 'offline'
                              ? 'Offline verified answer'
                              : m.mode === 'web'
                              ? 'General web sources'
                              : m.mode === 'mixed'
                              ? 'Official facts + web sources'
                              : 'Official devasthanam facts'}{' '}
                            · {formatTime(new Date())}
                          </span>
                        )}
                      </div>
                      {m.sender === 'mitra' && m.sources && m.sources.length > 0 && (
                        <ul className="mt-1 max-w-[85%] space-y-0.5">
                          {m.sources.slice(0, 4).map((s, i) => (
                            <li key={`${m.id}-s${i}`} className="text-[10px] leading-snug text-[#2E0B14]/70">
                              {s.url ? (
                                <a
                                  href={s.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="underline hover:text-[#F5A623]"
                                >
                                  {s.label === 'web' ? `Web: ${s.title.slice(0, 48)}` : s.title}
                                </a>
                              ) : (
                                <span>{s.title}</span>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                      {m.route && m.routeLabel && (
                        <button
                          type="button"
                          onClick={() => navigate(m.route!)}
                          className="mt-1.5 min-h-11 text-[11px] font-semibold text-[#2E0B14] hover:text-[#F5A623] underline cursor-pointer"
                        >
                          {m.routeLabel} →
                        </button>
                      )}
                    </div>
                  ))}
                  {pending && (
                    <div className="flex items-start">
                      <div className="rounded-lg rounded-bl-sm px-3.5 py-2 bg-[#FBF7F0] border border-[#2E0B14]/25 text-xs text-[#2E0B14]/75">
                        <span aria-hidden="true">...</span>
                        <span className="sr-only">Seva Mitra is thinking</span>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Suggested Chips */}
                <div className="px-3 py-2 flex flex-wrap gap-1.5 bg-[#FBF7F0]/60 border-t border-[#2E0B14]/15 shrink-0">
                  {SUGGESTED_CHIPS[mitraLang].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => handleSend(chip)}
                      className={`px-3 min-h-11 inline-flex items-center rounded-md bg-[#FBF7F0] border border-[#2E0B14]/30 text-[11px] text-[#2E0B14] hover:border-[#F5A623] transition-colors cursor-pointer ${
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
                    void handleSend();
                  }}
                  className="p-2.5 bg-[#FBF7F0] border-t border-[#2E0B14]/25 flex items-center gap-2 shrink-0"
                >
                  <label htmlFor="seva-mitra-input" className="sr-only">
                    Your question for Seva Mitra
                  </label>
                  <input
                    id="seva-mitra-input"
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    maxLength={400}
                    autoComplete="off"
                    placeholder={
                      mitraLang === 'te' ? 'మీ ప్రశ్నను టైప్ చేయండి...' : 'Ask about darshan, sevas, stay...'
                    }
                    className="flex-1 min-h-11 px-3 py-2 rounded-md bg-[#FBF7F0] border border-[#2E0B14]/30 text-xs text-[#2E0B14] focus:outline-none focus:border-[#F5A623]"
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    className="p-2.5 min-w-11 min-h-11 inline-flex items-center justify-center rounded-md bg-[#2E0B14] hover:bg-[#2E0B14] text-[#F5A623] cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>

                <div className="px-3 py-1.5 bg-[#2E0B14] text-[10px] text-[#FBF7F0]/75 flex items-center gap-1.5 shrink-0">
                  <ShieldAlert className="w-3 h-3 text-[#F5A623] shrink-0" aria-hidden="true" />
                  <span>Answers follow the official Devasthanam pages · Never share OTPs or bank details</span>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mascot trigger. Hidden while the panel is open; tucks away on scroll like the other dock buttons. */}
      {!open && (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => {
            setOpen(true);
            setMinimized(false);
          }}
          aria-label="Open Seva Mitra assistant"
          aria-expanded={open}
          aria-controls="seva-mitra-panel"
          aria-haspopup="dialog"
          className="group relative flex flex-col items-end sm:flex-row gap-0.5 sm:gap-1.5 bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2 rounded-lg"
        >
          <span className="mb-0 sm:mb-12 inline-flex items-center gap-2 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-md bg-[#F5A623] group-hover:bg-[#F5A623] text-[#2E0B14] text-[13px] sm:text-sm font-semibold tracking-wide shadow-[0_10px_24px_rgba(23,16,15,0.45)] border border-[#FBF7F0]/60 transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-300 group-hover:-translate-y-0.5">
            <span className="w-2 h-2 rounded-full bg-[#2E0B14] animate-pulse" aria-hidden="true" />
            <span>{mitraLang === 'te' ? 'సేవా మిత్ర' : 'Seva Mitra'}</span>
          </span>
          <img
            loading="lazy"
            decoding="async"
            src="/images/brand/seva-mitra-garuda-full.webp"
            alt=""
            className="h-16 sm:h-32 w-auto object-contain drop-shadow-[0_16px_28px_rgba(23,16,15,0.55)] transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-1 select-none"
          />
        </button>
      )}
    </div>
  );
};
