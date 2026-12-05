export type InlineToken =
  | { type: 'text'; text: string }
  | { type: 'bold'; text: string }
  | { type: 'italic'; text: string }
  | { type: 'code'; text: string }
  | { type: 'link'; label: string; href: string; external: boolean };

export type MarkdownBlock =
  | { type: 'paragraph'; lines: InlineToken[][] }
  | { type: 'list'; items: InlineToken[][] };

function isSafeHref(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:';
  } catch {
    return false;
  }
}

const INLINE_PATTERN =
  /\[([^\]]+)\]\(([^)\s]+)\)|`([^`\n]+)`|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*|(https?:\/\/[^\s<]+)|([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;

export function parseInlineMarkdown(line: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  const pushText = (text: string) => {
    if (!text) return;
    const prev = tokens[tokens.length - 1];
    if (prev && prev.type === 'text') {
      prev.text += text;
    } else {
      tokens.push({ type: 'text', text });
    }
  };

  let lastIndex = 0;

  for (const match of line.matchAll(INLINE_PATTERN)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      pushText(line.slice(lastIndex, index));
    }

    const [full, mdLabel, mdUrl, codeText, boldText, italicText, bareUrl, email] = match;

    if (mdLabel && mdUrl) {
      if (isSafeHref(mdUrl)) {
        tokens.push({
          type: 'link',
          label: mdLabel,
          href: mdUrl,
          external: !mdUrl.startsWith('mailto:'),
        });
      } else {
        pushText(full);
      }
    } else if (codeText) {
      tokens.push({ type: 'code', text: codeText });
    } else if (boldText) {
      tokens.push({ type: 'bold', text: boldText });
    } else if (italicText) {
      tokens.push({ type: 'italic', text: italicText });
    } else if (bareUrl) {
      // Strip trailing sentence punctuation from bare URLs.
      const trimmedUrl = bareUrl.replace(/[.,;:!?)]+$/, '');
      const trailing = bareUrl.slice(trimmedUrl.length);
      if (isSafeHref(trimmedUrl)) {
        tokens.push({
          type: 'link',
          label: trimmedUrl,
          href: trimmedUrl,
          external: true,
        });
      } else {
        pushText(trimmedUrl);
      }
      if (trailing) {
        pushText(trailing);
      }
    } else if (email) {
      tokens.push({
        type: 'link',
        label: email,
        href: `mailto:${email}`,
        external: false,
      });
    } else {
      pushText(full);
    }

    lastIndex = index + full.length;
  }

  if (lastIndex < line.length) {
    pushText(line.slice(lastIndex));
  }

  return tokens;
}

const BULLET_PREFIX = /^\s*(?:[-*•])\s+(.*)$/;

export function parseChatMarkdown(content: string): MarkdownBlock[] {
  const blocks: MarkdownBlock[] = [];
  const rawLines = content.replace(/\r\n/g, '\n').split('\n');

  let currentParagraph: InlineToken[][] = [];
  let currentList: InlineToken[][] = [];

  const flushParagraph = () => {
    if (currentParagraph.length > 0) {
      blocks.push({ type: 'paragraph', lines: currentParagraph });
      currentParagraph = [];
    }
  };

  const flushList = () => {
    if (currentList.length > 0) {
      blocks.push({ type: 'list', items: currentList });
      currentList = [];
    }
  };

  for (const line of rawLines) {
    if (!line.trim()) {
      flushParagraph();
      flushList();
      continue;
    }

    const bulletMatch = line.match(BULLET_PREFIX);
    if (bulletMatch) {
      flushParagraph();
      currentList.push(parseInlineMarkdown(bulletMatch[1]));
    } else {
      flushList();
      currentParagraph.push(parseInlineMarkdown(line));
    }
  }

  flushParagraph();
  flushList();

  return blocks;
}
