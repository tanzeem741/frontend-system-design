/**
 * REQUEST POLICY: timeout + bounded retries with exponential backoff + abort.
 * Wraps a request adapter; the component never talks to the adapter directly.
 */
export const isAbortError = (e) => e?.name === 'AbortError';
export const isTimeoutError = (e) => e?.name === 'TimeoutError';

const HARD_MAX_RETRIES = 5; // bounded no matter what the consumer passes

/** Retry timeouts, network failures (fetch throws TypeError), 5xx and 429. Never aborts or other 4xx. */
export function defaultShouldRetry(error) {
  if (isAbortError(error)) return false;
  if (isTimeoutError(error) || error instanceof TypeError) return true;
  const status = error?.status;
  return status === 429 || (typeof status === 'number' && status >= 500);
}

export function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(new DOMException('Aborted', 'AbortError'));
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    };
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

/** Full jitter: random in [0, min(cap, base * 2^attempt)]. Spreads out clients retrying together. */
export const backoffDelay = (attempt, baseMs, capMs, random = Math.random) =>
  Math.round(random() * Math.min(capMs, baseMs * 2 ** attempt));

export async function requestWithPolicy({
  requestAdapter,
  request,
  signal,
  timeoutMs = 5000,
  retries = 2,
  retryBaseMs = 300,
  retryCapMs = 4000,
  shouldRetry = defaultShouldRetry,
  onRetry,
  sleepImpl = sleep,
  random = Math.random,
}) {
  const maxRetries = Math.max(0, Math.min(retries, HARD_MAX_RETRIES));

  for (let attempt = 0; ; attempt++) {
    if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');

    // Per-attempt controller: aborts on caller abort OR on timeout.
    const attemptController = new AbortController();
    const onCallerAbort = () => attemptController.abort(new DOMException('Aborted', 'AbortError'));
    signal?.addEventListener('abort', onCallerAbort, { once: true });
    const timer = timeoutMs > 0
      ? setTimeout(() => attemptController.abort(new DOMException('Request timed out', 'TimeoutError')), timeoutMs)
      : null;

    try {
      return await raceWithAbort(requestAdapter({ ...request, signal: attemptController.signal }), attemptController.signal);
    } catch (error) {
      const callerAborted = signal?.aborted;
      if (callerAborted || attempt >= maxRetries || !shouldRetry(error)) throw error;
      const delay = backoffDelay(attempt, retryBaseMs, retryCapMs, random);
      onRetry?.({ attempt: attempt + 1, delay, error });
      await sleepImpl(delay, signal); // rejects with AbortError if the caller aborts while waiting
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort', onCallerAbort);
    }
  }
}

/** Adapters might ignore `signal`; make timeouts/aborts reject anyway. */
function raceWithAbort(promise, signal) {
  return new Promise((resolve, reject) => {
    const onAbort = () => reject(signal.reason ?? new DOMException('Aborted', 'AbortError'));
    if (signal.aborted) return onAbort();
    signal.addEventListener('abort', onAbort, { once: true });
    promise.then(
      (v) => { signal.removeEventListener('abort', onAbort); resolve(v); },
      (e) => { signal.removeEventListener('abort', onAbort); reject(e); },
    );
  });
}