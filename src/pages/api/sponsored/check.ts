import type { APIRoute } from 'astro';
import { json, readFields } from '../../../lib/api';
import { check } from '../../../lib/sponsored';

export const prerender = false;

/** Says whether a code would be accepted, without using it. */
export const POST: APIRoute = async ({ request }) => {
  const { code, email, isbn } = await readFields(request, ['code', 'email', 'isbn']);
  if (!code) return json({ ok: false, reason: 'invalid' });
  try {
    return json(await check({ code, email, isbn }));
  } catch (error) {
    console.error('sponsored check failed', error);
    return json({ ok: false, reason: 'unavailable' }, 503);
  }
};
