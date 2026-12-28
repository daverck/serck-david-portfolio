import { describe, expect, it } from 'vitest';
import { getSeasonalEffect, parseSeasonalOverride } from './seasonal';

describe('getSeasonalEffect', () => {
  it('returns fireworks for New Year and Belgian National Day', () => {
    expect(getSeasonalEffect(new Date(2026, 11, 31))).toBe('fireworks');
    expect(getSeasonalEffect(new Date(2027, 0, 1))).toBe('fireworks');
    expect(getSeasonalEffect(new Date(2027, 0, 2))).toBe('fireworks');
    expect(getSeasonalEffect(new Date(2026, 6, 21))).toBe('fireworks');
  });

  it('returns valentine around Feb 14', () => {
    expect(getSeasonalEffect(new Date(2026, 1, 13))).toBe('valentine');
    expect(getSeasonalEffect(new Date(2026, 1, 14))).toBe('valentine');
    expect(getSeasonalEffect(new Date(2026, 1, 15))).toBe('valentine');
  });

  it('returns halloween during the last week of October', () => {
    expect(getSeasonalEffect(new Date(2026, 9, 25))).toBe('halloween');
    expect(getSeasonalEffect(new Date(2026, 9, 31))).toBe('halloween');
  });

  it('falls back to seasonal ambient effects outside special holidays', () => {
    expect(getSeasonalEffect(new Date(2026, 11, 28))).toBe('snow');
    expect(getSeasonalEffect(new Date(2026, 0, 15))).toBe('snow');
    expect(getSeasonalEffect(new Date(2026, 1, 20))).toBe('snow');
    expect(getSeasonalEffect(new Date(2026, 3, 10))).toBe('petals');
    expect(getSeasonalEffect(new Date(2026, 6, 15))).toBe('fireflies');
    expect(getSeasonalEffect(new Date(2026, 9, 10))).toBe('leaves');
  });
});

describe('parseSeasonalOverride', () => {
  it('parses valid season query overrides case-insensitively', () => {
    expect(parseSeasonalOverride('?season=fireworks')).toBe('fireworks');
    expect(parseSeasonalOverride('?foo=1&season=SNOW')).toBe('snow');
    expect(parseSeasonalOverride('?season=none')).toBe('none');
  });

  it('returns null for missing or invalid overrides', () => {
    expect(parseSeasonalOverride('')).toBeNull();
    expect(parseSeasonalOverride('?season=unknown')).toBeNull();
  });
});
