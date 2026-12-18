import { searchApi } from './mockApi.js';

/**
 * A SECOND, differently-shaped backend ("Acme Places"), to prove the adapter
 * idea. Real providers never match your contract: other parameter names,
 * other field names, page tokens, their own error objects.
 *
 *   acmeSearch({ q, max, page_token, signal })
 *     -> { results: [{ uid, label, secondary, thumbnail_url }], next_page_token }
 *   on failure it rejects with { code, message } (a plain object, not an Error)
 */
export async function acmeSearch({ q, max, page_token, signal }) {
  try {
    const { items, nextCursor } = await searchApi({ query: q, limit: max, cursor: page_token, signal });
    return {
      results: items.map((item) => ({
        uid: item.id,
        label: item.text,
        secondary: item.subtitle ?? null,
        thumbnail_url: item.image ?? null,
        kind: item.type,
      })),
      next_page_token: nextCursor ?? null,
    };
  } catch (error) {
    if (error?.name === 'AbortError') throw error;
    throw { code: 'UPSTREAM_UNAVAILABLE', message: String(error?.message ?? error) };
  }
}