import type { APIRoute } from 'astro';
import { json } from '../../../lib/api';
import { isOpen } from '../../../lib/sponsored';

export const prerender = false;

/** Tells the submission form whether to offer the sponsored-code field. */
export const GET: APIRoute = async () => {
  try {
    return json({ open: await isOpen() });
  } catch (error) {
    console.error('sponsored status failed', error);
    return json({ open: false });
  }
};
