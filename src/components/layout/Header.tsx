import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { TransitionLink } from '../common/TransitionLink';
import { ThemeToggle } from '../common/ThemeToggle';
import { SeasonalToggle } from '../common/SeasonalToggle';
import { LanguageToggle } from '../common/LanguageToggle';
import { useLanguage } from '../../context/LanguageContext';
import { useActiveSection } from '../../hooks/useActiveSection';
import { Menu, X, Briefcase, ChevronDown } from 'lucide-react';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [experienceDropdownOpen, setExperienceDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { resume, employers, t, lang } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fermer le dropdown lors d'un clic en dehors ou appui sur Échap
  useEffect(() => {
    if (!experienceDropdownOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setExperienceDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExperienceDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [experienceDropdownOpen]);

  // Fermer les menus lors du changement de route
  useEffect(() => {
    setMobileMenuOpen(false);
    setExperienceDropdownOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === `/${lang}` || location.pathname === `/${lang}/`;
  const activeSection = useActiveSection(isHome);
  const isExperienceActive =
    location.pathname.startsWith(`/${lang}/experience`) ||
    (isHome && activeSection === 'experience-overview');

  const getSectionHref = (hash: string) => {
    return isHome ? hash : `${import.meta.env.BASE_URL}${lang}/${hash}`;
  };

  const getDesktopLinkClass = (active: boolean) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      active
        ? 'text-brand-700 dark:text-brand-400 bg-teal-50 dark:bg-teal-950/40'
        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
    }`;

  const getMobileLinkClass = (active: boolean) =>
    `block px-3 py-2 rounded-lg text-sm transition-colors ${
      active
        ? 'bg-teal-50 dark:bg-teal-950/50 text-brand-700 dark:text-brand-400 font-semibold'
        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
    }`;

  const handleHomeClick = () => {
    setMobileMenuOpen(false);
    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      style={{ viewTransitionName: 'site-header' }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 dark:bg-slate-950/85 backdrop-blur-md shadow-sm border-b border-slate-200/70 dark:border-slate-800/70 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand / Logo */}
        <TransitionLink
          to={`/${lang}/`}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-teal-400 flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:scale-105 transition-transform">
            DS
          </div>
          <div>
            <span className="block font-bold text-slate-900 dark:text-white tracking-tight leading-tight group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
              {resume.basics.name}
            </span>
            <span className="block text-xs text-slate-500 dark:text-slate-400 font-medium">
              {resume.basics.headline}
            </span>
          </div>
        </TransitionLink>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          <TransitionLink
            to={`/${lang}/`}
            onClick={handleHomeClick}
            aria-current={isHome && activeSection === 'home' ? 'location' : undefined}
            className={getDesktopLinkClass(isHome && activeSection === 'home')}
          >
            {t('nav.home')}
          </TransitionLink>

          {/* Experience Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setExperienceDropdownOpen(prev => !prev)}
              aria-haspopup="true"
              aria-expanded={experienceDropdownOpen}
              aria-current={isExperienceActive ? 'location' : undefined}
              className={`flex items-center gap-1 ${getDesktopLinkClass(isExperienceActive)}`}
            >
              <Briefcase className="w-4 h-4 mr-0.5" />
              <span>{t('nav.experience')}</span>
              <ChevronDown className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${experienceDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {experienceDropdownOpen && (
              <div className="absolute left-0 mt-1 w-56 rounded-2xl bg-white dark:bg-slate-900 shadow-xl border border-slate-200 dark:border-slate-800 py-2 z-50 animate-fade-in">
                <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  {t('nav.experienceDropdown')}
                </div>
                {employers.map(emp => (
                  <TransitionLink
                    key={emp.slug}
                    to={`/${lang}/experience/${emp.slug}/`}
                    onClick={() => setExperienceDropdownOpen(false)}
                    className={`block px-4 py-2 text-sm transition-colors ${
                      location.pathname === `/${lang}/experience/${emp.slug}/`
                        ? 'bg-teal-50 dark:bg-teal-950/40 text-brand-700 dark:text-brand-400 font-semibold'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{emp.name}</span>
                      <span className="text-xs text-slate-400">{emp.period.split('-')[0].trim()}</span>
                    </div>
                  </TransitionLink>
                ))}
              </div>
            )}
          </div>

          {/* Quick links to Home sections */}
          <a
            href={getSectionHref('#skills')}
            aria-current={isHome && activeSection === 'skills' ? 'location' : undefined}
            className={getDesktopLinkClass(isHome && activeSection === 'skills')}
          >
            {t('nav.skills')}
          </a>
          <a
            href={getSectionHref('#education')}
            aria-current={isHome && activeSection === 'education' ? 'location' : undefined}
            className={getDesktopLinkClass(isHome && activeSection === 'education')}
          >
            {t('nav.education')}
          </a>
          <a
            href={getSectionHref('#healthkicks-showcase')}
            aria-current={isHome && activeSection === 'healthkicks-showcase' ? 'location' : undefined}
            className={`${getDesktopLinkClass(isHome && activeSection === 'healthkicks-showcase')} flex items-center gap-1.5`}
          >
            <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
            <span>HealthKicks IoT</span>
          </a>
          <a
            href={getSectionHref('#contact')}
            aria-current={isHome && activeSection === 'contact' ? 'location' : undefined}
            className={getDesktopLinkClass(isHome && activeSection === 'contact')}
          >
            {t('nav.contact')}
          </a>

          <div className="h-5 w-px bg-slate-200 dark:bg-slate-800 mx-1" />

          {/* Language Selector */}
          <LanguageToggle />

          {/* Seasonal Effects Toggle */}
          <SeasonalToggle />

          {/* Theme Toggle Button */}
          <ThemeToggle />
        </nav>

        {/* Mobile menu trigger, LanguageToggle, SeasonalToggle & ThemeToggle */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle />
          <SeasonalToggle />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(prev => !prev)}
            aria-label={mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            className="p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-3 animate-fade-in shadow-xl">
          <TransitionLink
            to={`/${lang}/`}
            onClick={handleHomeClick}
            aria-current={isHome && activeSection === 'home' ? 'location' : undefined}
            className={`block px-3 py-2 rounded-lg text-base font-medium transition-colors ${
              isHome && activeSection === 'home'
                ? 'bg-teal-50 dark:bg-teal-950/50 text-brand-700 dark:text-brand-400 font-semibold'
                : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {t('nav.home')}
          </TransitionLink>

          <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800/60">
            <span className="block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t('nav.mobileTitle')}
            </span>
            <div className="mt-1 space-y-1 pl-2">
              {employers.map(emp => (
                <TransitionLink
                  key={emp.slug}
                  to={`/${lang}/experience/${emp.slug}/`}
                  className={`block px-3 py-2 rounded-lg text-sm ${
                    location.pathname === `/${lang}/experience/${emp.slug}/`
                      ? 'bg-teal-50 dark:bg-teal-950/50 text-brand-600 dark:text-brand-400 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {emp.name} ({emp.period})
                </TransitionLink>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800/60 space-y-1">
            <a
              href={getSectionHref('#skills')}
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isHome && activeSection === 'skills' ? 'location' : undefined}
              className={getMobileLinkClass(isHome && activeSection === 'skills')}
            >
              {t('nav.skills')}
            </a>
            <a
              href={getSectionHref('#education')}
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isHome && activeSection === 'education' ? 'location' : undefined}
              className={getMobileLinkClass(isHome && activeSection === 'education')}
            >
              {t('nav.education')}
            </a>
            <a
              href={getSectionHref('#healthkicks-showcase')}
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isHome && activeSection === 'healthkicks-showcase' ? 'location' : undefined}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                isHome && activeSection === 'healthkicks-showcase'
                  ? 'bg-teal-50 dark:bg-teal-950/50 text-brand-700 dark:text-brand-400'
                  : 'text-teal-700 dark:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
              <span>HealthKicks IoT</span>
            </a>
            <a
              href={getSectionHref('#contact')}
              onClick={() => setMobileMenuOpen(false)}
              aria-current={isHome && activeSection === 'contact' ? 'location' : undefined}
              className={getMobileLinkClass(isHome && activeSection === 'contact')}
            >
              {t('nav.contact')}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
