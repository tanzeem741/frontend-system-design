/**
 * REQUEST ADAPTERS: translate a provider's world into the component's contract.
 * URL building, auth, response parsing and error translation live HERE,
 * never inside the component.
 */

/** Adapter for the fake "Acme Places" provider. */
export function createAcmeAdapter(acmeSearch) {
  return async function requestAdapter({ query, limit, cursor, signal }) {
    try {
      const data = await acmeSearch({ q: query, max: limit, page_token: cursor, signal });
      return {
        items: data.results.map((r) => ({
          id: r.uid,
          text: r.label,
          type: r.kind,
          subtitle: r.secondary ?? undefined,
          image: r.thumbnail_url ?? undefined,
        })),
        nextCursor: data.next_page_token ?? undefined,
      };
    } catch (error) {
      // Real Errors and aborts pass through untouched. (Checking `name` avoids
      // cross-realm `instanceof` pitfalls, e.g. DOMException in jsdom/iframes.)
      if (error instanceof Error || error?.name === 'AbortError') throw error;
      throw Object.assign(new Error(error?.message ?? 'Request failed'), { code: error?.code });
    }
  };
}

/**
 * What a REAL adapter looks like. fetch is injectable so it can be unit-tested.
 * The caller supplies how to build the URL and how to parse the JSON.
 */
export function createHttpAdapter({ buildUrl, parse, headers, fetchImpl = (...a) => fetch(...a) }) {
  return async function requestAdapter({ query, limit, cursor, signal }) {
    const response = await fetchImpl(buildUrl({ query, limit, cursor }), { headers, signal });
    if (!response.ok) {
      throw Object.assign(new Error(`HTTP ${response.status}`), { status: response.status });
    }
    return parse(await response.json());
  };
}