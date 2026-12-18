import { catalog } from '../data/index.js';

/**
 * The fake "backend". Treat it as a black box that honours this contract
 * (taken from the article's Server API section):
 *
 *   searchApi({ query, limit, cursor?, signal? })
 *     -> Promise<{ items: Result[], nextCursor?: string }>
 *
 * Its behaviour is controlled by `mockConfig`, which is plain mutable state
 * (NOT React state): it represents the real world, not our UI.
 */
export const mockConfig = {
  latency: 'realistic',
  failureRate: 0, // 0..1 chance that any request fails
};

const seen = new Map(); // query -> how many requests the server has received for it
export const resetMock = () => seen.clear();

const rand = (min, max) => Math.round(min + Math.random() * (max - min));

export const LATENCY_PROFILES = {
  instant: { label: 'Instant (0ms)', delay: () => 0 },
  fast: { label: 'Fast (40-120ms)', delay: () => rand(40, 120) },
  realistic: { label: 'Realistic (150-600ms)', delay: () => rand(150, 600) },
  slow: { label: 'Slow 3G (900-2500ms)', delay: () => rand(900, 2500) },
  chaotic: { label: 'Chaotic (random 50-2500ms)', delay: () => rand(50, 2500) },
  // Deterministic out-of-order: the SHORTER the query, the SLOWER the reply.
  inverse: {
    label: 'Out-of-order demo (short queries reply last)',
    delay: (q) => Math.max(150, 2200 - q.length * 450),
  },
  repeatSlow: {
   label: 'Same-query race (1st request slow, repeats fast)',
    delay: (_q, nth) => (nth === 1 ? 2200 : 150),
  },
};

// ---------------------------------------------------------------- search ---

const index = catalog.map(({ popularity, ...item }) => ({
  item,
  key: item.text.toLowerCase(),
  popularity,
}));

const normalize = (query) => query.trim().toLowerCase().replace(/\s+/g, ' ');

function runQuery(q, limit, cursor) {
  if (!q) return { items: [] };

  const matches = [];
  for (const entry of index) {
    let rank = -1;
    if (entry.key === q) rank = 3000;
    else if (entry.key.startsWith(q)) rank = 2000;
    else if (entry.key.includes(` ${q}`)) rank = 1000; // a later word starts with q
    if (rank >= 0) matches.push({ item: entry.item, score: rank + entry.popularity });
  }
  matches.sort((a, b) => b.score - a.score);

  const start = cursor ? Number(cursor) : 0;
  const next = start + limit;
  const items = matches.slice(start, next).map((m) => m.item);
  return next < matches.length ? { items, nextCursor: String(next) } : { items };
}

// ------------------------------------------------------------ network log ---
// A tiny observable store so the UI can display requests/responses.
// This is a learning aid, not part of the component under study.

let log = [];
let sentSeq = 0;
let arrivalSeq = 0;
const listeners = new Set();
const emit = () => listeners.forEach((listener) => listener());

export const subscribeToLog = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
export const getLogSnapshot = () => log; // must return the same ref until it changes

function track(query) {
  const entry = { id: ++sentSeq, query, startedAt: Date.now(), status: 'pending', ms: null, count: null, arrival: null };
  log = [entry, ...log].slice(0, 25);
  emit();
  return entry;
}

function settle(entry, patch) {
  log = log.map((e) =>
    e.id === entry.id ? { ...e, ...patch, ms: Date.now() - e.startedAt, arrival: ++arrivalSeq } : e,
  );
  emit();
}

// ------------------------------------------------------------------- API ---

const abortError = (signal) =>
  signal?.reason ?? new DOMException('The operation was aborted.', 'AbortError');

export function searchApi({ query = '', limit = 10, cursor, signal } = {}) {
  const q = normalize(query);
  const nth = (seen.get(q) ?? 0) + 1;
  seen.set(q, nth);
  const delay = LATENCY_PROFILES[mockConfig.latency].delay(q, nth);
  // The query "boom" ALWAYS fails, so you can demo the error state on demand.
  const shouldFail = q === 'boom' || Math.random() < mockConfig.failureRate;
  const entry = track(q);

  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      settle(entry, { status: 'aborted' });
      reject(abortError(signal));
      return;
    }

    const onAbort = () => {
      clearTimeout(timer);
      settle(entry, { status: 'aborted' });
      reject(abortError(signal));
    };

    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      if (shouldFail) {
        settle(entry, { status: 'error' });
        reject(Object.assign(new Error('503 Service Unavailable (mock)'), { status: 503 }));
        return;
      }
      const response = runQuery(q, limit, cursor);
      settle(entry, { status: 'ok', count: response.items.length });
      resolve(response);
    }, delay);

    signal?.addEventListener('abort', onAbort, { once: true });
  });
}
