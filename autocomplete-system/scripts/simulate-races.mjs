// Run:  node scripts/simulate-races.mjs
import { runScenario, SCENARIOS } from '../src/services/raceStrategies/scenarios.js';

const strategies = ['none', 'timestamp', 'keyed', 'generation'];
for (const [name, scenario] of Object.entries(SCENARIOS)) {
  console.log(`\n${scenario.title}`);
  for (const s of strategies) {
    const rows = runScenario(s, scenario.events, { invalidateOnClear: name !== 'clearedWhileInFlight' || s !== 'timestamp' });
    const text = rows.map((r) => `${r.label}:${r.render ? 'RENDER' : 'drop'}`).join('  ');
    console.log(`  ${s.padEnd(10)} ${text}`);
  }
}
console.log('\n(timestamp in the "cleared" scenario is shown WITHOUT the controller calling invalidate())');