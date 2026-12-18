import { createNoneStrategy } from './none.js';
import { createTimestampStrategy } from './timestamp.js';
import { createKeyedStrategy } from './keyed.js';
import { createGenerationStrategy } from './generation.js';

/**
 * Uniform interface:
 *   begin(key)                 -> ticket        (call when a request is issued)
 *   canRender(ticket, current) -> boolean       (may this response update the UI?)
 *   canWrite(ticket)           -> boolean       (may it update stored state / cache?)
 *   invalidate()                                (input changed without a request)
 */
export const RACE_STRATEGIES = {
  none: createNoneStrategy,
  timestamp: createTimestampStrategy,
  keyed: createKeyedStrategy,
  generation: createGenerationStrategy,
};

export const createRaceStrategy = (name = 'generation') => {
  const factory = RACE_STRATEGIES[name];
  if (!factory) throw new Error(`Unknown race strategy: ${name}`);
  return factory();
};