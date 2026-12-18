/**
 * APPROACH 2: key the response by its query and compare with the CURRENT input.
 * A response may render only if its key equals the normalized text now in the
 * input. Needs no invalidate() for "input changed without a request".
 *
 * Weakness: two requests for the SAME key look identical, so a slow, older
 * one overwrites a newer one (type "fa", backspace, type "fa" again).
 */
export function createKeyedStrategy() {
  return {
    name: 'keyed',
    begin: (key) => ({ key }),
    canRender: (ticket, currentKey) => ticket.key === currentKey,
    canWrite: () => true, // scoped by key, so an older prefix may still warm its own cache entry
    invalidate: () => {},
  };
}
