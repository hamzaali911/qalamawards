import type { APIRoute } from 'astro';
import { json } from '../../lib/api';
import { confirmationEmail, entryEmail, readEntry, sponsoredStatus } from '../../lib/entry';
import { entryRecipient, mailConfig } from '../../lib/mail-config';
import { openMailbox } from '../../lib/mailer';
import { allow } from '../../lib/rate-limit';
import { site } from '../../data/site';

export const prerender = false;

const hour = 60 * 60 * 1000;

/**
 * Receives one entry from the submission form, emails it to the awards office, and sends the
 * entrant a copy. Nothing is stored on the website. If the office email cannot be sent the form
 * is told so, and it falls back to preparing an email for the entrant to send.
 */
export const POST: APIRoute = async ({ request, clientAddress }) => {
  // Only the site's own form may post here.
  const origin = request.headers.get('origin');
  if (origin) {
    const own = new URL(site.url).host;
    const hosts = [
      new URL(request.url).host,
      request.headers.get('host'),
      request.headers.get('x-forwarded-host'),
      own,
      `www.${own}`,
    ];
    let from = '';
    try {
      from = new URL(origin).host;
    } catch {
      // An origin that is not a URL is treated as foreign.
    }
    if (!hosts.includes(from)) return json({ ok: false, reason: 'origin' }, 403);
  }

  let data: Record<string, unknown> = {};
  try {
    const raw = await request.text();
    if (raw.length > 20000) return json({ ok: false, reason: 'too-large' }, 413);
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') data = parsed as Record<string, unknown>;
  } catch {
    return json({ ok: false, reason: 'invalid' }, 400);
  }

  // A field people never see. Only automated form-fillers complete it; they are told all is well.
  if (typeof data.website === 'string' && data.website.trim()) return json({ ok: true });

  const result = readEntry(data);
  if ('invalid' in result) return json({ ok: false, reason: 'invalid', field: result.invalid }, 400);
  if (!mailConfig()) return json({ ok: false, reason: 'not-configured' }, 503);

  const { entry } = result;
  // The entrant's copy goes to an address typed into a public form, so the form must not be
  // usable for sending mail in bulk. The limits leave room for a publisher entering a list of
  // books in one sitting; past them the form falls back to an email the entrant sends.
  let visitor = 'unknown';
  try {
    visitor = clientAddress;
  } catch {
    // No address is known for this request.
  }
  if (!allow(`ip:${visitor}`, 20, hour) || !allow(`to:${entry.email.toLowerCase()}`, 12, hour)) {
    return json({ ok: false, reason: 'too-many' }, 429);
  }

  const sponsored = await sponsoredStatus(entry);
  let mailbox: ReturnType<typeof openMailbox> | undefined;
  try {
    mailbox = openMailbox();
    await mailbox.send({
      to: entryRecipient(site.email),
      ...entryEmail(entry, sponsored),
      replyTo: { name: entry.name, address: entry.email },
      fromName: `${site.name} website`,
    });
  } catch (error) {
    mailbox?.close();
    console.error('entry email failed', entry.reference, error instanceof Error ? error.message : error);
    return json({ ok: false, reason: 'unavailable' }, 502);
  }

  // The entry has reached the office. The copy for the entrant is a courtesy: if it cannot be
  // sent the entry still stands, and the form says that no copy was sent.
  let copy = true;
  try {
    await mailbox.send({
      to: { name: entry.name, address: entry.email },
      ...confirmationEmail(entry, sponsored),
      replyTo: site.email,
      fromName: site.name,
    });
  } catch (error) {
    copy = false;
    console.error('entry copy failed', entry.reference, error instanceof Error ? error.message : error);
  }
  mailbox.close();
  return json({ ok: true, copy });
};
