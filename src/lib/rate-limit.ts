/**
 * A small brake on repeated use of a public form. Counts are kept in memory, so they are per
 * server instance and reset when it restarts: enough to slow a script down, not a guarantee.
 */
const hits = new Map<string, number[]>();

/** True if `key` may act now: fewer than `max` uses in the last `windowMs`. Counts the use. */
export const allow = (key: string, max: number, windowMs: number) => {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [name, times] of hits) if (times.every((time) => now - time >= windowMs)) hits.delete(name);
  }
  return true;
};
