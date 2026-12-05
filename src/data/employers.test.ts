import { describe, it, expect } from 'vitest';
import { getEmployersList } from './employers';

describe('getEmployersList', () => {
  it.each(['fr', 'en'] as const)('returns all employers with parsed projects in %s', (lang) => {
    const employers = getEmployersList(lang);
    expect(employers.map((e) => e.slug)).toEqual(['konekto', 'dstny', 'mba']);

    for (const employer of employers) {
      expect(employer.name.length).toBeGreaterThan(0);
      expect(employer.projects.length).toBeGreaterThan(0);
      for (const project of employer.projects) {
        expect(project.title.length).toBeGreaterThan(0);
      }
    }
  });
});
