import { useState } from 'react';
import NaiveAutocomplete from './components/Autocomplete/NaiveAutocomplete.jsx';
import Autocomplete from './components/Autocomplete/Autocomplete.jsx';
import MockControls from './components/MockControls.jsx';
import NetworkLog from './components/NetworkLog.jsx';
import { searchApi } from './services/mockApi.js';

export default function App() {
  const [variant, setVariant] = useState('v2');
  const [selected, setSelected] = useState(null);

  return (
    <main className="page">
      <h1>Autocomplete System</h1>
      <p className="page__sub">Part 1 · Requirements &amp; Architecture</p>

      <div className="layout">
        <section className="card">
          <h2>Component</h2>
          <div className="tabs" role="group" aria-label="Implementation">
            <button className="tab" aria-pressed={variant === 'v1'} onClick={() => setVariant('v1')}>
              v1 · Baseline
            </button>
            <button className="tab" aria-pressed={variant === 'v2'} onClick={() => setVariant('v2')}>
              v2 · Controller architecture
            </button>
          </div>

          {variant === 'v1' ? (
            <NaiveAutocomplete />
          ) : (
            <>
              <Autocomplete getSuggestions={searchApi} limit={8} onSelect={setSelected} />
              <p className="hint">
                {selected ? `Selected: ${selected.text} (${selected.type})` : 'Nothing selected yet'}
              </p>
            </>
          )}
        </section>

        <section className="card">
          <h2>Mock server</h2>
          <MockControls />
        </section>
      </div>

      <section className="card network">
        <h2>Network log</h2>
        <NetworkLog />
      </section>
    </main>
  );
}
