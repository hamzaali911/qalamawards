import { site } from '../data/site';
import { normaliseCode, normaliseEmail, report } from './sponsored';

/** One entry as the awards office receives it. Built on the server from the posted fields. */
export interface Entry {
  reference: string;
  categories: string[];
  title: string;
  author: string;
  isbn: string;
  publisher: string;
  description: string;
  statement: string;
  name: string;
  email: string;
  /** Country code and number, as "+92 300 1234567". */
  phone: string;
  role: string;
  country: string;
  sponsoredCode: string;
}

const roles = ['Author', 'Publisher', 'Agent or other representative'];
const categoryNames = new Set(site.categories.map((category) => category.name));
const referencePattern = /^QA\d{2}-[A-Z2-9]{6}$/;
const emailPattern = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;
const phonePattern = /^\+[1-9][0-9]{0,2} [0-9 ()-]{6,20}$/;

/** A single line of text: no line breaks or control characters, trimmed to a limit. */
const line = (value: unknown, max: number) =>
  typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max) : '';

/** Several lines of text, with control characters other than line breaks removed. */
const block = (value: unknown, max: number) =>
  typeof value === 'string'
    ? value.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, ' ').trim().slice(0, max)
    : '';

/** Checks the posted fields. Returns the entry, or the name of the first field that is wrong. */
export const readEntry = (data: Record<string, unknown>): { entry: Entry } | { invalid: string } => {
  const categories = Array.isArray(data.categories)
    ? [...new Set(data.categories.filter((name): name is string => typeof name === 'string' && categoryNames.has(name)))]
    : [];
  const entry: Entry = {
    reference: line(data.reference, 20),
    categories,
    title: line(data.title, 200),
    author: line(data.author, 200),
    isbn: line(data.isbn, 20),
    publisher: line(data.publisher, 200),
    description: block(data.description, 800),
    statement: block(data.statement, 800),
    name: line(data.name, 200),
    email: line(data.email, 200),
    phone: line(data.phone, 30),
    role: line(data.role, 40),
    country: line(data.country, 100),
    sponsoredCode: line(data.sponsoredCode, 40).toUpperCase(),
  };
  if (!referencePattern.test(entry.reference)) return { invalid: 'reference' };
  if (categories.length === 0) return { invalid: 'categories' };
  for (const name of ['title', 'author', 'isbn', 'description', 'statement', 'name', 'country'] as const) {
    if (!entry[name]) return { invalid: name };
  }
  if (!emailPattern.test(entry.email)) return { invalid: 'email' };
  const phoneDigits = entry.phone.replace(/^\+[0-9]+ /, '').replace(/\D/g, '').length;
  if (!phonePattern.test(entry.phone) || phoneDigits < 6 || phoneDigits > 15) return { invalid: 'phone' };
  if (!roles.includes(entry.role)) return { invalid: 'role' };
  return { entry };
};

/**
 * Whether the sponsored code on an entry is one that was really used for it. The form is public,
 * so the claim is checked against the stored record rather than believed.
 */
export const sponsoredStatus = async (entry: Entry): Promise<'none' | 'verified' | 'unverified'> => {
  if (!entry.sponsoredCode) return 'none';
  try {
    const records = await report();
    const match = records?.codes.find(
      (row) =>
        row.used &&
        normaliseCode(row.code) === normaliseCode(entry.sponsoredCode) &&
        row.reference === entry.reference &&
        normaliseEmail(row.email ?? '') === normaliseEmail(entry.email),
    );
    return match ? 'verified' : 'unverified';
  } catch {
    return 'unverified';
  }
};

const money = (cents: number) =>
  `$${(cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

type Sponsored = 'none' | 'verified' | 'unverified';

/** The entry as plain text: the part the office email and the entrant's copy have in common. */
const entryLines = (entry: Entry, sponsored: Sponsored) => {
  const feeCents = Math.round(site.fee * 100);
  const count = entry.categories.length;
  const payable = count - (sponsored === 'verified' ? 1 : 0);
  return {
    amountDue: payable * feeCents,
    lines: [
      'BOOK',
      `Title: ${entry.title}`,
      `Author: ${entry.author}`,
      `ISBN: ${entry.isbn}`,
      `Publisher / imprint: ${entry.publisher || '—'}`,
      '',
      `CATEGORIES (${count})`,
      ...entry.categories.map((name) => `- ${name}`),
      `Total fee: ${money(payable * feeCents)} (${count} × ${money(feeCents)}${sponsored === 'verified' ? ', less 1 sponsored category' : ''})`,
      '',
      'DESCRIPTION',
      entry.description,
      '',
      'STATEMENT',
      entry.statement,
      '',
      'SUBMITTED BY',
      `Name: ${entry.name}`,
      `Email: ${entry.email}`,
      `Phone: ${entry.phone}`,
      `Role: ${entry.role}`,
      `Country: ${entry.country}`,
    ],
  };
};

/** The email the awards office receives for one entry. */
export const entryEmail = (entry: Entry, sponsored: Sponsored) => {
  const tag = sponsored === 'verified' ? ' [Sponsored]' : '';
  const subject = `${site.edition} submission ${entry.reference}${tag}: ${entry.title}`;
  const text = [
    `${site.edition.toUpperCase()} — BOOK SUBMISSION`,
    `Reference: ${entry.reference}`,
    ...(sponsored === 'verified'
      ? [`Entry type: SPONSORED (code ${entry.sponsoredCode}, one category fee waived)`]
      : []),
    ...(sponsored === 'unverified'
      ? [
          `NOTE: a sponsored code (${entry.sponsoredCode}) was given, but no matching record was found for this reference and email. The normal fee is shown. Check /sponsored-admin/ before waiving a fee.`,
        ]
      : []),
    '',
    ...entryLines(entry, sponsored).lines,
    '',
    '—',
    'Sent by the submission form on qalamawards.org. Reply to this email to answer the entrant.',
  ].join('\n');
  return { subject, text };
};

/** Match the country an entrant typed to a regional office, if there is one in their country. */
const regionFor = (country: string) => {
  const typed = country.toLowerCase().replace(/[^a-z]+/g, ' ').trim();
  if (typed === 'pakistan') return 'Pakistan';
  const uk = ['united kingdom', 'the united kingdom', 'uk', 'u k', 'great britain', 'britain', 'gb', 'england', 'scotland', 'wales', 'northern ireland'];
  return uk.includes(typed) ? 'United Kingdom' : '';
};

/** The copy the entrant receives: their entry, and what to do next. */
export const confirmationEmail = (entry: Entry, sponsored: Sponsored) => {
  const { lines, amountDue } = entryLines(entry, sponsored);
  const office = site.offices.find((item) => item.region === regionFor(entry.country));
  const offices = office ? [office] : site.offices;
  const subject = `Your ${site.edition} submission ${entry.reference}`;
  const text = [
    `Dear ${entry.name},`,
    '',
    `Thank you for entering the ${site.edition}. We have received your entry. This is a copy for your records.`,
    '',
    `Your submission reference: ${entry.reference}`,
    ...(sponsored === 'verified' ? ['Entry type: sponsored (one category fee waived)'] : []),
    '',
    'WHAT TO DO NEXT',
    '',
    ...(amountDue > 0
      ? [
          `1. Pay the entry fee: ${money(amountDue)}`,
          `Transfer it to the account for your region and quote your reference (${entry.reference}) with the payment.`,
          ...site.payment.accounts.flatMap((account) => [
            '',
            `${account.region} account`,
            ...account.details.map((detail) => `${detail.label}: ${detail.value}`),
          ]),
        ]
      : ['1. Entry fee: nothing to pay. This is a sponsored entry and its fee has been waived.']),
    '',
    '2. Send your book',
    site.deliveryNote,
    ...(sponsored === 'verified' ? [site.sponsoredPostageNote] : []),
    ...offices.flatMap((item) => ['', `${item.region} office`, item.contact, ...item.address, item.phone]),
    '',
    'YOUR ENTRY',
    '',
    ...lines,
    '',
    '—',
    `${site.name}`,
    `${site.email}`,
    `${site.url}`,
    '',
    `If you did not make this entry, reply to this email and tell us.`,
  ].join('\n');
  return { subject, text };
};
