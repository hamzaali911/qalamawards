import type { APIRoute } from 'astro';
import { json } from '../../../lib/api';
import { check, isOpen, redeem, report } from '../../../lib/sponsored';
import { getStore } from '../../../lib/sponsored-store';

export const prerender = false;

/**
 * Temporary: runs the sponsored-entry rules against the real store on a preview deployment,
 * then removes everything it wrote. Does nothing in production.
 */
export const GET: APIRoute = async () => {
  if (process.env.VERCEL_ENV !== 'preview') return json({ error: 'not found' }, 404);
  const store = getStore();
  if (!store) return json({ error: 'no store' }, 503);
  const steps: Record<string, unknown> = {};
  const wipe = async () => {
    const paths = await store.list('sponsored/preview/');
    await Promise.all(paths.map((path) => store.remove(path)));
    return paths.length;
  };
  try {
    steps.wipedBefore = await wipe();
    steps.openAtStart = await isOpen();
    steps.checkInvalid = await check({ code: 'SP-NOPE-0000', email: 'a@x.com', isbn: '9780000000011' });
    steps.checkValid = await check({ code: 'sp-test-aaaa', email: 'a@x.com', isbn: '9780000000011' });
    steps.redeemA = await redeem({ code: 'SP-TEST-AAAA', email: 'A@x.com', isbn: '978-0-306-40615-7' });
    steps.redeemAAgain = await redeem({ code: 'SP-TEST-AAAA', email: 'other@x.com', isbn: '9781111111111' });
    steps.redeemBSameEmail = await redeem({ code: 'SP-TEST-BBBB', email: 'a@X.com', isbn: '9782222222222' });
    steps.redeemBSameIsbn10 = await redeem({ code: 'SP-TEST-BBBB', email: 'b@x.com', isbn: '0-306-40615-2' });
    steps.redeemB = await redeem({ code: 'SP-TEST-BBBB', email: 'b@x.com', isbn: '9782222222222' });
    steps.raceC = await Promise.all([
      redeem({ code: 'SP-TEST-CCCC', email: 'c1@x.com', isbn: '9783333333331' }),
      redeem({ code: 'SP-TEST-CCCC', email: 'c2@x.com', isbn: '9783333333332' }),
    ]);
    steps.openAtEnd = await isOpen();
    steps.report = await report();
    steps.blobs = (await store.list('sponsored/preview/')).map((path) => path.replace(/[0-9a-f]{40}/, '…'));
  } catch (error) {
    steps.error = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
  } finally {
    steps.wipedAfter = await wipe().catch((error) => `wipe failed: ${error}`);
  }
  return json(steps);
};
