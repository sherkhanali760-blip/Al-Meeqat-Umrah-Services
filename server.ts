import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_N8N_WEBHOOK_URL = 'https://khan-ali.app.n8n.cloud/webhook-test/Umrah-Form';
const N8N_WEBHOOK_URL = (process.env.N8N_WEBHOOK_URL || DEFAULT_N8N_WEBHOOK_URL).trim();
const PORT = Number(process.env.PORT) || 3000;
const REQUEST_TIMEOUT_MS = 45000;

interface InquiryPayload {
  reference: string;
  fullName: string;
  email: string;
  phone: string;
  message: string;
  submittedAt: string;
  source: string;
}

const REPLY_KEYS = [
  'reply',
  'autoReply',
  'auto_reply',
  'output',
  'response',
  'answer',
  'text',
  'content',
  'message',
];

function extractAgentReply(payload: unknown, depth = 0): string | null {
  if (depth > 4 || payload === null || payload === undefined) {
    return null;
  }

  if (typeof payload === 'string') {
    const trimmed = payload.trim();
    if (!trimmed) return null;
    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        return extractAgentReply(JSON.parse(trimmed), depth + 1);
      } catch {
        return trimmed;
      }
    }
    return trimmed;
  }

  if (Array.isArray(payload)) {
    for (const item of payload) {
      const found = extractAgentReply(item, depth + 1);
      if (found) return found;
    }
    return null;
  }

  if (typeof payload === 'object') {
    const record = payload as Record<string, unknown>;
    for (const key of REPLY_KEYS) {
      if (key in record) {
        const value = record[key];
        if (typeof value === 'string' && value.trim()) {
          return value.trim();
        }
        const nested = extractAgentReply(value, depth + 1);
        if (nested) return nested;
      }
    }

    for (const key of ['data', 'result', 'body', 'json']) {
      if (key in record) {
        const nested = extractAgentReply(record[key], depth + 1);
        if (nested) return nested;
      }
    }
  }

  return null;
}

function generateReference(): string {
  const year = new Date().getFullYear();
  const suffix = String(Math.floor(1000 + Math.random() * 9000));
  return `MQ-${year}-${suffix}`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/umrah-inquiry', async (req: Request, res: Response) => {
    const rawBody = (req.body ?? {}) as Record<string, unknown>;
    const fullName = typeof rawBody.fullName === 'string' ? rawBody.fullName.trim().slice(0, 120) : '';
    const email = typeof rawBody.email === 'string' ? rawBody.email.trim().slice(0, 160) : '';
    const phone = typeof rawBody.phone === 'string' ? rawBody.phone.trim().slice(0, 40) : '';
    const message = typeof rawBody.message === 'string' ? rawBody.message.trim().slice(0, 4000) : '';

    if (!message) {
      res.status(400).json({ error: 'Please enter your message before submitting your inquiry.' });
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    if (phone) {
      const digitsOnly = phone.replace(/\D/g, '');
      if (digitsOnly.length < 7 || !/^[+()\-\s\d]+$/.test(phone)) {
        res.status(400).json({ error: 'Please enter a valid phone number with at least 7 digits.' });
        return;
      }
    }

    const reference = generateReference();
    const submittedAt = new Date().toISOString();

    const payload: InquiryPayload = {
      reference,
      fullName,
      email,
      phone,
      message,
      submittedAt,
      source: 'Al-Meeqat Umrah Website',
    };

    try {
      const upstream = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/plain;q=0.9, */*;q=0.8',
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });

      const rawText = await upstream.text();

      if (!upstream.ok) {
        let friendlyError = `The Umrah agent webhook returned status ${upstream.status}.`;
        if (upstream.status === 404 && N8N_WEBHOOK_URL.includes('/webhook-test/')) {
          friendlyError =
            'The n8n test webhook is not currently listening. Click "Execute workflow" or "Listen for test event" in n8n and submit again.';
        } else if (rawText) {
          const parsedDetail = extractAgentReply(rawText);
          if (parsedDetail && parsedDetail.length < 220) {
            friendlyError = parsedDetail;
          }
        }
        res.status(upstream.status >= 500 ? 502 : upstream.status).json({
          error: friendlyError,
          reference,
        });
        return;
      }

      const extracted = extractAgentReply(rawText);
      const isAsyncAck =
        extracted !== null && extracted.toLowerCase().includes('workflow was started');

      res.status(200).json({
        ok: true,
        reference,
        submittedAt,
        reply: isAsyncAck ? null : extracted,
        asyncAccepted: isAsyncAck,
      });
    } catch (error) {
      const isTimeout = error instanceof Error && error.name === 'TimeoutError';
      res.status(isTimeout ? 504 : 502).json({
        error: isTimeout
          ? 'The Umrah agent took too long to respond. Please try again in a moment.'
          : 'Could not reach the Umrah agent webhook right now. Please check your n8n workflow and try again.',
        reference,
      });
    }
  });

  const distDir = path.resolve(__dirname, 'dist');
  const isProd = process.env.NODE_ENV === 'production' || !fs.existsSync(path.resolve(__dirname, 'vite.config.ts'));

  if (isProd && fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Al-Meeqat server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
