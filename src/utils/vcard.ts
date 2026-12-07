export interface VCardContact {
  fullName: string;
  firstName?: string;
  lastName?: string;
  title?: string;
  email?: string;
  phone?: string;
  location?: string;
  portfolioUrl?: string;
  linkedinUrl?: string;
  githubUrl?: string;
}

/**
 * Escape special characters per vCard 3.0 (RFC 2426).
 */
function escapeVCardValue(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) {
    return { firstName: parts[0] || '', lastName: '' };
  }
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(' '),
  };
}

/**
 * Build a vCard 3.0 string with CRLF line endings for broad compatibility
 * across iOS, Android, macOS Contacts, and Microsoft Outlook.
 */
export function buildVCard(contact: VCardContact): string {
  const fallbackNames = splitName(contact.fullName);
  const firstName = contact.firstName ?? fallbackNames.firstName;
  const lastName = contact.lastName ?? fallbackNames.lastName;

  const lines: string[] = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${escapeVCardValue(contact.fullName.trim())}`,
    `N:${escapeVCardValue(lastName)};${escapeVCardValue(firstName)};;;`,
  ];

  if (contact.title?.trim()) {
    lines.push(`TITLE:${escapeVCardValue(contact.title.trim())}`);
  }
  if (contact.phone?.trim()) {
    lines.push(`TEL;TYPE=CELL,VOICE:${contact.phone.trim()}`);
  }
  if (contact.email?.trim()) {
    lines.push(`EMAIL;TYPE=INTERNET,PREF:${contact.email.trim()}`);
  }
  if (contact.location?.trim()) {
    lines.push(`ADR;TYPE=HOME:;;${escapeVCardValue(contact.location.trim())};;;;`);
  }
  if (contact.portfolioUrl?.trim()) {
    lines.push(`URL:${contact.portfolioUrl.trim()}`);
  }

  let itemIndex = 1;
  if (contact.linkedinUrl?.trim()) {
    const url = contact.linkedinUrl.trim();
    lines.push(`X-SOCIALPROFILE;TYPE=linkedin:${url}`);
    lines.push(`item${itemIndex}.URL:${url}`);
    lines.push(`item${itemIndex}.X-ABLabel:LinkedIn`);
    itemIndex += 1;
  }
  if (contact.githubUrl?.trim()) {
    const url = contact.githubUrl.trim();
    lines.push(`X-SOCIALPROFILE;TYPE=github:${url}`);
    lines.push(`item${itemIndex}.URL:${url}`);
    lines.push(`item${itemIndex}.X-ABLabel:GitHub`);
  }

  lines.push('END:VCARD');
  return `${lines.join('\r\n')}\r\n`;
}

/**
 * Trigger a client-side download of the generated .vcf file.
 */
export function downloadVCard(contact: VCardContact, filename = 'David-Serck.vcf'): void {
  const vcard = buildVCard(contact);
  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
