import type { APIRoute } from 'astro';
import { json } from '../../../lib/api';
import { isAdmin, report } from '../../../lib/sponsored';

export const prerender = false;

/** The list of codes and what each was used for. Needs the admin key. */
export const GET: APIRoute = async ({ request }) => {
  const key = (request.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '');
  if (!isAdmin(key)) return json({ error: 'unauthorised' }, 401);
  try {
    const data = await report();
    return data ? json(data) : json({ error: 'not configured' }, 503);
  } catch (error) {
    console.error('sponsored report failed', error);
    return json({ error: 'unavailable' }, 503);
  }
};
