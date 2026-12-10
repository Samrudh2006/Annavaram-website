import React, { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const InstallButton: React.FC = () => {
  const { t } = useLanguage();
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [hint, setHint] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (standalone) setInstalled(true);
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPromptEvent(e as InstallPromptEvent);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (installed) return null;

  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/.test(ua);
  const inApp = /; wv\)|FBAN|FBAV|Instagram|Line\/|WhatsApp|GSA\//.test(ua) || (/Android/.test(ua) && !/Chrome\//.test(ua));

  const onClick = async () => {
    if (promptEvent) {
      await promptEvent.prompt();
      await promptEvent.userChoice;
      setPromptEvent(null);
      return;
    }
    setHint((v) => !v);
  };

  let hintText = t({
    en: 'Open the browser menu and choose Install app or Add to Home screen.',
    te: 'బ్రౌజర్ మెనూ తెరిచి Install app లేదా Add to Home screen ఎంచుకోండి.',
  });
  if (isIOS) {
    hintText = t({
      en: 'In Safari, tap Share, then Add to Home Screen.',
      te: 'Safari లో Share నొక్కి, Add to Home Screen ఎంచుకోండి.',
    });
  } else if (inApp) {
    hintText = t({
      en: 'This page is open inside another app. Open it in Chrome, then use the menu and choose Install app.',
      te: 'ఈ పేజీ మరో యాప్ లోపల తెరుచుకుంది. Chrome లో తెరిచి, మెనూలో Install app ఎంచుకోండి.',
    });
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={onClick}
        aria-expanded={hint}
        className="flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#2E0B14]/90 hover:bg-[#2E0B14] border border-[#F5A623]/55 text-xs text-[#FBF7F0] cursor-pointer relative after:content-[''] after:absolute after:inset-x-0 after:-inset-y-[6px]"
      >
        <Download className="w-4 h-4 text-[#F5A623]" aria-hidden="true" />
        <span>{t({ en: 'Install app', te: 'యాప్ ఇన్‌స్టాల్' })}</span>
      </button>
      {hint && !promptEvent && (
        <p
          role="status"
          className="absolute right-0 top-full mt-2 w-60 rounded-md bg-[#2E0B14] border border-[#F5A623]/55 p-3 text-xs leading-relaxed text-[#FBF7F0]"
        >
          {hintText}
        </p>
      )}
    </div>
  );
};
