/**
 * APPROACH 1: timestamps. Tag every request with a monotonically increasing
 * stamp and accept only the response of the LATEST request.
 * (A logical clock instead of Date.now(): two requests in the same millisecond
 * must still be ordered.)
 *
 * Weakness: it only knows about REQUESTS. If the input changes without a new
 * request (cleared, cache hit, selection) the controller must call
 * invalidate(), otherwise the old "latest" request still renders.
 */
export function createTimestampStrategy() {
  let clock = 0;
  let latest = 0;
  return {
    name: 'timestamp',
    begin(key) {
      latest = ++clock;
      return { key, stamp: latest };
    },
    canRender: (ticket) => ticket.stamp === latest,
    canWrite: (ticket) => ticket.stamp === latest, // older responses are simply discarded
    invalidate() {
      latest = ++clock; // nothing issued after this moment can equal an older ticket
    },
  };
}