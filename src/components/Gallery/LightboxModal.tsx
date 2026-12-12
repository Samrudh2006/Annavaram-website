import { teLabel } from '../../data/teLabels';
import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useFocusTrap } from '../../lib/useFocusTrap';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage, type BilingualText } from '../../context/LanguageContext';
import { ExternalLink } from 'lucide-react';
import assetManifest from '../../data/assetManifest.json';

interface ManifestEntry {
  filename: string;
  source: string;
  license: string;
  author: string;
}

const findCredit = (src: string): ManifestEntry | undefined =>
  (assetManifest as ManifestEntry[]).find(
    (e) => src === `/${e.filename}` || src.endsWith(`/${e.filename}`)
  );

export interface GalleryPhoto {
  id: string;
  src: string;
  title: BilingualText;
  caption: BilingualText;
  category:
    | 'Temple Architecture'
    | 'Divine Moments'
    | 'Festivals'
    | 'Ratnagiri'
    | 'Temple Events'
    | 'Surroundings';
  attribution: string;
}

interface LightboxModalProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  photos,
  activeIndex,
  onClose,
  onSelect,
}) => {
  const { t, lang } = useLanguage();
  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelect((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onSelect((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, photos.length, onClose, onSelect]);

  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, activeIndex !== null);

  return (
    <AnimatePresence>
      {activePhoto && activeIndex !== null && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={t(activePhoto.title)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-[#2E0B14]/95 flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 p-2.5 rounded-md bg-[#2E0B14] text-[#FBF7F0] hover:text-[#F5A623] border border-[#F5A623]/40 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect((activeIndex - 1 + photos.length) % photos.length);
            }}
            aria-label="Previous image"
            className="hidden sm:flex p-3 rounded-md bg-[#2E0B14]/90 text-[#FBF7F0] hover:text-[#F5A623] border border-[#F5A623]/35 mr-4 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-[#2E0B14] border border-[#F5A623]/40 rounded-lg overflow-hidden shadow-2xl"
          >
            <div className="bg-[#2E0B14] flex items-center justify-center max-h-[68vh]">
              <img loading="lazy" decoding="async"
                src={activePhoto.src}
                alt={t(activePhoto.title)}
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>
            <div className="p-5 sm:p-6 text-[#FBF7F0]">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#F5A623] font-semibold">
                  {teLabel(activePhoto.category, lang)}
                </span>
                <span className="text-xs text-[#FBF7F0]/60">{teLabel(activePhoto.attribution, lang)}</span>
              </div>
              {(() => {
                const credit = findCredit(activePhoto.src);
                if (!credit) return null;
                return (
                  <p className={`mt-2 text-xs text-[#FBF7F0]/65 ${lang === 'te' ? 'font-telugu' : ''}`}>
                    {t({ en: 'Photo credit:', te: 'చిత్ర క్రెడిట్:',
  hi: 'चित्र श्रेय:' })} {credit.author} · {credit.license} ·{' '}
                    <a
                      href={credit.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-[#F5A623]"
                    >
                      Wikimedia Commons
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </p>
                );
              })()}
              <h3 className={`font-display text-2xl font-semibold mt-1 ${lang === 'te' ? 'font-telugu' : ''}`}>
                {t(activePhoto.title)}
              </h3>
              <p className={`text-sm text-[#FBF7F0]/80 mt-1.5 ${lang === 'te' ? 'font-telugu' : ''}`}>
                {t(activePhoto.caption)}
              </p>
            </div>
          </motion.div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect((activeIndex + 1) % photos.length);
            }}
            aria-label="Next image"
            className="hidden sm:flex p-3 rounded-md bg-[#2E0B14]/90 text-[#FBF7F0] hover:text-[#F5A623] border border-[#F5A623]/35 ml-4 cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
