/**
 * Sponsored (fee-waived) entries.
 *
 * A fixed set of single-use codes is supplied through the SPONSORED_CODES environment
 * variable, so the codes never live in the repository. Each code waives the fee for one
 * category, and one email address or ISBN can hold only one sponsored entry.
 */
import { createHmac, randomInt, timingSafeEqual } from 'node:crypto';
import { getStore, type Store } from './sponsored-store';
import { site } from '../data/site';

export type Refusal = 'invalid' | 'used' | 'email' | 'isbn' | 'closed';

export interface SponsoredRecord {
  /** Position of the code in SPONSORED_CODES, starting at 1. */
  number: number;
  reference: string;
  email: string;
  isbn: string;
  usedAt: string;
}

interface Config {
  codes: string[];
  secret: string;
  limit: number;
  store: Store;
  /** Keeps preview deployments apart from production records. */
  root: string;
}

const env = (name: string) => (process.env[name] ?? import.meta.env[name] ?? '').trim();

/** Compare codes the way people type them: any case, with or without dashes and spaces. */
export const normaliseCode = (code: string) => code.toUpperCase().replace(/[^A-Z0-9]/g, '');

export const normaliseEmail = (email: string) => email.trim().toLowerCase();

/** Digits only (plus a final X), with ISBN-10 converted to its ISBN-13 form so both match. */
export const normaliseIsbn = (isbn: string) => {
  const compact = isbn.toUpperCase().replace(/[^0-9X]/g, '');
  if (compact.length === 10) {
    const body = `978${compact.slice(0, 9)}`;
    const sum = [...body].reduce((total, digit, index) => total + Number(digit) * (index % 2 ? 3 : 1), 0);
    return `${body}${(10 - (sum % 10)) % 10}`;
  }
  return compact || isbn.trim().toLowerCase();
};

const config = (): Config | null => {
  const codes = env('SPONSORED_CODES').split(/[\s,]+/).map(normaliseCode).filter(Boolean);
  const secret = env('SPONSORED_SECRET');
  const store = getStore();
  if (codes.length === 0 || !secret || !store) return null;
  const limit = Number(env('SPONSORED_LIMIT')) || codes.length;
  const scope = process.env.VERCEL_ENV === 'production' ? 'production' : process.env.VERCEL_ENV || 'development';
  return { codes, secret, store, limit: Math.min(limit, codes.length), root: `sponsored/${scope}/` };
};

const keyFor = (cfg: Config, kind: string, value: string) =>
  createHmac('sha256', cfg.secret).update(`${kind}:${value}`).digest('hex').slice(0, 40);

const paths = (cfg: Config) => ({
  codes: `${cfg.root}codes/`,
  code: (number: number) => `${cfg.root}codes/${String(number).padStart(3, '0')}.json`,
  email: (email: string) => `${cfg.root}emails/${keyFor(cfg, 'email', email)}.json`,
  isbn: (isbn: string) => `${cfg.root}isbns/${keyFor(cfg, 'isbn', isbn)}.json`,
});

const makeReference = () => {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const code = Array.from({ length: 6 }, () => alphabet[randomInt(alphabet.length)]).join('');
  return `QA${String(site.year).slice(-2)}-${code}`;
};

/** Whether the code field should be offered at all. */
export const isOpen = async (): Promise<boolean> => {
  const cfg = config();
  if (!cfg) return false;
  const used = await cfg.store.list(paths(cfg).codes);
  return used.length < cfg.limit;
};

interface Attempt {
  code: string;
  email: string;
  isbn: string;
}

type Outcome = { ok: true; reference?: string } | { ok: false; reason: Refusal };

const evaluate = async (attempt: Attempt, redeem: boolean): Promise<Outcome> => {
  const cfg = config();
  if (!cfg) return { ok: false, reason: 'closed' };
  const p = paths(cfg);

  const number = cfg.codes.indexOf(normaliseCode(attempt.code)) + 1;
  if (number === 0) return { ok: false, reason: 'invalid' };
  if (await cfg.store.exists(p.code(number))) return { ok: false, reason: 'used' };
  if ((await cfg.store.list(p.codes)).length >= cfg.limit) return { ok: false, reason: 'closed' };

  const email = normaliseEmail(attempt.email);
  const isbn = normaliseIsbn(attempt.isbn);
  const emailPath = email ? p.email(email) : '';
  const isbnPath = isbn ? p.isbn(isbn) : '';

  if (!redeem) {
    if (emailPath && (await cfg.store.exists(emailPath))) return { ok: false, reason: 'email' };
    if (isbnPath && (await cfg.store.exists(isbnPath))) return { ok: false, reason: 'isbn' };
    return { ok: true };
  }

  // Claim the email, then the ISBN, then the code. Each claim can succeed only once, and
  // anything claimed is released again if a later step is refused.
  const reference = makeReference();
  const marker = JSON.stringify({ reference });
  if (!(await cfg.store.claim(emailPath, marker))) return { ok: false, reason: 'email' };
  if (!(await cfg.store.claim(isbnPath, marker))) {
    await cfg.store.remove(emailPath);
    return { ok: false, reason: 'isbn' };
  }
  const record: SponsoredRecord = {
    number,
    reference,
    email: attempt.email.trim(),
    isbn: attempt.isbn.trim(),
    usedAt: new Date().toISOString(),
  };
  if (!(await cfg.store.claim(p.code(number), JSON.stringify(record)))) {
    await Promise.all([cfg.store.remove(emailPath), cfg.store.remove(isbnPath)]);
    return { ok: false, reason: 'used' };
  }
  return { ok: true, reference };
};

/** Would this code be accepted? Nothing is recorded. */
export const check = (attempt: Attempt) => evaluate(attempt, false);

/** Use the code. On success it can never be used again. */
export const redeem = (attempt: Attempt) => evaluate(attempt, true);

export const isAdmin = (key: string) => {
  const expected = env('SPONSORED_ADMIN_KEY');
  if (!expected || !key) return false;
  const a = Buffer.from(key);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
};

/** Every code with what it was used for, for the awards office. */
export const report = async () => {
  const cfg = config();
  if (!cfg) return null;
  const p = paths(cfg);
  const rows = await Promise.all(
    cfg.codes.map(async (code, index) => {
      const raw = await cfg.store.read(p.code(index + 1));
      const record = raw ? (JSON.parse(raw) as SponsoredRecord) : null;
      return { number: index + 1, code, used: Boolean(record), ...(record ?? {}) };
    }),
  );
  return { total: cfg.codes.length, limit: cfg.limit, used: rows.filter((row) => row.used).length, codes: rows };
};
