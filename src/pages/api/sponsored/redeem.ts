import type { APIRoute } from 'astro';
import { json, readFields } from '../../../lib/api';
import { redeem } from '../../../lib/sponsored';

export const prerender = false;

/** Uses a code for one entry and returns that entry's submission reference. */
export const POST: APIRoute = async ({ request }) => {
  const { code, email, isbn } = await readFields(request, ['code', 'email', 'isbn']);
  if (!code) return json({ ok: false, reason: 'invalid' });
  if (!email || !isbn) return json({ ok: false, reason: 'missing' }, 400);
  try {
    return json(await redeem({ code, email, isbn }));
  } catch (error) {
    console.error('sponsored redeem failed', error);
    return json({ ok: false, reason: 'unavailable' }, 503);
  }
};
