import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const WhatsAppShare: React.FC = () => {
  const { t } = useLanguage();
  const url = `${window.location.origin}${import.meta.env.BASE_URL}`;
  const text = t({
    en: `Annavaram temple guide (unofficial site) ${url}`,
    te: `అన్నవరం ఆలయ గైడ్ (అనధికారిక సైట్) ${url}`,
  });
  const href = `https://wa.me/?text=${encodeURIComponent(text)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-[#2E0B14] text-xs font-medium text-[#FBF7F0] border border-[#F5A623]/40 transition-colors hover:border-[#F5A623]"
    >
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#F5A623]" aria-hidden="true">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2zm0 1.8a8.1 8.1 0 1 1-4.3 15l-.3-.18-3.1.82.83-3.03-.2-.31A8.1 8.1 0 0 1 12.04 3.8zm-3 3.9c-.2 0-.5.07-.75.35-.26.28-1 1-1 2.4s1.03 2.8 1.17 3c.15.2 2 3.2 4.95 4.35 2.45.97 2.95.78 3.48.73.53-.05 1.7-.7 1.95-1.37.24-.67.24-1.25.17-1.37-.07-.12-.27-.2-.56-.34-.3-.15-1.7-.85-1.97-.94-.27-.1-.46-.15-.66.15-.2.3-.76.94-.93 1.13-.17.2-.34.22-.63.07-.3-.15-1.24-.46-2.37-1.46-.87-.78-1.46-1.74-1.63-2.04-.17-.3-.02-.46.13-.6.13-.13.3-.34.44-.5.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.66-1.6-.9-2.17-.24-.57-.48-.5-.66-.5z" />
      </svg>
      <span>{t({ en: 'Share on WhatsApp', te: 'WhatsApp లో షేర్' })}</span>
    </a>
  );
};
