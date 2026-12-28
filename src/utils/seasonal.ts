export type SeasonalEffect =
  | 'snow'
  | 'fireworks'
  | 'valentine'
  | 'petals'
  | 'fireflies'
  | 'leaves'
  | 'halloween'
  | 'none';

export type ActiveSeasonalEffect = Exclude<SeasonalEffect, 'none'>;

export const SEASONAL_EFFECTS: readonly SeasonalEffect[] = [
  'snow',
  'fireworks',
  'valentine',
  'petals',
  'fireflies',
  'leaves',
  'halloween',
  'none',
] as const;

/**
 * Resolves the active seasonal or holiday effect for a given local date.
 * Special holidays take precedence over the broader astronomical/meteorological season.
 */
export function getSeasonalEffect(date: Date = new Date()): ActiveSeasonalEffect {
  const month = date.getMonth() + 1; // 1..12
  const day = date.getDate(); // 1..31

  // New Year celebrations (Dec 31 - Jan 2) and Belgian National Day (Jul 21)
  if ((month === 12 && day === 31) || (month === 1 && day <= 2) || (month === 7 && day === 21)) {
    return 'fireworks';
  }

  // Valentine's Day (Feb 13 - Feb 15)
  if (month === 2 && day >= 13 && day <= 15) {
    return 'valentine';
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
