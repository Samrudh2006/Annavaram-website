import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, Minus, Settings, RotateCcw, Send, ShieldAlert, Square, Volume2, VolumeX, X } from 'lucide-react';
import { FAQ_LIST } from '../../data/faq';
import { OFFICIAL_CONTACTS } from '../../data/officialLinks';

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
// The model chain takes 17-19 s when the curated knowledge-base match is just
// under the verbatim threshold, and the old 9 s abort made the widget answer
// "no verified answer" while a correct sourced reply was still on its way.
const REQUEST_TIMEOUT_MS = 25000;
const TTS_URL = `${SUPABASE_URL}/functions/v1/seva-mitra-tts`;

/** Server-side neural voices. Female is the default, switchable in the widget. */
const VOICE_NAMES = {
  te: { female: 'te-IN-ShrutiNeural', male: 'te-IN-MohanNeural' },
  en: { female: 'en-IN-NeerjaNeural', male: 'en-IN-PrabhatNeural' },
} as const;

type VoiceState = 'idle' | 'listening' | 'thinking' | 'speaking' | 'error';

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
}

/** Speech input uses the browser's own recogniser; it is the only free, keyless route to it. */
const recognitionCtor = (): (new () => SpeechRecognitionLike) | null => {
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
};

const readPref = (key: string, fallback: string) => {
  try {
    return window.localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
};

const writePref = (key: string, value: string) => {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* private mode: keep the session default */
  }
};

/** What the voice reads: the answer without the source line or extra spacing. */
const TE_DIGITS = ['సున్నా', 'ఒకటి', 'రెండు', 'మూడు', 'నాలుగు', 'ఐదు', 'ఆరు', 'ఏడు', 'ఎనిమిది', 'తొమ్మిది'];
const TE_TEENS = ['పది', 'పదకొండు', 'పన్నెండు', 'పదమూడు', 'పద్నాలుగు', 'పదిహేను', 'పదహారు', 'పదిహేడు', 'పద్దెనిమిది', 'పంతొమ్మిది'];
const TE_TENS = ['', '', 'ఇరవై', 'ముప్పై', 'నలభై', 'యాభై', 'అరవై', 'డెబ్బై', 'ఎనభై', 'తొంభై'];
const EN_ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven',
  'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const EN_TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

/** A number said the way a Telugu speaker says it, up to thousands. */
const teNumber = (n: number): string => {
  if (n < 10) return TE_DIGITS[n];
  if (n < 20) return TE_TEENS[n - 10];
  if (n < 100) {
    const tens = Math.floor(n / 10);
    const unit = n % 10;
    return TE_TENS[tens] + (unit ? ` ${TE_DIGITS[unit]}` : '');
  }
  if (n < 1000) {
    const hundreds = Math.floor(n / 100);
    const rest = n % 100;
    const head = hundreds === 1 ? 'వంద' : `${teNumber(hundreds)} వందలు`;
    return head + (rest ? ` ${teNumber(rest)}` : '');
  }
  const thousands = Math.floor(n / 1000);
  const rest = n % 1000;
  const head = thousands === 1 ? 'వెయ్యి' : `${teNumber(thousands)} వేలు`;
  return head + (rest ? ` ${teNumber(rest)}` : '');
};

/** The same in English, so the English voice does not read digits. */
const enNumber = (n: number): string => {
  if (n < 20) return EN_ONES[n];
  if (n < 100) {
    const tens = Math.floor(n / 10);
    const unit = n % 10;
    return EN_TENS[tens] + (unit ? ` ${EN_ONES[unit]}` : '');
  }
  if (n < 1000) {
    const hundreds = Math.floor(n / 100);
    const rest = n % 100;
    return `${EN_ONES[hundreds]} hundred` + (rest ? ` ${enNumber(rest)}` : '');
  }
  const thousands = Math.floor(n / 1000);
  const rest = n % 1000;
  return `${enNumber(thousands)} thousand` + (rest ? ` ${enNumber(rest)}` : '');
};

const speakDigits = (digits: string, te: boolean): string =>
  digits
    .split('')
    .map((d) => (te ? TE_DIGITS[Number(d)] : EN_ONES[Number(d)]))
    .join(' ');

/**
 * Turns an answer into the words a voice should say: no source footers, no URLs,
 * numbers and clock times spelled out in the language being spoken, and long
 * digit runs (phone numbers) read one digit at a time.
 */
const spokenForm = (text: string, lang: 'te' | 'en' = 'te') => {
  const te = lang === 'te';
  let out = text
    .split('\n')
    .filter((line) => !line.trim().startsWith('— Source'))
    .join(' ');
  // Links and handles are for the eye, not the ear.
  out = out.replace(/\bhttps?:\/\/\S+/g, ' ');
  out = out.replace(/\bwww\.\S+/g, ' ');
  out = out.replace(/\b[a-z0-9.-]+\.(?:nic\.in|gov\.in|com|in|org)\b/gi, ' ');
  out = out.replace(/\S+@\S+/g, ' ');
  // Clock times first, so "6:30" is not treated as two plain numbers.
  out = out.replace(/(\d{1,2}):(\d{2})/g, (_m, h, mm) => {
    const hour = Number(h);
    const minute = Number(mm);
    if (te) return `${teNumber(hour)} గంటల` + (minute ? ` ${teNumber(minute)} నిమిషాల` : '');
    return minute ? `${enNumber(hour)} ${enNumber(minute)}` : `${enNumber(hour)} o'clock`;
  });
  // Long digit runs are read one digit at a time.
  out = out.replace(/\d{6,}/g, (m) => speakDigits(m, te));
  // Everything else as a whole number.
  out = out.replace(/\d+/g, (m) => {
    const n = Number(m);
    if (!Number.isFinite(n) || n > 999999) return speakDigits(m, te);
    return te ? teNumber(n) : enNumber(n);
  });
  return out.replace(/\s+/g, ' ').trim();
};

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

/** Common Telugu words as people type them in English letters. */
const TENGLISH_WORDS = /\b(enti|emi|em|ela|ekkada|eppudu|enta|entha|cheyandi|cheppandi|cheppu|undi|unnaya|unnadi|kavali|ledu|ledha|naaku|naku|nenu|meeru|mee|gurinchi|samayalu|samayam|dharalu|dhara|gadulu|gadi|vasati|vasathi|darshanam|chusukovali|cheraali|cheraalante|ravali|velali|ante|andi|ayyindi|kadha|kada|inka|chala|tondaraga|sahayam|pooja|puja|ochadam|adagali|cheyali)\b/i;

/** Telugu script means Telugu; English letters mean English, or Tenglish when Telugu words show up. */
function detectLang(text: string, current: MitraLang): MitraLang {
  if (/[\u0C00-\u0C7F]/.test(text)) return 'te';
  if (TENGLISH_WORDS.test(text)) return 'tenglish';
  if (!/[A-Za-z]{2}/.test(text)) return current;
  return 'en';
}

export const SevaMitraWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  // Telugu is the default on every page. After that the language follows the
  // visitor automatically: Telugu script gives Telugu, English words give English,
  // Telugu written in English letters gives Tenglish (see detectLang).
  const [dockBottom, setDockBottom] = useState<number | null>(null);

  // The hero carries a slim timings strip pinned to its own bottom edge, and on a
  // phone that strip fills the bottom of the first screen. A dock fixed to the
  // viewport floor lands on top of it, so measure the strip and sit above it.
  React.useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const strip = document.querySelector('[data-hero-strip]');
      const safe = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--seva-safe-bottom')) || 0;
      let offset = 20 + safe;
      const dockEl = document.querySelector('.seva-dock') as HTMLElement | null;
      const dockH = dockEl ? dockEl.offsetHeight : 0;
      if (strip) {
        const r = strip.getBoundingClientRect();
        // Only lift while the strip still occupies the lower part of the screen.
        // As it scrolls past, the lift would otherwise push the dock off the top.
        if (r.top < window.innerHeight && r.bottom > 0 && r.top > window.innerHeight * 0.45) {
          offset = Math.max(offset, Math.round(window.innerHeight - r.top) + 12);
        }
      }
      if (dockH) offset = Math.min(offset, Math.round(window.innerHeight - dockH - 8));
      setDockBottom(offset);
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const [mitraLang, setMitraLang] = useState<MitraLang>('te');

  // The language in use right now, readable synchronously so an answer and its voice
  // follow what the visitor just typed or said, not the previous message.
  const langRef = React.useRef<MitraLang>(mitraLang);
  langRef.current = mitraLang;

  // The opening greeting follows the chosen language too, as long as the
  // conversation has not started yet.
  React.useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === 'greet' ? [{ ...prev[0], text: GREETINGS[mitraLang] }] : prev,
    );
  }, [mitraLang]);
  const [input, setInput] = useState('');
  const [pending, setPending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'greet', sender: 'mitra', text: GREETINGS.te },
  ]);
  const [voiceOn, setVoiceOn] = useState(() => readPref('seva-mitra-voice', 'on') === 'on');
  const [voiceGender, setVoiceGender] = useState<'female' | 'male'>(() =>
    readPref('seva-mitra-voice-gender', 'female') === 'male' ? 'male' : 'female',
  );
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [voiceNote, setVoiceNote] = useState('');
  const [heard, setHeard] = useState('');
  const [, setHandsFree] = useState(false);
  const recognitionRef = React.useRef<SpeechRecognitionLike | null>(null);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const handsFreeRef = React.useRef(false);
  const micSupported = React.useMemo(() => Boolean(recognitionCtor()), []);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();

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

  const unknownReply = (query: string): ChatMessage => {
    const suggestions = SUGGESTED_CHIPS[langRef.current].slice(0, 3).join(' · ');
    return {
      id: `m-${Date.now()}`,
      sender: 'mitra',
      text:
        langRef.current === 'te'
          ? `దీనికి ఖచ్చితమైన సమాచారం నా దగ్గర లేదు. దయచేసి సెంట్రల్ ఇన్ఫర్మేషన్ సెంటర్ (${OFFICIAL_CONTACTS.croAccommodationPhone}) కు కాల్ చేయండి. ఇవి కూడా అడగవచ్చు: ${suggestions}`
          : langRef.current === 'tenglish'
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
          langRef.current === 'te'
            ? 'భద్రతా సూచన: సేవా మిత్ర ఎప్పుడూ OTPలు, కార్డ్ వివరాలు లేదా చెల్లింపులను స్వీకరించదు. దయచేసి అధికారిక aptemples.ap.gov.in పోర్టల్‌ను మాత్రమే ఉపయోగించండి.'
            : langRef.current === 'tenglish'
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
        langRef.current === 'te'
          ? match.answer.te
          : langRef.current === 'tenglish'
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
        body: JSON.stringify({ query: question, lang: langRef.current, sessionId }),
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

  /** Stops any speech in flight, from the server clip or the device. */
  const stopSpeaking = React.useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    try {
      window.speechSynthesis?.cancel();
    } catch {
      /* ignore */
    }
  }, []);

  /** Plays one layer of the server chain: IndicF5, the tiny CPU voice, or Google. */
  const playServerVoice = React.useCallback(
    async (clean: string, lang: 'te' | 'en', voice: string, allowGoogle: boolean): Promise<boolean> => {
      try {
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort(), 15000);
        const resp = await fetch(TTS_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: SUPABASE_PUBLISHABLE_KEY,
            Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({ text: clean, lang, voice, allowGoogle }),
          signal: controller.signal,
        });
        window.clearTimeout(timer);
        if (!resp.ok) return false;
        const data = (await resp.json()) as { url?: string };
        if (!data.url) return false;
        await new Promise<void>((resolve) => {
          const audio = new Audio(data.url);
          audioRef.current = audio;
          audio.onended = () => resolve();
          audio.onerror = () => resolve();
          void audio.play().catch(() => resolve());
        });
        audioRef.current = null;
        return true;
      } catch {
        return false;
      }
    },
    [],
  );

  /** The device's own voice. Free and offline, but only when it has the language. */
  const playDeviceVoice = React.useCallback(async (clean: string, lang: 'te' | 'en'): Promise<boolean> => {
    const synth = window.speechSynthesis;
    if (!synth) return false;
    const wanted = lang === 'en' ? 'en' : 'te';
    const match = synth
      .getVoices()
      .find((v) => v.lang.toLowerCase().replace('_', '-').startsWith(wanted));
    if (!match) return false;
    await new Promise<void>((resolve) => {
      const utter = new SpeechSynthesisUtterance(clean);
      utter.voice = match;
      utter.lang = match.lang;
      utter.rate = 0.95;
      utter.onend = () => resolve();
      utter.onerror = () => resolve();
      synth.speak(utter);
      window.setTimeout(resolve, Math.min(30000, 4000 + clean.length * 90));
    });
    return true;
  }, []);

  /**
   * Speaks an answer, open source first: IndicF5, then the tiny CPU Telugu voice,
   * then the device's own voice, and only last the keyless Google endpoint. The
   * assistant is never silent while any of those can speak. Returns false when
   * nothing could be spoken.
   */
  const speak = React.useCallback(
    async (text: string): Promise<boolean> => {
      const lang = langRef.current === 'en' ? 'en' : 'te';
      const clean = spokenForm(text, lang).slice(0, 600);
      if (!clean) return false;
      setVoiceState('speaking');
      const voice = VOICE_NAMES[lang][voiceGender];
      if (await playServerVoice(clean, lang, voice, false)) return true;
      if (await playDeviceVoice(clean, lang)) return true;
      return playServerVoice(clean, lang, voice, true);
    },
    [mitraLang, voiceGender, playServerVoice, playDeviceVoice],
  );

  const handleSend = async (textToSend?: string) => {
    const clean = (textToSend ?? input).trim();
    if (!clean) return;
    stopSpeaking();
    // Auto-detect: Telugu script means Telugu; plain English letters bring a Telugu
    // session back to English. Tenglish is only ever chosen in settings.
    const detected: MitraLang = detectLang(clean, langRef.current);
    if (detected !== langRef.current) {
      langRef.current = detected;
      setMitraLang(detected);
    }
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: 'user', text: clean };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) {
      setInput('');
      handsFreeRef.current = false;
      setHandsFree(false);
    }
    setPending(true);
    setVoiceState('thinking');
    setHeard('');

    const answer = await askAssistant(clean);
    setPending(false);

    const reply: ChatMessage = answer
      ? { id: `ai-${Date.now()}`, sender: 'mitra', text: answer.reply, mode: answer.mode, sources: answer.sources }
      : resolveReply(clean);
    setMessages((prev) => [...prev, reply]);

    if (!voiceOn) {
      setVoiceState('idle');
      return;
    }
    const spoke = await speak(reply.text);
    if (spoke && handsFreeRef.current) startListening();
    else setVoiceState('idle');
  };

  /** Stops listening, speaking and hands-free mode in one go. */
  const stopAll = React.useCallback(() => {
    handsFreeRef.current = false;
    setHandsFree(false);
    const rec = recognitionRef.current;
    recognitionRef.current = null;
    try {
      rec?.abort();
    } catch {
      /* ignore */
    }
    stopSpeaking();
    setVoiceState('idle');
    setVoiceNote('');
    setHeard('');
  }, [stopSpeaking]);

  /** One tap on the mic: listen, transcribe, ask, answer out loud. */
  const startListening = () => {
    const Ctor = recognitionCtor();
    if (!Ctor) {
      setVoiceState('error');
      setVoiceNote('Voice input needs Chrome, Edge or Safari. You can type your question instead.');
      return;
    }
    stopSpeaking();
    try {
      recognitionRef.current?.abort();
    } catch {
      /* ignore */
    }
    const rec = new Ctor();
    recognitionRef.current = rec;
    rec.lang = mitraLang === 'en' ? 'en-IN' : 'te-IN';
    rec.continuous = false;
    rec.interimResults = true;
    setHeard('');
    setVoiceNote('');
    setVoiceState('listening');
    let finalText = '';

    rec.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        if (result.isFinal) finalText += result[0].transcript;
        else interim += result[0].transcript;
      }
      setHeard((finalText || interim).trim());
    };

    rec.onerror = (event) => {
      const code = String(event?.error ?? '');
      handsFreeRef.current = false;
      setHandsFree(false);
      if (code === 'aborted') {
        setVoiceState('idle');
        return;
      }
      setVoiceState('error');
      setVoiceNote(
        code === 'no-speech'
          ? 'I did not catch that. Tap the mic and speak again.'
          : code === 'not-allowed' || code === 'service-not-allowed'
            ? 'Microphone is blocked. Allow it in your browser, or type your question.'
            : 'I could not hear that clearly. Please try again or type.',
      );
    };

    rec.onend = () => {
      recognitionRef.current = null;
      const said = finalText.trim();
      if (said) {
        setHeard('');
        void handleSend(said);
      } else {
        setVoiceState((prev) => (prev === 'listening' ? 'idle' : prev));
      }
    };

    try {
      rec.start();
    } catch {
      setVoiceState('error');
      setVoiceNote('Microphone could not start. Please type your question.');
    }
  };

  const toggleVoice = () => {
    const next = !voiceOn;
    setVoiceOn(next);
    writePref('seva-mitra-voice', next ? 'on' : 'off');
    if (!next) stopSpeaking();
    if (next) setVoiceState('idle');
  };

  const switchGender = () => {
    const next = voiceGender === 'female' ? 'male' : 'female';
    setVoiceGender(next);
    writePref('seva-mitra-voice-gender', next);
  };

  // Closing the panel silences everything.
  React.useEffect(() => {
    if (!open) stopAll();
  }, [open, stopAll]);

  return (
    <div
      className="seva-dock fixed right-3 z-[60] sm:right-5"
      style={dockBottom === null ? undefined : { bottom: `${dockBottom}px` }}
    >
        {open && (
          <div
            ref={panelRef}
            id="seva-mitra-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="seva-mitra-title"
            tabIndex={-1}
            className="seva-panel fixed inset-x-0 bottom-0 z-[70] flex max-h-[85dvh] flex-col overflow-hidden rounded-t-2xl border-2 border-[#F5A623] bg-[#FBF7F0] shadow-2xl outline-none sm:static sm:z-auto sm:mb-3 sm:w-96 sm:max-h-[min(34rem,80dvh)] sm:rounded-lg"
          >
            {/* Header */}
            <div data-mitra-head className="bg-[#2E0B14] text-[#FBF7F0] px-4 py-3 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <img
                  data-mitra-avatar
                  loading="lazy"
                  decoding="async"
                  src={`${import.meta.env.BASE_URL}images/brand/seva-mitra-garuda.webp`}
                  alt=""
                  className="w-9 h-9 rounded-full bg-[#FBF7F0] p-0.5 object-contain border border-[#F5A623]"
                />
                <div>
                  <h2 id="seva-mitra-title" className="font-display text-lg font-semibold leading-none text-[#FBF7F0]">
                    Seva Mitra
                  </h2>
                  <span data-mitra-sub className="text-[10px] text-[#F5A623] tracking-wider uppercase">
                    Verified Pilgrim Guide
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={toggleVoice}
                  aria-pressed={voiceOn}
                  aria-label={voiceOn ? 'Voice on, tap to mute' : 'Muted, tap to turn voice on'}
                  title={voiceOn ? 'Voice on' : 'Muted'}
                  className="p-2.5 min-w-11 min-h-11 inline-flex items-center justify-center rounded-full hover:bg-[#2E0B14] text-[#F5A623] cursor-pointer"
                >
                  {voiceOn ? <Volume2 className="w-4 h-4" aria-hidden="true" /> : <VolumeX className="w-4 h-4" aria-hidden="true" />}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSettings((v) => !v)}
                  aria-label="Settings"
                  aria-expanded={showSettings}
                  title="Settings"
                  className="p-2.5 min-w-11 min-h-11 inline-flex items-center justify-center rounded-full hover:bg-[#2E0B14] text-[#FBF7F0] cursor-pointer"
                >
                  <Settings className="w-4 h-4" aria-hidden="true" />
                </button>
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
                {/* Settings: language, voice and hands-free live here so the header stays clean. */}
                {showSettings && (
                  <div className="px-3 py-2.5 bg-[#FBF7F0] border-b border-[#2E0B14]/20 space-y-2 shrink-0" role="group" aria-label="Seva Mitra settings">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <button
                        type="button"
                        onClick={switchGender}
                        aria-pressed={voiceGender === 'male'}
                        className="px-2.5 min-h-11 inline-flex items-center rounded-md text-[11px] font-semibold bg-[#FBF7F0] text-[#2E0B14] border border-[#2E0B14]/30 hover:border-[#F5A623] transition-colors cursor-pointer"
                      >
                        {voiceGender === 'female' ? 'Female voice' : 'Male voice'}
                      </button>
                    </div>
                  </div>
                )}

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
                  {/* Suggested chips scroll with the conversation: keeping them out of the
                      fixed column is what stops the input row being pushed out of a short
                      panel (landscape phone with the keyboard open). */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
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
                  <div ref={messagesEndRef} />
                </div>

                {/* Live voice state: what it is doing right now, with one tap to stop. */}
                {(voiceState !== 'idle' || heard || voiceNote) && (
                  <div
                    className="px-3 py-2 bg-[#2E0B14] text-[#FBF7F0] text-[11px] flex items-center justify-between gap-2 shrink-0"
                    role="status"
                    aria-live="polite"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          voiceState === 'listening'
                            ? 'bg-[#F5A623] animate-pulse'
                            : voiceState === 'speaking' || voiceState === 'thinking'
                              ? 'bg-[#F5A623]'
                              : voiceState === 'error'
                                ? 'bg-red-400'
                                : 'bg-[#FBF7F0]/60'
                        }`}
                        aria-hidden="true"
                      />
                      <span className={`truncate ${mitraLang === 'te' ? 'font-telugu' : ''}`}>
                        {voiceNote ||
                          heard ||
                          (voiceState === 'listening'
                            ? mitraLang === 'te'
                              ? 'వినిపిస్తోంది… మాట్లాడండి'
                              : 'Listening… speak now'
                            : voiceState === 'thinking'
                              ? 'Looking this up…'
                              : voiceState === 'speaking'
                                ? 'Speaking…'
                                : '')}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={stopAll}
                      className="min-h-9 px-2.5 inline-flex items-center gap-1 rounded-md bg-[#FBF7F0]/15 hover:bg-[#FBF7F0]/25 text-[#FBF7F0] text-[11px] font-semibold cursor-pointer shrink-0"
                    >
                      <Square className="w-3 h-3" aria-hidden="true" />
                      <span>Stop</span>
                    </button>
                  </div>
                )}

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
                      mitraLang === 'te'
                        ? 'టైప్ చేయండి, లేదా మైక్ నొక్కి మాట్లాడండి…'
                        : 'Type, or tap the mic and speak…'
                    }
                    className="flex-1 min-h-11 px-3 py-2 rounded-md bg-[#FBF7F0] border border-[#2E0B14]/30 text-xs text-[#2E0B14] focus:outline-none focus:border-[#F5A623]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (voiceState === 'listening') {
                        stopAll();
                      } else {
                        // Using the mic means hands-free: the assistant listens again after it speaks.
                        handsFreeRef.current = true;
                        setHandsFree(true);
                        startListening();
                      }
                    }}
                    aria-label={voiceState === 'listening' ? 'Stop listening' : 'Ask by voice'}
                    aria-pressed={voiceState === 'listening'}
                    title={micSupported ? 'Ask by voice' : 'Voice input needs Chrome, Edge or Safari'}
                    className={`p-2.5 min-w-12 min-h-12 inline-flex items-center justify-center rounded-full cursor-pointer transition-colors ${
                      voiceState === 'listening'
                        ? 'bg-[#2E0B14] text-[#F5A623] ring-2 ring-[#F5A623]'
                        : 'bg-[#F5A623] text-[#2E0B14] hover:bg-[#F5A623]'
                    }`}
                  >
                    {voiceState === 'listening' ? <Square className="w-4 h-4" /> : <Mic className="w-5 h-5" />}
                  </button>
                  <button
                    type="submit"
                    aria-label="Send typed message"
                    className="p-2.5 min-w-11 min-h-11 inline-flex items-center justify-center rounded-md bg-[#2E0B14] hover:bg-[#2E0B14] text-[#F5A623] cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>

                <div data-mitra-foot className="px-3 py-1.5 bg-[#2E0B14] text-[10px] text-[#FBF7F0]/75 flex items-center gap-1.5 shrink-0">
                  <ShieldAlert className="w-3 h-3 text-[#F5A623] shrink-0" aria-hidden="true" />
                  <span>Answers follow the official Devasthanam pages · Never share OTPs or bank details</span>
                </div>
              </>
            )}
          </div>
        )}

      {/* Mascot trigger. Hidden while the panel is open; tucks away on scroll like the other dock buttons. */}
      {!open && (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => {
            setOpen(true);
            setMinimized(false);
          }}
          aria-label={
            mitraLang === 'te'
              ? 'సేవా మిత్ర సహాయకుడిని తెరవండి'
              : 'Open Seva Mitra assistant'
          }
          aria-expanded={open}
          aria-controls="seva-mitra-panel"
          aria-haspopup="dialog"
          className="group relative flex min-h-11 items-center gap-1.5 bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2 rounded-lg sm:gap-2"
        >
          <span className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-md bg-[#F5A623] text-[#2E0B14] text-[13px] sm:text-sm font-semibold tracking-wide shadow-[0_6px_16px_rgba(23,16,15,0.38)] border border-[#FBF7F0]/60 transition-[color,background-color,border-color,box-shadow,transform,opacity] duration-300 group-hover:-translate-y-0.5">
            <span className="w-2 h-2 rounded-full bg-[#2E0B14] animate-pulse" aria-hidden="true" />
            <span>{mitraLang === 'te' ? 'సేవా మిత్ర' : 'Seva Mitra'}</span>
          </span>
          <img
            loading="eager"
            fetchPriority="high"
            decoding="async"
            src={`${import.meta.env.BASE_URL}images/brand/seva-mitra-garuda-full.webp`}
            srcSet={`${import.meta.env.BASE_URL}images/brand/seva-mitra-garuda-full-320.webp 320w, ${import.meta.env.BASE_URL}images/brand/seva-mitra-garuda-full.webp 530w`}
            sizes="(min-width: 640px) 200px, 120px"
            alt=""
            className="h-28 sm:h-48 w-auto object-contain drop-shadow-[0_10px_22px_rgba(23,16,15,0.5)] transition-transform duration-300 group-hover:scale-105 select-none"
          />
        </button>
      )}
    </div>
  );
};
