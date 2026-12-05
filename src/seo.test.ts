import { describe, it, expect } from 'vitest';
import { createSeoMetadata, SEO_SITE_URL } from './seo';
import { getEmployersList } from './data/employers';

describe('createSeoMetadata', () => {
  it('generates localized home metadata with matching canonical and alternates', () => {
    const frMeta = createSeoMetadata('fr', '/fr/');
    expect(frMeta.lang).toBe('fr');
    expect(frMeta.canonical).toBe(`${SEO_SITE_URL}/fr/`);
    expect(frMeta.alternates.fr).toBe(`${SEO_SITE_URL}/fr/`);
    expect(frMeta.alternates.en).toBe(`${SEO_SITE_URL}/en/`);
    expect(frMeta.description.length).toBeLessThanOrEqual(160);

    const enMeta = createSeoMetadata('en', '/en');
    expect(enMeta.lang).toBe('en');
    expect(enMeta.canonical).toBe(`${SEO_SITE_URL}/en/`);
    expect(enMeta.title).toContain('Full-Stack Developer');
  });

  it('generates employer detail metadata with valid length and URLs', () => {
    const konekto = getEmployersList('en').find((e) => e.slug === 'konekto');
    expect(konekto).toBeDefined();

    const meta = createSeoMetadata('en', '/en/experience/konekto', konekto);
    expect(meta.canonical).toBe(`${SEO_SITE_URL}/en/experience/konekto/`);
    expect(meta.alternates.fr).toBe(`${SEO_SITE_URL}/fr/experience/konekto/`);
    expect(meta.title).toContain('Konekto');
    expect(meta.description.length).toBeLessThanOrEqual(160);
  });
});
