import { describe, it, expect } from 'vitest';
import { parseChatMarkdown, parseInlineMarkdown } from './chatMarkdown';

describe('chatMarkdown', () => {
  it('parses bold, italic, and inline code tokens', () => {
    const tokens = parseInlineMarkdown('David uses **Angular**, *Python*, and `FastAPI`.');
    expect(tokens).toEqual([
      { type: 'text', text: 'David uses ' },
      { type: 'bold', text: 'Angular' },
      { type: 'text', text: ', ' },
      { type: 'italic', text: 'Python' },
      { type: 'text', text: ', and ' },
      { type: 'code', text: 'FastAPI' },
      { type: 'text', text: '.' },
    ]);
  });

  it('parses bare URLs (stripping trailing punctuation) and email addresses', () => {
    const tokens = parseInlineMarkdown(
      'See https://github.com/daverck. Or email serckdavid@gmail.com!'
    );
    expect(tokens).toEqual([
      { type: 'text', text: 'See ' },
      {
        type: 'link',
        label: 'https://github.com/daverck',
        href: 'https://github.com/daverck',
        external: true,
      },
      { type: 'text', text: '. Or email ' },
      {
        type: 'link',
        label: 'serckdavid@gmail.com',
        href: 'mailto:serckdavid@gmail.com',
        external: false,
      },
      { type: 'text', text: '!' },
    ]);
  });

  it('parses safe Markdown links and rejects unsafe javascript: URLs', () => {
    const safe = parseInlineMarkdown('[LinkedIn](https://www.linkedin.com/in/serck-david)');
    expect(safe).toEqual([
      {
        type: 'link',
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/serck-david',
        external: true,
      },
    ]);

    const unsafe = parseInlineMarkdown('[click](javascript:alert(1))');
    expect(unsafe).toEqual([{ type: 'text', text: '[click](javascript:alert(1))' }]);
  });

  it('groups bullet lines into list blocks and preserves paragraphs', () => {
    const blocks = parseChatMarkdown(
      'Key skills:\n- **Angular** 21\n* Spring Boot\n\nContact serckdavid@gmail.com'
    );
    expect(blocks).toHaveLength(3);
    expect(blocks[0].type).toBe('paragraph');
    expect(blocks[1].type).toBe('list');
    if (blocks[1].type === 'list') {
      expect(blocks[1].items).toHaveLength(2);
    }
    expect(blocks[2].type).toBe('paragraph');
  });
});
