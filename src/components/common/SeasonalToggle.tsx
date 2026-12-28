import React from 'react';
import {
  CloudRain,
  Egg,
  Fish,
  Flower2,
  Ghost,
  Heart,
  Leaf,
  Music,
  Orbit,
  Pi,
  Snowflake,
  Sparkles,
  Star,
  Sun,
  TreePine,
  Waves,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSeasonal } from '../../context/SeasonalContext';
import type { ActiveSeasonalEffect } from '../../utils/seasonal';
import type { TranslationKey } from '../../locales/fr';

const SEASONAL_ICON: Record<
  ActiveSeasonalEffect,
  { Icon: React.ComponentType<{ className?: string }>; activeClass: string; labelKey: TranslationKey }
> = {
  snow: {
    Icon: Snowflake,
    activeClass: 'text-sky-600 dark:text-sky-300',
    labelKey: 'seasonal.snow',
  },
  fireworks: {
    Icon: Sparkles,
    activeClass: 'text-amber-600 dark:text-amber-300',
    labelKey: 'seasonal.fireworks',
  },
  aurora: {
    Icon: Waves,
    activeClass: 'text-teal-600 dark:text-teal-300',
    labelKey: 'seasonal.aurora',
  },
  christmas: {
    Icon: TreePine,
    activeClass: 'text-emerald-600 dark:text-emerald-400',
    labelKey: 'seasonal.christmas',
  },
  valentine: {
    Icon: Heart,
    activeClass: 'text-rose-600 dark:text-rose-400',
    labelKey: 'seasonal.valentine',
  },
  piday: {
    Icon: Pi,
    activeClass: 'text-teal-600 dark:text-teal-300',
    labelKey: 'seasonal.piday',
  },
  aprilfools: {
    Icon: Fish,
    activeClass: 'text-cyan-600 dark:text-cyan-300',
    labelKey: 'seasonal.aprilfools',
  },
  easter: {
    Icon: Egg,
    activeClass: 'text-violet-600 dark:text-violet-300',
    labelKey: 'seasonal.easter',
  },
  rain: {
    Icon: CloudRain,
    activeClass: 'text-sky-600 dark:text-sky-300',
    labelKey: 'seasonal.rain',
  },
  starfield: {
    Icon: Orbit,
    activeClass: 'text-sky-600 dark:text-sky-300',
    labelKey: 'seasonal.starfield',
  },
  petals: {
    Icon: Flower2,
    activeClass: 'text-pink-600 dark:text-pink-300',
    labelKey: 'seasonal.petals',
  },
  music: {
    Icon: Music,
    activeClass: 'text-indigo-600 dark:text-indigo-300',
    labelKey: 'seasonal.music',
  },
  perseids: {
    Icon: Star,
    activeClass: 'text-amber-600 dark:text-amber-300',
    labelKey: 'seasonal.perseids',
  },
  fireflies: {
    Icon: Sun,
    activeClass: 'text-amber-600 dark:text-amber-300',
    labelKey: 'seasonal.fireflies',
  },
  leaves: {
    Icon: Leaf,
    activeClass: 'text-orange-600 dark:text-orange-300',
    labelKey: 'seasonal.leaves',
  },
  halloween: {
    Icon: Ghost,
    activeClass: 'text-purple-600 dark:text-purple-300',
    labelKey: 'seasonal.halloween',
  },
};

export const SeasonalToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { t } = useLanguage();
  const { effect, enabled, toggleEnabled } = useSeasonal();

  if (effect === 'none') return null;

  const { Icon, activeClass, labelKey } = SEASONAL_ICON[effect];
  const seasonLabel = t(labelKey);
  const actionLabel = enabled
    ? `${t('seasonal.disable')} (${seasonLabel})`
    : `${t('seasonal.enable')} (${seasonLabel})`;

  return (
    <button
      type="button"
      onClick={toggleEnabled}
      aria-pressed={enabled}
      aria-label={actionLabel}
      title={actionLabel}
      className={`min-w-[44px] min-h-[44px] flex items-center justify-center p-2 rounded-xl transition-all duration-200 border bg-white/80 dark:bg-slate-900/80 backdrop-blur-md hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-brand-500/50 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40 ${
        enabled
          ? 'border-brand-500/40 dark:border-brand-400/40'
          : 'border-slate-200 dark:border-slate-800 opacity-60 hover:opacity-100'
      } ${className}`}
    >
      <Icon
        className={`w-5 h-5 transition-transform duration-300 ${
          enabled ? `${activeClass} scale-100` : 'text-slate-500 dark:text-slate-400 scale-95'
        }`}
      />
    </button>
  );
};
