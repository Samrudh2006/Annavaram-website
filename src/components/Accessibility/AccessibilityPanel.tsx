import React, { useState } from 'react';
import { Accessibility, RotateCcw, X } from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { useLanguage } from '../../context/LanguageContext';
import { useDockVisible } from '../../lib/useDockVisible';

export const AccessibilityPanel: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const {
    fontScale,
    setFontScale,
    highContrast,
    toggleHighContrast,
    reducedMotion,
    toggleReducedMotion,
    resetAll,
  } = useAccessibility();
  const { t } = useLanguage();
  const dockVisible = useDockVisible();

  return (
    <div
      className="utility-dock fixed bottom-3 left-3 z-[60] sm:bottom-5 sm:left-5"
      data-dock-hidden={!dockVisible && !open && !focusWithin ? 'true' : undefined}
      onFocus={() => setFocusWithin(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusWithin(false);
      }}
    >
      {open && (
        <div
          role="dialog"
          aria-label="Accessibility Controls"
          className="mb-3 w-72 rounded-lg bg-[#2E0B14] text-[#FBF7F0] border border-[#F5A623]/50 shadow-2xl p-4 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-[#F5A623]">
              {t({ en: 'Accessibility', te: 'సౌలభ్య నియంత్రణలు',
  hi: 'सुगम्यता' })}
            </h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close accessibility panel"
              className="p-1 rounded-full hover:bg-[#2E0B14] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Font Scale */}
          <div className="space-y-1.5">
            <span className="text-xs text-[#FBF7F0]/80">
              {t({ en: 'Text Size', te: 'అక్షర పరిమాణం',
  hi: 'अक्षर आकार' })}
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(['base', 'lg', 'xl'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setFontScale(s)}
                  className={`py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    fontScale === s
                      ? 'bg-[#F5A623] text-[#2E0B14]'
                      : 'bg-[#2E0B14] text-[#FBF7F0]'
                  }`}
                >
                  {s === 'base' ? 'A' : s === 'lg' ? 'A+' : 'A++'}
                </button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-2">
            <button
              type="button"
              onClick={toggleHighContrast}
              aria-pressed={highContrast}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#2E0B14] text-xs font-medium cursor-pointer"
            >
              <span>{t({ en: 'High Contrast', te: 'అధిక కాంట్రాస్ట్',
  hi: 'उच्च कंट्रास्ट' })}</span>
              <span className="text-[#F5A623] font-bold">{highContrast ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={toggleReducedMotion}
              aria-pressed={reducedMotion}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#2E0B14] text-xs font-medium cursor-pointer"
            >
              <span>{t({ en: 'Reduced Motion', te: 'తక్కువ యానిమేషన్',
  hi: 'कम एनिमेशन' })}</span>
              <span className="text-[#F5A623] font-bold">{reducedMotion ? 'ON' : 'OFF'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={resetAll}
            className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 text-xs text-[#F5A623] hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t({ en: 'Reset Preferences', te: 'రీసెట్ చేయండి',
  hi: 'सेटिंग रीसेट करें' })}</span>
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Accessibility options"
        className="p-2.5 sm:p-3 rounded-md bg-[#2E0B14]/90 hover:bg-[#2E0B14] text-[#F5A623] border border-[#F5A623]/50 shadow-lg transition-transform hover:scale-105 cursor-pointer"
      >
        <Accessibility className="w-5 h-5" />
      </button>
    </div>
  );
};
