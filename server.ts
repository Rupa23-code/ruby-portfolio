import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import type { Request, Response } from 'express';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const TARGET_EMAIL = 'rupx.21@gmail.com';

const DATA_DIR = path.resolve(__dirname, '.contact_data');
const SUBMISSIONS_FILE = path.resolve(DATA_DIR, 'contact_submissions.json');

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  receivedAt: string;
}

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const maxRequests = 12;
  const entry = rateBuckets.get(clientKey);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) {
    return false;
  }
  entry.count += 1;
  return true;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  if (email.length < 5 || email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function persistSubmission(record: ContactSubmission): void {
  if (!SUBMISSIONS_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  let existing: ContactSubmission[] = [];
  if (fs.existsSync(SUBMISSIONS_FILE)) {
    try {
      const raw = fs.readFileSync(SUBMISSIONS_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
  }

  existing.unshift(record);
  fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(existing.slice(0, 500), null, 2), 'utf8');
}

async function dispatchEmail(record: ContactSubmission): Promise<boolean> {
  const gmailUser = process.env.GMAIL_USER || process.env.SMTP_USER || TARGET_EMAIL;
  const gmailPass = process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS || '';
  if (!gmailPass.trim()) {
    return false;
  }

  const transporter = process.env.SMTP_HOST
    ? nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 465,
        secure: (Number(process.env.SMTP_PORT) || 465) === 465,
        auth: { user: gmailUser, pass: gmailPass },
      })
    : nodemailer.createTransport({
        service: 'gmail',
        auth: { user: gmailUser, pass: gmailPass },
      });

  await transporter.sendMail({
    from: `"Portfolio Contact — ${record.name.replace(/"/g, '')}" <${gmailUser}>`,
    to: TARGET_EMAIL,
    replyTo: record.email,
    subject: `[Portfolio Inquiry] ${record.subject}`,
    text: [
      `New inquiry received via Rupasri G. Portfolio`,
      `Transmission ID: ${record.id}`,
      `From: ${record.name} <${record.email}>`,
      `Subject: ${record.subject}`,
      `Received: ${record.receivedAt}`,
      ``,
      `Message:`,
      record.message,
    ].join('\n'),
  });

  return true;
}

async function createApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Transmission rate limit reached. Please wait a few minutes before retrying.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};
    const name = sanitizeText(body.name, 100);
    const email = sanitizeText(body.email, 254);
    const subject = sanitizeText(body.subject, 160);
    const message = typeof body.message === 'string'
      ? body.message.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, 4000)
      : '';

    if (name.length < 2) {
      res.status(400).json({ ok: false, error: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
      return;
    }
    if (subject.length < 3) {
      res.status(400).json({ ok: false, error: 'Please enter a subject (at least 3 characters).' });
      return;
    }
    if (message.length < 10) {
      res.status(400).json({ ok: false, error: 'Message must be at least 10 characters long.' });
      return;
    }

    const transmissionId = `TX-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    const record: ContactSubmission = {
      id: transmissionId,
      name,
      email,
      subject,
      message,
      receivedAt,
    };

    try {
      persistSubmission(record);
    } catch (err) {
      console.error('Failed to store contact submission:', err);
      res.status(500).json({
        ok: false,
        error: `Unable to record transmission right now. Please email ${TARGET_EMAIL} directly.`,
      });
      return;
    }

    let emailDelivered = false;
    try {
      emailDelivered = await dispatchEmail(record);
    } catch (err) {
      console.error('Email dispatch error:', err);
      emailDelivered = false;
    }

    res.status(201).json({
      ok: true,
      transmissionId,
      receivedAt,
      recipient: TARGET_EMAIL,
      emailDelivered,
      message: emailDelivered
        ? `Message delivered directly to ${TARGET_EMAIL}.`
        : `Inquiry logged for ${TARGET_EMAIL}.`,
    });
  });

  if (IS_PROD) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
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
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
