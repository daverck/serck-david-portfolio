import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { MapPin, ArrowDown, Sparkles, FileDown, Briefcase, Cpu, Mail, Camera } from 'lucide-react';

export const Hero: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const [realImgError, setRealImgError] = useState(false);
  const [showRealPhoto, setShowRealPhoto] = useState(false);
  const { resume, t, cvUrl, cvFileName } = useLanguage();

  const avatarUrl = `${import.meta.env.BASE_URL}avatar_long_hair.webp`;
  const realPhotoUrl = `${import.meta.env.BASE_URL}avatar_real.webp`;
  const togglePhotoLabel = showRealPhoto ? t('hero.showPixelArt') : t('hero.showRealPhoto');

  const badges = [
    { icon: Briefcase, label: t('hero.expBadge') },
    { icon: Sparkles, label: t('hero.spec') },
    { icon: Cpu, label: t('hero.aiIotBadge') },
    { icon: MapPin, label: resume.basics.location },
  ];

  return (
    <section className="relative min-h-[calc(100svh-5rem)] flex flex-col justify-between py-6 sm:py-8 md:py-10 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 w-full flex-grow flex items-center">
        <div className="flex flex-col-reverse md:flex-row items-center gap-10 md:gap-14 w-full">
          {/* Left Text Column — rendered immediately without opacity:0 wrapper to avoid delaying LCP */}
          <div className="flex-1 text-center md:text-left relative">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
              <span className="bg-gradient-to-r from-brand-700 via-teal-600 to-sky-600 dark:from-brand-400 dark:via-teal-300 dark:to-sky-400 bg-clip-text text-transparent">
                {resume.basics.name}
              </span>
            </h1>

            <p className="mt-3 text-xl sm:text-2xl font-semibold text-slate-800 dark:text-slate-200">
              {resume.basics.headline}
            </p>

            {/* Scannable Profile Badges */}
            <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-2.5 max-w-xl mx-auto md:mx-0">
              {badges.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/80 dark:bg-slate-900/75 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 shadow-xs"
                >
                  <span className="w-6 h-6 rounded-lg bg-teal-500/15 flex items-center justify-center text-brand-700 dark:text-brand-400 shrink-0">
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Primary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <a
                href="#experience-overview"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-700 text-white font-semibold text-sm shadow-md hover:bg-brand-800 transition-all hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                <span>{t('hero.explore')}</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/90 dark:bg-slate-900/85 backdrop-blur-sm text-slate-800 dark:text-slate-200 font-semibold text-sm border border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 hover:border-brand-500/50 hover:text-brand-700 dark:hover:text-brand-400 hover:-translate-y-0.5 hover:shadow-md transition-all shadow-xs active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                <Mail className="w-4 h-4 text-brand-700 dark:text-brand-400" aria-hidden="true" />
                <span>{t('hero.contactMe')}</span>
              </a>

              <a
                href={cvUrl}
                download={cvFileName}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/90 dark:bg-slate-900/85 backdrop-blur-sm text-slate-800 dark:text-slate-200 font-semibold text-sm border border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 hover:border-brand-500/50 hover:text-brand-700 dark:hover:text-brand-400 hover:-translate-y-0.5 hover:shadow-md transition-all shadow-xs active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                <FileDown className="w-4 h-4 text-brand-700 dark:text-brand-400" aria-hidden="true" />
                <span>{t('hero.downloadCv')}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Avatar (Pixel Art default, flips to real portrait on click) */}
          <div className="relative shrink-0 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => setShowRealPhoto((prev) => !prev)}
              aria-pressed={showRealPhoto}
              aria-label={togglePhotoLabel}
              className="group relative w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-2xl p-[3px] bg-gradient-to-tr from-brand-600 via-teal-400 to-blue-500 shadow-xl transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 cursor-pointer"
              style={{ perspective: '1000px' }}
            >
              <div
                className="relative w-full h-full rounded-[13px] transition-transform duration-500 motion-reduce:transition-none"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: showRealPhoto ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
              >
                {/* Front Face: Pixel Art Illustration (default, LCP candidate) */}
                <div
                  className="absolute inset-0 rounded-[13px] overflow-hidden bg-slate-200/40 dark:bg-slate-800/50 backdrop-blur-sm flex items-center justify-center"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  {!imgError ? (
                    <img
                      src={avatarUrl}
                      alt={t('hero.avatarAlt')}
                      width="256"
                      height="256"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover select-none"
                      style={{ imageRendering: 'pixelated' }}
                      loading="eager"
                      fetchPriority="high"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-brand-700 to-slate-900 text-white font-extrabold text-5xl">
                      DS
                    </div>
                  )}
                </div>

                {/* Back Face: Real Portrait Photo (initially hidden, deprioritized until flipped) */}
                <div
                  className="absolute inset-0 rounded-[13px] overflow-hidden bg-slate-200/40 dark:bg-slate-800/50 flex items-center justify-center"
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                >
                  {!realImgError ? (
                    <img
                      src={realPhotoUrl}
                      alt={t('hero.realPhotoAlt')}
                      width="256"
                      height="256"
                      onError={() => setRealImgError(true)}
                      className="w-full h-full object-cover select-none"
                      loading="lazy"
                      fetchPriority="low"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-brand-700 to-slate-900 text-white font-extrabold text-5xl">
                      DS
                    </div>
                  )}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setShowRealPhoto((prev) => !prev)}
              aria-pressed={showRealPhoto}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/85 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/90 dark:border-slate-800/90 text-slate-700 dark:text-slate-300 hover:border-brand-500/60 hover:text-brand-700 dark:hover:text-brand-400 shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 cursor-pointer"
            >
              {showRealPhoto ? (
                <Sparkles className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
              ) : (
                <Camera className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
              )}
              <span>{togglePhotoLabel}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Subtle animated scroll down indicator */}
      <div className="w-full flex justify-center pt-4 pb-2">
        <a
          href="#experience-overview"
          aria-label={t('hero.explore')}
          className="group inline-flex flex-col items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 hover:text-brand-700 dark:hover:text-brand-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-lg p-1"
        >
          <div className="w-5 h-8 rounded-full border-2 border-slate-300 dark:border-slate-700 flex items-start justify-center p-1 group-hover:border-brand-500 transition-colors">
            <span className="w-1 h-2 bg-brand-500 rounded-full animate-bounce" />
          </div>
        </a>
      </div>
    </section>
  );
};
