import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { ExternalLink } from '../common/ExternalLink';
import { GithubIcon, LinkedinIcon } from '../common/Icons';
import { Mail, Phone, MapPin, Send, UserPlus } from 'lucide-react';
import { SlantedSectionBackground } from '../common/SlantedSectionBackground';
import { ScrollReveal } from '../common/ScrollReveal';
import { SEO_SITE_URL } from '../../seo';
import { downloadVCard } from '../../utils/vcard';
import { handleSpotlightMove } from '../../utils/spotlight';

export const Contact: React.FC = () => {
  const { resume, t, lang } = useLanguage();
  const { copyEmail, copyPhone } = useToast();
  const linkedin = resume.sections.profiles.items.find(p => p.network.toLowerCase().includes('linkedin'));
  const github = resume.sections.profiles.items.find(p => p.network.toLowerCase().includes('github'));

  const handleSaveVCard = () => {
    downloadVCard({
      fullName: resume.basics.name,
      title: resume.basics.headline,
      email: resume.basics.email,
      phone: resume.basics.phone,
      location: resume.basics.location,
      portfolioUrl: `${SEO_SITE_URL}/${lang}/`,
      linkedinUrl: linkedin?.website.url,
      githubUrl: github?.website.url,
    });
  };

  return (
    <section id="contact" className="relative py-20 md:py-28 overflow-hidden">
      <SlantedSectionBackground direction="down" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        
        <ScrollReveal direction="down">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 bg-brand-500/10 dark:bg-brand-500/20 px-3 py-1 rounded-full">
            {t('contact.badge')}
          </span>

          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t('contact.title')}
          </h2>

          <p className="mt-4 text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
            {t('contact.subtitle')}
          </p>
        </ScrollReveal>

        {/* Cards Grid for contact methods */}
        <ScrollReveal direction="down" delay={120} className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-left">
          
          {/* Email (opens mail client + copies to clipboard with floating toast) */}
          <a
            href={`mailto:${resume.basics.email}`}
            onClick={copyEmail}
            onPointerMove={handleSpotlightMove}
            title={`${resume.basics.email} (cliquer pour ouvrir et copier)`}
            className="spotlight-card p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:border-brand-500/50 hover:shadow-md transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <Mail className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
              {t('contact.emailLabel')}
            </span>
            <span className="block font-semibold text-slate-900 dark:text-white text-sm mt-0.5 truncate">
              {resume.basics.email}
            </span>
          </a>

          {/* Téléphone (calls + copies to clipboard with floating toast) */}
          <a
            href={`tel:${resume.basics.phone}`}
            onClick={copyPhone}
            onPointerMove={handleSpotlightMove}
            title={`${resume.basics.phone} (cliquer pour appeler et copier)`}
            className="spotlight-card p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:border-brand-500/50 hover:shadow-md transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <Phone className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
              {t('contact.phoneLabel')}
            </span>
            <span className="block font-semibold text-slate-900 dark:text-white text-sm mt-0.5">
              {resume.basics.phone}
            </span>
          </a>

          {/* Localisation */}
          <div
            onPointerMove={handleSpotlightMove}
            className="spotlight-card p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm sm:col-span-2 md:col-span-1"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-3">
              <MapPin className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
              {t('contact.locationLabel')}
            </span>
            <span className="block font-semibold text-slate-900 dark:text-white text-sm mt-0.5">
              {resume.basics.location}
            </span>
            <span className="block text-xs text-slate-600 dark:text-slate-400 mt-1">
              {t('contact.mobility')}
            </span>
          </div>

        </ScrollReveal>

        {/* Quick Direct action button */}
        <ScrollReveal direction="fade" delay={200} className="mt-8 flex flex-wrap justify-center items-center gap-4">
          <a
            href={`mailto:${resume.basics.email}?subject=${encodeURIComponent(t('contact.mailSubject'))}`}
            onClick={copyEmail}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-sm shadow-md hover:bg-brand-600 dark:hover:bg-brand-400 transition-all hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>{t('contact.sendDirect')}</span>
          </a>

          <button
            type="button"
            onClick={handleSaveVCard}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-semibold text-sm border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 cursor-pointer"
          >
            <UserPlus className="w-4 h-4 text-brand-600 dark:text-brand-400" aria-hidden="true" />
            <span>{t('contact.saveVcard')}</span>
          </button>

          {linkedin && (
            <ExternalLink
              href={linkedin.website.url}
              showIcon={false}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-semibold text-sm border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm"
            >
              <LinkedinIcon className="w-4 h-4 text-blue-600" />
              <span>{t('contact.linkedin')}</span>
            </ExternalLink>
          )}

          {github && (
            <ExternalLink
              href={github.website.url}
              showIcon={false}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-semibold text-sm border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm"
            >
              <GithubIcon className="w-4 h-4" />
              <span>{t('contact.github')}</span>
            </ExternalLink>
          )}
        </ScrollReveal>

      </div>
    </section>
  );
};
