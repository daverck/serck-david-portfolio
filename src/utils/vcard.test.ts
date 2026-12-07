import { describe, it, expect } from 'vitest';
import { buildVCard } from './vcard';

describe('buildVCard', () => {
  it('generates a valid vCard 3.0 with CRLF endings and all contact fields', () => {
    const vcf = buildVCard({
      fullName: 'David Serck',
      title: 'Full-Stack Developer',
      email: 'serckdavid@gmail.com',
      phone: '+32485056262',
      location: 'Wavre, Belgium',
      portfolioUrl: 'https://daverck.github.io/serck-david-portfolio/en/',
      linkedinUrl: 'https://linkedin.com/in/serck-david',
      githubUrl: 'https://github.com/daverck',
    });

    expect(vcf.startsWith('BEGIN:VCARD\r\nVERSION:3.0\r\n')).toBe(true);
    expect(vcf.endsWith('END:VCARD\r\n')).toBe(true);
    expect(vcf).toContain('FN:David Serck\r\n');
    expect(vcf).toContain('N:Serck;David;;;\r\n');
    expect(vcf).toContain('TITLE:Full-Stack Developer\r\n');
    expect(vcf).toContain('TEL;TYPE=CELL,VOICE:+32485056262\r\n');
    expect(vcf).toContain('EMAIL;TYPE=INTERNET,PREF:serckdavid@gmail.com\r\n');
    expect(vcf).toContain('ADR;TYPE=HOME:;;Wavre\\, Belgium;;;;\r\n');
    expect(vcf).toContain('URL:https://daverck.github.io/serck-david-portfolio/en/\r\n');
    expect(vcf).toContain('X-SOCIALPROFILE;TYPE=linkedin:https://linkedin.com/in/serck-david\r\n');
    expect(vcf).toContain('item1.X-ABLabel:LinkedIn\r\n');
    expect(vcf).toContain('X-SOCIALPROFILE;TYPE=github:https://github.com/daverck\r\n');
    expect(vcf).toContain('item2.X-ABLabel:GitHub\r\n');
  });

  it('escapes semicolons, commas, backslashes, and newlines', () => {
    const vcf = buildVCard({
      fullName: 'David Serck',
      title: 'Angular, Python; Java\\Spring\nLead',
    });

    expect(vcf).toContain('TITLE:Angular\\, Python\\; Java\\\\Spring\\nLead\r\n');
  });
});
