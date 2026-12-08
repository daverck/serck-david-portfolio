import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { ExternalLink } from '../common/ExternalLink';
import { RichHtml } from '../common/RichHtml';
import { ScrollReveal } from '../common/ScrollReveal';
import { GithubIcon, LinkedinIcon } from '../common/Icons';
import { MapPin, ArrowDown, ArrowUpRight, FileDown, Radio, Briefcase } from 'lucide-react';

const CORE_STACK = ['Angular', 'Python', 'Java / Spring', 'TypeScript', 'Docker', 'AI & IoT'];

export const Hero: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const { resume, t, cvUrl, cvFileName } = useLanguage();
  const linkedin = resume.sections.profiles.items.find((p) =>
    p.network.toLowerCase().includes('linkedin')
  );
  const github = resume.sections.profiles.items.find((p) =>
    p.network.toLowerCase().includes('github')
  );

  const avatarUrl = `${import.meta.env.BASE_URL}avatar_long_hair.webp`;

  return (
    <section className="relative min-h-[calc(100svh-5rem)] flex flex-col justify-between py-6 sm:py-8 md:py-10 overflow-hidden">
      {/* Subtle radial dot-grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-45 dark:opacity-25 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,#000_55%,transparent_100%)]"
        style={{
          backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full flex-grow flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center w-full">
          {/* Left Main Column */}
          <ScrollReveal
            direction="left"
            duration={700}
            className="lg:col-span-7 text-center lg:text-left relative"
          >
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/25 mb-6 shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{t('hero.available')}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.08]">
              {resume.basics.name}
            </h1>

            <p className="mt-3 text-xl sm:text-2xl font-semibold text-brand-700 dark:text-brand-400">
              {resume.basics.headline}
            </p>

            <div className="mt-5 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              <RichHtml html={resume.summary.content} />
            </div>

            {/* 2 Primary CTAs + Social Icon Links */}
            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <a
                href="#experience-overview"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-700 text-white font-semibold text-sm shadow-md hover:bg-brand-800 transition-all hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                <span>{t('hero.explore')}</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={cvUrl}
                download={cvFileName}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-semibold text-sm border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-brand-500/50 hover:text-brand-700 dark:hover:text-brand-400 hover:-translate-y-0.5 hover:shadow-md transition-all shadow-xs active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                <FileDown className="w-4 h-4 text-brand-700 dark:text-brand-400" aria-hidden="true" />
                <span>{t('hero.downloadCv')}</span>
              </a>

              {(github || linkedin) && (
                <div className="hidden sm:block h-6 w-px bg-slate-200 dark:bg-slate-800 mx-1" aria-hidden="true" />
              )}

              {github && (
                <ExternalLink
                  href={github.website.url}
                  ariaLabel="Profil GitHub"
                  showIcon={false}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 hover:border-brand-500/50 hover:text-brand-700 dark:hover:text-brand-400 hover:-translate-y-0.5 hover:shadow-md transition-all shadow-xs active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  <GithubIcon className="w-5 h-5" />
                </ExternalLink>
              )}

              {linkedin && (
                <ExternalLink
                  href={linkedin.website.url}
                  ariaLabel="Profil LinkedIn"
                  showIcon={false}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 hover:border-brand-500/50 hover:text-brand-700 dark:hover:text-brand-400 hover:-translate-y-0.5 hover:shadow-md transition-all shadow-xs active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </ExternalLink>
              )}
            </div>
          </ScrollReveal>

          {/* Right Bento Stack */}
          <ScrollReveal
            direction="right"
            duration={700}
            delay={120}
            className="lg:col-span-5 space-y-4"
          >
            {/* Bento Card 1: Profile & Core Stack */}
            <div className="rounded-3xl bg-white/85 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/90 dark:border-slate-800/90 p-5 sm:p-6 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl p-[2px] bg-gradient-to-tr from-brand-600 via-teal-400 to-sky-500 shrink-0 shadow-md">
                  <div className="w-full h-full rounded-[14px] overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                    {!imgError ? (
                      <img
                        src={avatarUrl}
                        alt={t('hero.avatarAlt')}
                        width="96"
                        height="96"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover select-none"
                        style={{ imageRendering: 'pixelated' }}
                        loading="eager"
                        fetchPriority="high"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-700 to-slate-900 text-white font-extrabold text-2xl">
                        DS
                      </div>
                    )}
                  </div>
                </div>

                <div className="min-w-0">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <span className="truncate">{resume.basics.location}</span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white truncate">
                    {resume.basics.headline}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-brand-700 dark:text-brand-400 shrink-0" aria-hidden="true" />
                    <span className="truncate">{t('contact.mobility')}</span>
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap gap-2">
                {CORE_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 border border-slate-200/70 dark:border-slate-700/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Bento Cards 2 & 3: Compact Highlight Tiles */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="#experience-overview"
                className="group rounded-2xl bg-white/85 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/90 dark:border-slate-800/90 p-4 sm:p-5 shadow-sm hover:border-brand-500/50 hover:shadow-md hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <div className="flex items-center justify-between text-brand-700 dark:text-brand-400 mb-2">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                  <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
                </div>
                <p className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {t('hero.expValue')}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                  {t('hero.expLabel')}
                </p>
              </a>

              <a
                href="#healthkicks-showcase"
                className="group rounded-2xl bg-gradient-to-br from-teal-50/90 to-white/90 dark:from-teal-950/50 dark:to-slate-900/80 backdrop-blur-md border border-teal-200/80 dark:border-teal-800/70 p-4 sm:p-5 shadow-sm hover:border-teal-500/60 hover:shadow-md hover:-translate-y-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <div className="flex items-center justify-between text-teal-700 dark:text-teal-300 mb-2">
                  <Radio className="w-4 h-4 animate-pulse" aria-hidden="true" />
                  <ArrowUpRight className="w-4 h-4 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true" />
                </div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                  {t('hero.flagshipLabel')}
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white leading-snug">
                  {t('hero.flagshipTitle')}
                </p>
              </a>
            </div>
          </ScrollReveal>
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
