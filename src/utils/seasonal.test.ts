import { describe, expect, it } from 'vitest';
import { getEasterSunday, getSeasonalEffect, parseSeasonalOverride } from './seasonal';

describe('getEasterSunday', () => {
  it('computes known Gregorian Easter Sunday dates accurately', () => {
    const e2026 = getEasterSunday(2026);
    expect([e2026.getFullYear(), e2026.getMonth() + 1, e2026.getDate()]).toEqual([2026, 4, 5]);

    const e2027 = getEasterSunday(2027);
    expect([e2027.getFullYear(), e2027.getMonth() + 1, e2027.getDate()]).toEqual([2027, 3, 28]);

    const e2028 = getEasterSunday(2028);
    expect([e2028.getFullYear(), e2028.getMonth() + 1, e2028.getDate()]).toEqual([2028, 4, 16]);
  });
});

describe('getSeasonalEffect', () => {
  it('returns fireworks for New Year and Belgian National Day', () => {
    expect(getSeasonalEffect(new Date(2026, 11, 31))).toBe('fireworks');
    expect(getSeasonalEffect(new Date(2027, 0, 1))).toBe('fireworks');
    expect(getSeasonalEffect(new Date(2027, 0, 2))).toBe('fireworks');
    expect(getSeasonalEffect(new Date(2026, 6, 21))).toBe('fireworks');
  });

  it('returns aurora on Winter Solstice and christmas during Christmas week', () => {
    expect(getSeasonalEffect(new Date(2026, 11, 21))).toBe('aurora');
    expect(getSeasonalEffect(new Date(2026, 11, 20))).toBe('christmas');
    expect(getSeasonalEffect(new Date(2026, 11, 25))).toBe('christmas');
  });

  it('returns valentine, aprilfools, easter, rain, music, perseids, and halloween on their dates', () => {
    expect(getSeasonalEffect(new Date(2026, 1, 14))).toBe('valentine');
    expect(getSeasonalEffect(new Date(2026, 2, 14))).toBe('piday');
    expect(getSeasonalEffect(new Date(2026, 3, 1))).toBe('aprilfools');
    // Easter 2026 is April 5 (Sat Apr 4 - Mon Apr 6)
    expect(getSeasonalEffect(new Date(2026, 3, 4))).toBe('easter');
    expect(getSeasonalEffect(new Date(2026, 3, 5))).toBe('easter');
    expect(getSeasonalEffect(new Date(2026, 3, 6))).toBe('easter');
    // Spring showers outside Easter weekend
    expect(getSeasonalEffect(new Date(2026, 3, 8))).toBe('rain');
    expect(getSeasonalEffect(new Date(2026, 4, 4))).toBe('starfield');
    expect(getSeasonalEffect(new Date(2026, 5, 21))).toBe('music');
    expect(getSeasonalEffect(new Date(2026, 7, 12))).toBe('perseids');
    expect(getSeasonalEffect(new Date(2026, 9, 31))).toBe('halloween');
  });

  it('falls back to seasonal ambient effects outside special dates', () => {
    expect(getSeasonalEffect(new Date(2026, 11, 28))).toBe('snow');
    expect(getSeasonalEffect(new Date(2026, 0, 15))).toBe('snow');
    expect(getSeasonalEffect(new Date(2026, 3, 20))).toBe('petals');
    expect(getSeasonalEffect(new Date(2026, 6, 15))).toBe('fireflies');
    expect(getSeasonalEffect(new Date(2026, 9, 10))).toBe('leaves');
  });
});

describe('parseSeasonalOverride', () => {
  it('parses valid season query overrides case-insensitively', () => {
    expect(parseSeasonalOverride('?season=fireworks')).toBe('fireworks');
    expect(parseSeasonalOverride('?season=AURORA')).toBe('aurora');
    expect(parseSeasonalOverride('?season=perseids')).toBe('perseids');
    expect(parseSeasonalOverride('?season=aprilfools')).toBe('aprilfools');
    expect(parseSeasonalOverride('?season=piday')).toBe('piday');
    expect(parseSeasonalOverride('?season=starfield')).toBe('starfield');
    expect(parseSeasonalOverride('?season=none')).toBe('none');
  });

  it('returns null for missing or invalid overrides', () => {
    expect(parseSeasonalOverride('')).toBeNull();
    expect(parseSeasonalOverride('?season=unknown')).toBeNull();
  });
});
