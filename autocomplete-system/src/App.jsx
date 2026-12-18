import { useCallback, useMemo, useRef, useState } from 'react';
import NaiveAutocomplete from './components/Autocomplete/NaiveAutocomplete.jsx';
import Autocomplete from './components/Autocomplete/Autocomplete.jsx';
import { ThemedExample, ClassNamesExample, RenderCallbackExample } from './components/demo/Examples.jsx';
import EventLog from './components/demo/EventLog.jsx';
import MockControls from './components/MockControls.jsx';
import NetworkLog from './components/NetworkLog.jsx';
import { searchApi } from './services/mockApi.js';
import { acmeSearch } from './services/providerApi.js';
import { createAcmeAdapter } from './services/adapters.js';
import OptionsPanel from './components/demo/OptionsPanel.jsx';
import './components/demo/demo.css';

const TABS = [
  ['v1', 'v1 · Baseline'],
  ['default', 'Default'],
  ['theme', 'A · Theme object'],
  ['classes', 'B · Class names'],
  ['render', 'C · Render callback'],
  ['acme', 'Other provider (adapter)'],
];

export default function App() {
  const [tab, setTab] = useState('default');
  const [minLen, setMinLen] = useState(1);
  const [selected, setSelected] = useState(null);
  const [events, setEvents] = useState([]);
  const [opts, setOpts] = useState({ raceStrategy: 'generation', abortStale: true, retries: 2, timeout: 3000 });
  const seq = useRef(0);


  const log = useCallback((name, detail = '') => {
    setEvents((prev) => [{ id: ++seq.current, name, detail }, ...prev].slice(0, 30));
  }, []);

  // Adapters are created ONCE: a new function identity per render would re-create controller callbacks.
  const mockAdapter = searchApi; // already honours the contract
  const acmeAdapter = useMemo(() => createAcmeAdapter(acmeSearch), []);

  const listeners = {
    onInput: (v) => log('input', JSON.stringify(v)),
    onChange: (v) => log('change', JSON.stringify(v)),
    onFocus: () => log('focus'),
    onBlur: () => log('blur'),
    onSelect: (item) => { setSelected(item); log('select', `${item.text} (${item.type})`); },
  };

  return (
    <main className="page">
      <h1>Autocomplete System</h1>
      <p className="page__sub">Part 2 · Data model &amp; Interface</p>

      <div className="layout">
        <section className="card">
          <h2>Component</h2>
          <div className="tabs" role="group" aria-label="Implementation">
            {TABS.map(([id, label]) => (
              <button key={id} className="tab" aria-pressed={tab === id} onClick={() => setTab(id)}>
                {label}
              </button>
            ))}
          </div>

          {tab === 'v1' && <NaiveAutocomplete />}
          {tab === 'default' && (
            <Autocomplete requestAdapter={mockAdapter} limit={5} minQueryLength={minLen} {...opts} {...listeners} />
          )}
          {tab === 'theme' && <ThemedExample requestAdapter={mockAdapter} />}
          {tab === 'classes' && <ClassNamesExample requestAdapter={mockAdapter} />}
          {tab === 'render' && <RenderCallbackExample requestAdapter={mockAdapter} />}
          {tab === 'acme' && <Autocomplete requestAdapter={acmeAdapter} limit={8} {...opts} {...listeners} />}

          <p className="hint">{selected ? `Selected: ${selected.text} (${selected.type})` : 'Nothing selected yet'}</p>
          <label className="hint">
            minQueryLength: {minLen}{' '}
            <input type="range" min="1" max="4" value={minLen} onChange={(e) => setMinLen(Number(e.target.value))} />
          </label>
        </section>

        <section className="card">
          <h2>Mock server</h2>
          <MockControls />
          <h2 style={{ marginTop: 16 }}>Network options</h2>
          <OptionsPanel options={opts} onChange={setOpts} />
          <h2 style={{ marginTop: 16 }}>Events (default / acme tabs)</h2>
          <EventLog events={events} />
        </section>
      </div>

      <section className="card network">
        <h2>Network log</h2>
        <NetworkLog />
      </section>
    </main>
  );
}