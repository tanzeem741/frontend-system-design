/**
 * APPROACH 3 (article's recommendation): per-key GENERATION numbers.
 *   key        controls what may RENDER       (must equal the current input)
 *   generation controls which response is CURRENT for that key
 * A response may write its key's state/cache only if it carries the newest
 * generation issued for that key; it may render only if it also matches the
 * current input.
 */
export function createGenerationStrategy() {
  const latestByKey = new Map(); // key -> newest generation issued
  let epoch = 0; // bumped by invalidate() (e.g. on selection)
  return {
    name: 'generation',
    begin(key) {
      const generation = (latestByKey.get(key) ?? 0) + 1;
      latestByKey.set(key, generation);
      return { key, generation, epoch };
    },
    canWrite: (ticket) => latestByKey.get(ticket.key) === ticket.generation,
    canRender(ticket, currentKey) {
      return ticket.epoch === epoch && ticket.key === currentKey && latestByKey.get(ticket.key) === ticket.generation;
    },
    invalidate() {
      epoch += 1;
    },
  };
}