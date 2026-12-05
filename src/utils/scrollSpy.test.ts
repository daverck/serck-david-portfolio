import { describe, it, expect } from 'vitest';
import { resolveActiveSection, type SectionPosition } from './scrollSpy';

describe('resolveActiveSection', () => {
  const baseSections: SectionPosition[] = [
    { id: 'experience-overview', top: 800 },
    { id: 'skills', top: 2000 },
    { id: 'education', top: 3000 },
    { id: 'healthkicks-showcase', top: 4000 },
    { id: 'contact', top: 5600 },
  ];

  const shifted = (offset: number): SectionPosition[] =>
    baseSections.map((s) => ({ ...s, top: s.top - offset }));

  it('returns home when user is in the hero section', () => {
    expect(resolveActiveSection(shifted(0), 0, 900, 6200)).toBe('home');
    expect(resolveActiveSection(shifted(500), 500, 900, 6200)).toBe('home');
  });

  it('transitions cleanly through each section as it crosses the header offset', () => {
    expect(resolveActiveSection(shifted(750), 750, 900, 6200)).toBe('experience-overview');
    expect(resolveActiveSection(shifted(1950), 1950, 900, 6200)).toBe('skills');
    expect(resolveActiveSection(shifted(2950), 2950, 900, 6200)).toBe('education');
    expect(resolveActiveSection(shifted(3950), 3950, 900, 6200)).toBe('healthkicks-showcase');
  });

  it('keeps tall sections highlighted across multiple viewports', () => {
    // HealthKicks spans 4000..5600 (1600px tall)
    expect(resolveActiveSection(shifted(4800), 4800, 900, 6200)).toBe('healthkicks-showcase');
  });

  it('highlights contact when scrolled to the bottom of the page even if contact top is below offset', () => {
    // scrollY (5300) + viewportHeight (900) >= documentHeight (6200) - 48
    expect(resolveActiveSection(shifted(5300), 5300, 900, 6200)).toBe('contact');
  });
});
