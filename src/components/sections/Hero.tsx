import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { ExternalLink } from '../common/ExternalLink';
import { RichHtml } from '../common/RichHtml';
import { ScrollReveal } from '../common/ScrollReveal';
import { GithubIcon, LinkedinIcon } from '../common/Icons';
import { MapPin, Mail, Phone, ArrowDown, Sparkles, FileDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const { resume, t, cvUrl, cvFileName } = useLanguage();
  const { copyEmail, copyPhone } = useToast();
  const linkedin = resume.sections.profiles.items.find(p => p.network.toLowerCase().includes('linkedin'));
  const github = resume.sections.profiles.items.find(p => p.network.toLowerCase().includes('github'));

  const avatarUrl = `${import.meta.env.BASE_URL}avatar_long_hair.webp`;

  return (
    <section className="relative min-h-[calc(100svh-5rem)] flex flex-col justify-between py-6 sm:py-8 md:py-10 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 w-full flex-grow flex items-center">
        <div className="flex flex-col-reverse md:flex-row items-center gap-8 md:gap-14 w-full">
          
          {/* Left Text Column */}
          <ScrollReveal direction="left" duration={700} className="flex-1 text-center md:text-left relative">
            {/* Halo doux de contraste garantissant une parfaite lisibilité du texte en mode clair */}
            <div className="absolute -inset-4 sm:-inset-8 bg-white/75 dark:bg-slate-950/40 rounded-3xl blur-2xl -z-10 pointer-events-none" />

            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 mb-6 animate-fade-in shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{t('hero.available')}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
              <span className="bg-gradient-to-r from-brand-600 via-teal-500 to-primary-light bg-clip-text text-transparent">
                {resume.basics.name}
              </span>
            </h1>

            <p className="mt-3 text-xl sm:text-2xl font-medium text-slate-700 dark:text-slate-300">
              {resume.basics.headline}
            </p>

            {/* Core Technologies Highlight */}
            <div className="mt-3.5 flex items-center justify-center md:justify-start">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 shadow-sm">
                <div className="w-6 h-6 rounded-lg bg-teal-500/15 flex items-center justify-center text-brand-600 dark:text-brand-400 shrink-0">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 tracking-wide">
                  {t('hero.spec')}
                </span>
              </div>
            </div>

            <div className="mt-4 max-w-xl text-slate-600 dark:text-slate-300 leading-relaxed">
              <RichHtml html={resume.summary.content} />
            </div>

            {/* Quick Location & Contact meta */}
            <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0" aria-hidden="true" />
                <span>{resume.basics.location}</span>
                <span className="text-xs text-slate-600 dark:text-slate-400 font-normal">
                  ({t('contact.mobility')})
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${resume.basics.email}`}
                  onClick={copyEmail}
                  title={`${resume.basics.email} (cliquer pour ouvrir et copier)`}
                  className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
                >
                  {resume.basics.email}
                </a>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${resume.basics.phone}`}
                  onClick={copyPhone}
                  title={`${resume.basics.phone} (cliquer pour appeler et copier)`}
                  className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
                >
                  {resume.basics.phone}
                </a>
              </div>
            </div>

            {/* CTA Buttons & Social Links */}
            <div className="mt-8 flex flex-wrap items-center justify-center md:justify-start gap-3.5">
              <a
                href="#experience-overview"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-teal-600 text-white font-semibold text-sm shadow-md hover:from-brand-700 hover:to-teal-700 transition-all hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                <span>{t('hero.explore')}</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-semibold text-sm border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-brand-500/50 dark:hover:border-brand-500/50 hover:text-brand-600 dark:hover:text-brand-400 hover:-translate-y-0.5 hover:shadow-md transition-all shadow-sm active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                <span>{t('hero.contactMe')}</span>
              </a>

              <a
                href={cvUrl}
                download={cvFileName}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-semibold text-sm border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-brand-500/50 dark:hover:border-brand-500/50 hover:text-brand-600 dark:hover:text-brand-400 hover:-translate-y-0.5 hover:shadow-md transition-all shadow-sm active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                <FileDown className="w-4 h-4 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                <span>{t('hero.downloadCv')}</span>
              </a>

              {github && (
                <ExternalLink
                  href={github.website.url}
                  ariaLabel="Profil GitHub"
                  showIcon={false}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 hover:border-brand-500/50 hover:text-brand-600 dark:hover:text-brand-400 hover:-translate-y-0.5 hover:shadow-md transition-all shadow-sm active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  <GithubIcon className="w-5 h-5" />
                </ExternalLink>
              )}

              {linkedin && (
                <ExternalLink
                  href={linkedin.website.url}
                  ariaLabel="Profil LinkedIn"
                  showIcon={false}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 hover:border-brand-500/50 hover:text-brand-600 dark:hover:text-brand-400 hover:-translate-y-0.5 hover:shadow-md transition-all shadow-sm active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </ExternalLink>
              )}
            </div>
          </ScrollReveal>

          {/* Right Column: Avatar Photo (Pixel Art) */}
          <ScrollReveal direction="right" duration={700} delay={150} className="relative shrink-0">
            <div
              className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-2xl p-[3px] bg-gradient-to-tr from-brand-600 via-teal-400 to-blue-500 shadow-xl transition-transform duration-300 hover:scale-[1.02]"
            >
              <div className="relative w-full h-full rounded-[13px] overflow-hidden bg-slate-200/40 dark:bg-slate-800/50 backdrop-blur-sm flex items-center justify-center">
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
            </div>
          </ScrollReveal>

        </div>
      </div>

      {/* Subtle animated scroll down indicator */}
      <div className="w-full flex justify-center pt-4 pb-2">
        <a
          href="#experience-overview"
          aria-label={t('hero.explore')}
          className="group inline-flex flex-col items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-lg p-1"
        >
          <div className="w-5 h-8 rounded-full border-2 border-slate-300 dark:border-slate-700 flex items-start justify-center p-1 group-hover:border-brand-500 transition-colors">
            <span className="w-1 h-2 bg-brand-500 rounded-full animate-bounce" />
          </div>
        </a>
      </div>
    </section>
  );
};
