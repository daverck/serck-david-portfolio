import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import worker from './index';

function createMockEnv(overrides: Record<string, unknown> = {}) {
  const d1Run = vi.fn().mockResolvedValue({ success: true });
  const d1Bind = vi.fn().mockReturnValue({ run: d1Run });
  const d1Prepare = vi.fn().mockReturnValue({ bind: d1Bind });

  return {
    env: {
      GEMINI_API_KEY: 'test-key',
      GEMINI_MODEL: 'gemini-3-flash-preview',
      RATE_LIMITER: {
        limit: vi.fn().mockResolvedValue({ success: true }),
      },
      CHAT_LOGS_DB: {
        prepare: d1Prepare,
      },
      DISCORD_WEBHOOK_URL: 'https://discord.com/api/webhooks/123/abc\r\n',
      ...overrides,
    },
    d1Prepare,
    d1Bind,
    d1Run,
  };
}

function createMockCtx() {
  const promises: Promise<unknown>[] = [];
  return {
    ctx: {
      waitUntil: (p: Promise<unknown>) => {
        promises.push(p);
      },
    },
    flush: async () => {
      await Promise.all(promises);
    },
  };
}

function makeChatRequest(
  body: unknown,
  {
    origin = 'https://daverck.github.io',
    method = 'POST',
    path = '/api/chat',
    contentType = 'application/json',
    ip = '203.0.113.10',
    country = 'BE',
  } = {}
): Request {
  const headers: Record<string, string> = {};
  if (origin) headers['Origin'] = origin;
  if (contentType) headers['Content-Type'] = contentType;
  if (ip) headers['CF-Connecting-IP'] = ip;

  const init: RequestInit = { method, headers };
  if (method !== 'GET' && method !== 'OPTIONS' && body !== undefined) {
    init.body = typeof body === 'string' ? body : JSON.stringify(body);
  }

  const req = new Request(`https://serck-david-chatbot.serckdavid.workers.dev${path}`, init);
  Object.defineProperty(req, 'cf', { value: { country } });
  return req;
}

describe('chatbot worker', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  describe('CORS and request validation', () => {
    it('rejects disallowed origins with 403', async () => {
      const { env } = createMockEnv();
      const { ctx } = createMockCtx();
      const req = makeChatRequest({ message: 'Hi' }, { origin: 'https://evil.example.com' });

      const res = await worker.fetch(req, env, ctx);
      expect(res.status).toBe(403);
    });

    it('handles OPTIONS preflight for allowed origins', async () => {
      const { env } = createMockEnv();
      const { ctx } = createMockCtx();
      const req = makeChatRequest(undefined, {
        method: 'OPTIONS',
        origin: 'https://portfolio.serckdavid.workers.dev',
      });

      const res = await worker.fetch(req, env, ctx);
      expect(res.status).toBe(204);
      expect(res.headers.get('Access-Control-Allow-Origin')).toBe(
        'https://portfolio.serckdavid.workers.dev'
      );
    });

    it('rejects unknown paths with 404 and non-POST methods with 405', async () => {
      const { env } = createMockEnv();
      const { ctx } = createMockCtx();

      const res404 = await worker.fetch(makeChatRequest({ message: 'Hi' }, { path: '/other' }), env, ctx);
      expect(res404.status).toBe(404);

      const res405 = await worker.fetch(makeChatRequest(undefined, { method: 'GET' }), env, ctx);
      expect(res405.status).toBe(405);
    });

    it('rejects non-JSON Content-Type with 415', async () => {
      const { env } = createMockEnv();
      const { ctx } = createMockCtx();
      const req = makeChatRequest('hello', { contentType: 'text/plain' });

      const res = await worker.fetch(req, env, ctx);
      expect(res.status).toBe(415);
    });

    it('returns 429 when rate limit is exceeded', async () => {
      const { env } = createMockEnv({
        RATE_LIMITER: { limit: vi.fn().mockResolvedValue({ success: false }) },
      });
      const { ctx } = createMockCtx();

      const res = await worker.fetch(makeChatRequest({ message: 'Hello' }), env, ctx);
      expect(res.status).toBe(429);
    });

    it('rejects invalid payloads with 400', async () => {
      const { env } = createMockEnv();
      const { ctx } = createMockCtx();

      const emptyMsg = await worker.fetch(makeChatRequest({ message: '   ' }), env, ctx);
      expect(emptyMsg.status).toBe(400);

      const extraField = await worker.fetch(
        makeChatRequest({ message: 'Hello', unexpected: true }),
        env,
        ctx
      );
      expect(extraField.status).toBe(400);

      const tooMuchHistory = await worker.fetch(
        makeChatRequest({
          message: 'Hello',
          history: Array.from({ length: 9 }, () => ({ role: 'user', content: 'hi' })),
        }),
        env,
        ctx
      );
      expect(tooMuchHistory.status).toBe(400);
    });
  });

  describe('Gemini generation, fallback, D1 logging, and Discord alerts', () => {
    it('returns 200, logs to D1, and sends trimmed Discord webhook with User-Agent', async () => {
      const { env, d1Prepare, d1Bind, d1Run } = createMockEnv();
      const { ctx, flush } = createMockCtx();

      const fetchMock = vi.fn().mockImplementation(async (url: string) => {
        if (url.includes('generativelanguage.googleapis.com')) {
          return new Response(
            JSON.stringify({
              candidates: [
                {
                  content: { parts: [{ text: 'David is a Full-Stack Developer based in Wavre.' }] },
                  finishReason: 'STOP',
                },
              ],
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
          );
        }
        return new Response(null, { status: 204 });
      });
      globalThis.fetch = fetchMock;

      const res = await worker.fetch(
        makeChatRequest({ message: 'Who is David?', history: [] }),
        env,
        ctx
      );
      await flush();

      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({
        reply: 'David is a Full-Stack Developer based in Wavre.',
      });

      // Verify D1 insert was executed
      expect(d1Prepare).toHaveBeenCalledTimes(1);
      expect(d1Bind).toHaveBeenCalledWith(
        'https://daverck.github.io',
        'Who is David?',
        'David is a Full-Stack Developer based in Wavre.',
        'gemini-3-flash-preview',
        200,
        0,
        expect.any(Number),
        'BE'
      );
      expect(d1Run).toHaveBeenCalledTimes(1);

      // Verify Discord webhook URL was trimmed and User-Agent header was set
      const discordCall = fetchMock.mock.calls.find(([url]) =>
        String(url).startsWith('https://discord.com/api/webhooks/')
      );
      expect(discordCall).toBeDefined();
      expect(discordCall![0]).toBe('https://discord.com/api/webhooks/123/abc');
      const discordHeaders = (discordCall![1] as RequestInit).headers as Record<string, string>;
      expect(discordHeaders['User-Agent']).toContain('DiscordBot');
    });

    it('skips Discord alert for localhost origins while still logging to D1', async () => {
      const { env, d1Run } = createMockEnv();
      const { ctx, flush } = createMockCtx();

      const fetchMock = vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            candidates: [
              {
                content: { parts: [{ text: 'Local dev answer.' }] },
                finishReason: 'STOP',
              },
            ],
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        )
      );
      globalThis.fetch = fetchMock;

      const res = await worker.fetch(
        makeChatRequest({ message: 'Local test' }, { origin: 'http://localhost:3000' }),
        env,
        ctx
      );
      await flush();

      expect(res.status).toBe(200);
      expect(d1Run).toHaveBeenCalledTimes(1);
      const discordCall = fetchMock.mock.calls.find(([url]) =>
        String(url).startsWith('https://discord.com/api/webhooks/')
      );
      expect(discordCall).toBeUndefined();
    });

    it('falls back to gemini-3.5-flash-lite without thinkingConfig when primary returns 503', async () => {
      const { env } = createMockEnv({ DISCORD_WEBHOOK_URL: undefined });
      const { ctx, flush } = createMockCtx();

      const calledUrls: string[] = [];
      const calledBodies: Record<string, unknown>[] = [];

      globalThis.fetch = vi.fn().mockImplementation(async (url: string, init?: RequestInit) => {
        calledUrls.push(url);
        calledBodies.push(JSON.parse(String(init?.body ?? '{}')));

        if (url.includes('gemini-3-flash-preview')) {
          return new Response('Overloaded', { status: 503 });
        }
        return new Response(
          JSON.stringify({
            candidates: [
              {
                content: { parts: [{ text: 'Answered by fallback model.' }] },
                finishReason: 'STOP',
              },
            ],
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      });

      const res = await worker.fetch(makeChatRequest({ message: 'Fallback test' }), env, ctx);
      await flush();

      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ reply: 'Answered by fallback model.' });
      expect(calledUrls[0]).toContain('gemini-3-flash-preview');
      expect(calledUrls[1]).toContain('gemini-3.5-flash-lite');
      expect(
        (calledBodies[0].generationConfig as Record<string, unknown>).thinkingConfig
      ).toEqual({ thinkingBudget: 0 });
      expect(
        (calledBodies[1].generationConfig as Record<string, unknown>).thinkingConfig
      ).toBeUndefined();
    });
  });
});
