import { createRaceStrategy } from './index.js';

/**
 * A tiny deterministic simulator: replays typing + response-arrival events
 * against a strategy and reports, for each arriving response, whether it may
 * RENDER and whether it may WRITE (cache). Used by the tests and by
 * scripts/simulate-races.mjs so the lesson shows real output.
 *
 * Events: { type: 'key', key }  user types; request issued for `key` (label "key#n")
 *         { type: 'clear' }     input emptied, no request issued
 *         { type: 'arrive', label }
 */
export function runScenario(strategyName, events, { invalidateOnClear = true } = {}) {
  const strategy = createRaceStrategy(strategyName);
  const tickets = new Map();
  const counts = new Map();
  let current = '';
  const out = [];

  for (const e of events) {
    if (e.type === 'key') {
      current = e.key;
      const n = (counts.get(e.key) ?? 0) + 1;
      counts.set(e.key, n);
      tickets.set(`${e.key}#${n}`, strategy.begin(e.key));
    } else if (e.type === 'clear') {
      current = '';
      if (invalidateOnClear) strategy.invalidate();
    } else if (e.type === 'arrive') {
      const t = tickets.get(e.label);
      out.push({ label: e.label, render: strategy.canRender(t, current), write: strategy.canWrite(t) });
    }
  }
  return out;
}

export const SCENARIOS = {
  outOfOrder: {
    title: 'Out-of-order replies: f, fa, fac typed; replies arrive fac, fa, f',
    events: [
      { type: 'key', key: 'f' }, { type: 'key', key: 'fa' }, { type: 'key', key: 'fac' },
      { type: 'arrive', label: 'fac#1' }, { type: 'arrive', label: 'fa#1' }, { type: 'arrive', label: 'f#1' },
    ],
  },
  clearedWhileInFlight: {
    title: 'Input cleared while "fac" is in flight (no new request is issued)',
    events: [{ type: 'key', key: 'fac' }, { type: 'clear' }, { type: 'arrive', label: 'fac#1' }],
  },
  sameKeyDuplicate: {
    title: 'Same query twice: "fa", backspace, "fa" again; the OLD request lands last',
    events: [
      { type: 'key', key: 'fa' }, { type: 'key', key: 'f' }, { type: 'key', key: 'fa' },
      { type: 'arrive', label: 'f#1' }, { type: 'arrive', label: 'fa#2' }, { type: 'arrive', label: 'fa#1' },
    ],
  },
};