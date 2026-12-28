export type SeasonalEffect =
  | 'snow'
  | 'fireworks'
  | 'aurora'
  | 'christmas'
  | 'valentine'
  | 'piday'
  | 'aprilfools'
  | 'easter'
  | 'rain'
  | 'starfield'
  | 'petals'
  | 'music'
  | 'perseids'
  | 'fireflies'
  | 'leaves'
  | 'halloween'
  | 'none';

export type ActiveSeasonalEffect = Exclude<SeasonalEffect, 'none'>;

export const SEASONAL_EFFECTS: readonly SeasonalEffect[] = [
  'snow',
  'fireworks',
  'aurora',
  'christmas',
  'valentine',
  'piday',
  'aprilfools',
  'easter',
  'rain',
  'starfield',
  'petals',
  'music',
  'perseids',
  'fireflies',
  'leaves',
  'halloween',
  'none',
] as const;

/**
 * Computes the Gregorian Easter Sunday date for a given year (Meeus/Jones/Butcher algorithm).
 */
export function getEasterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31); // 3 = March, 4 = April
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function isEasterWeekend(date: Date): boolean {
  const easter = getEasterSunday(date.getFullYear());
  const current = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.round((current.getTime() - easter.getTime()) / 86_400_000);
  // Easter Saturday (-1), Easter Sunday (0), and Easter Monday (+1)
  return diffDays >= -1 && diffDays <= 1;
}

/**
 * Resolves the active seasonal, astronomical, or holiday effect for a given local date.
 * Specific holidays and astronomical events take precedence over the broader season.
 */
export function getSeasonalEffect(date: Date = new Date()): ActiveSeasonalEffect {
  const month = date.getMonth() + 1; // 1..12
  const day = date.getDate(); // 1..31

  // New Year celebrations (Dec 31 - Jan 2) and Belgian National Day (Jul 21)
  if ((month === 12 && day === 31) || (month === 1 && day <= 2) || (month === 7 && day === 21)) {
    return 'fireworks';
  }

  // Winter Solstice aurora (Dec 21)
  if (month === 12 && day === 21) {
    return 'aurora';
  }

  // Christmas week (Dec 20 - Dec 26, excluding Dec 21 solstice above)
  if (month === 12 && day >= 20 && day <= 26) {
    return 'christmas';
  }

  // Valentine's Day (Feb 13 - Feb 15)
  if (month === 2 && day >= 13 && day <= 15) {
    return 'valentine';
  }

  // Pi Day (Mar 14)
  if (month === 3 && day === 14) {
    return 'piday';
  }

  // April Fools' Day (Apr 1)
  if (month === 4 && day === 1) {
    return 'aprilfools';
  }

  // Easter weekend (Sat - Mon, dynamically computed per year)
  if (isEasterWeekend(date)) {
    return 'easter';
  }

  // Spring showers / giboulées (Apr 2 - Apr 10, outside Easter weekend)
  if (month === 4 && day >= 2 && day <= 10) {
    return 'rain';
  }

  // May the 4th starfield (May 4)
  if (month === 5 && day === 4) {
    return 'starfield';
  }

  // Fête de la Musique / Summer Solstice (Jun 21)
  if (month === 6 && day === 21) {
    return 'music';
  }

  // Perseid meteor shower peak (Aug 11 - Aug 13)
  if (month === 8 && day >= 11 && day <= 13) {
    return 'perseids';
  }

  // Halloween week (Oct 25 - Oct 31)
  if (month === 10 && day >= 25 && day <= 31) {
    return 'halloween';
  }

  // Winter (Dec - Feb)
  if (month === 12 || month === 1 || month === 2) {
    return 'snow';
  }

  // Spring (Mar - May)
  if (month >= 3 && month <= 5) {
    return 'petals';
  }

  // Summer (Jun - Aug)
  if (month >= 6 && month <= 8) {
    return 'fireflies';
  }

  // Autumn (Sep - Nov)
  return 'leaves';
}

/**
 * Parses an optional `?season=<effect>` query parameter for previewing or disabling effects.
 */
export function parseSeasonalOverride(search: string): SeasonalEffect | null {
  if (!search) return null;
  const params = new URLSearchParams(search);
  const raw = params.get('season')?.trim().toLowerCase();
  if (!raw) return null;
  return (SEASONAL_EFFECTS as readonly string[]).includes(raw) ? (raw as SeasonalEffect) : null;
}
