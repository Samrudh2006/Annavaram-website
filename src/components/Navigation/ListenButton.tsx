import React, { useEffect, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const TEXT = {
  en: 'The temple is open from 3:30 AM to 9:00 PM. Sarva Darshan is free, from 6:00 AM to 9:00 PM. Satyanarayana Vratham batches run from 6:00 AM to 6:00 PM. There is a midday break from 12:00 to 12:30 PM for Rajabhoga Nivedana.',
  te: 'ఆలయ సమయాలు ఉదయం మూడు ముప్పై నుండి రాత్రి తొమ్మిది వరకు. సర్వదర్శనం ఉచితం, ఉదయం ఆరు నుండి రాత్రి తొమ్మిది వరకు. సత్యనారాయణ వ్రతం ఉదయం ఆరు నుండి సాయంత్రం ఆరు వరకు. మధ్యాహ్నం పన్నెండు నుండి పన్నెండు ముప్పై వరకు రాజభోగ నివేదన విరామం ఉంటుంది.',
};

export const ListenButton: React.FC = () => {
  const { t, lang } = useLanguage();
  const [speaking, setSpeaking] = useState(false);
  const [note, setNote] = useState(false);
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => () => {
    if (supported) window.speechSynthesis.cancel();
  }, [supported]);

  if (!supported) return null;

  const toggle = () => {
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    const code = lang === 'te' ? 'te-IN' : 'en-IN';
    const u = new SpeechSynthesisUtterance(TEXT[lang === 'te' ? 'te' : 'en']);
    u.lang = code;
    const voice = synth.getVoices().find((v) => v.lang.replace('_', '-').toLowerCase().startsWith(code.slice(0, 2).toLowerCase()));
    if (voice) u.voice = voice;
    setNote(lang === 'te' && !voice);
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    synth.cancel();
    synth.speak(u);
    setSpeaking(true);
  };

  return (
    <div>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={speaking}
        className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-[#F5A623]/55 px-3 text-xs text-[#FBF7F0] cursor-pointer hover:border-[#F5A623] relative after:content-[''] after:absolute after:inset-x-0 after:-inset-y-[5px]"
      >
        <Volume2 className="w-4 h-4 text-[#F5A623]" aria-hidden="true" />
        <span>
          {speaking
            ? t({ en: 'Stop', te: 'ఆపండి' })
            : t({ en: 'Listen to timings', te: 'సమయాలు వినండి' })}
        </span>
      </button>
      {note && (
        <p role="status" className="mt-2 text-[10px] text-[#FBF7F0]/70">
          {t({
            en: 'No Telugu voice found on this device.',
            te: 'ఈ పరికరంలో తెలుగు వాయిస్ లేదు. సెట్టింగ్స్‌లో Telugu text-to-speech ఇన్‌స్టాల్ చేయండి.',
          })}
        </p>
      )}
    </div>
  );
};
