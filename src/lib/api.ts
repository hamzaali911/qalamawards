/** Small helpers shared by the JSON endpoints. */
export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

/** Read a small JSON object from the request, with every value trimmed to a short string. */
export const readFields = async (request: Request, names: string[]) => {
  let data: Record<string, unknown> = {};
  try {
    const parsed: unknown = await request.json();
    if (parsed && typeof parsed === 'object') data = parsed as Record<string, unknown>;
  } catch {
    // An unreadable body is treated as empty; the caller rejects missing fields.
  }
  return Object.fromEntries(
    names.map((name) => [name, typeof data[name] === 'string' ? (data[name] as string).trim().slice(0, 300) : '']),
  );
};
