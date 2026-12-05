import React, { useEffect } from 'react';
import { Presentation, Download, ExternalLink as ExternalLinkIcon, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface HealthKicksSlidesModalProps {
  slidesUrl: string;
  pdfUrl: string;
  onClose: () => void;
}

export const HealthKicksSlidesModal: React.FC<HealthKicksSlidesModalProps> = ({
  slidesUrl,
  pdfUrl,
  onClose,
}) => {
  const { t } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('hk.slidesModalTitle')}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-950/85 backdrop-blur-md animate-fade-in"
    >
      <div className="relative w-full max-w-6xl h-[92vh] max-h-[850px] rounded-3xl bg-slate-900 border border-slate-700/80 shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 bg-slate-900/95 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
              <Presentation className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="flex items-center gap-2 truncate">
              <span className="font-bold text-sm sm:text-base text-white truncate">
                {t('hk.slidesModalTitle')}
              </span>
              <span className="hidden sm:inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30 shrink-0">
                {t('hk.slidesBadge')}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={pdfUrl}
              download="HealthKicks_Presentation.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
              title={t('hk.slidesDownloadPdf')}
            >
              <Download className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
              <span>PDF</span>
            </a>
            <a
              href={slidesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
              title={t('hk.slidesOpenTab')}
            >
              <ExternalLinkIcon className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
              <span>{t('hk.slidesOpenTab')}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('hk.slidesClose')}
              title={t('hk.slidesClose')}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Modal Body / Iframe */}
        <div className="flex-1 w-full h-full bg-black relative">
          <iframe
            src={slidesUrl}
            title={t('hk.slidesModalTitle')}
            className="w-full h-full border-0"
            allow="fullscreen"
          />
        </div>
      </div>
    </div>
  );
};
