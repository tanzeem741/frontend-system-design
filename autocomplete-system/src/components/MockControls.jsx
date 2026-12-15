import { useState } from 'react';
import { LATENCY_PROFILES, mockConfig } from '../services/mockApi.js';

/** Learning aid: change how the fake server behaves while you type. */
export default function MockControls() {
  const [latency, setLatency] = useState(mockConfig.latency);
  const [failureRate, setFailureRate] = useState(mockConfig.failureRate);

  return (
    <div className="controls">
      <label>
        Response time
        <select
          value={latency}
          onChange={(event) => {
            mockConfig.latency = event.target.value;
            setLatency(event.target.value);
          }}
        >
          {Object.entries(LATENCY_PROFILES).map(([key, profile]) => (
            <option key={key} value={key}>
              {profile.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Random failure rate: {Math.round(failureRate * 100)}%
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={failureRate}
          onChange={(event) => {
            const value = Number(event.target.value);
            mockConfig.failureRate = value;
            setFailureRate(value);
          }}
        />
      </label>

      <p className="hint">
        Try: <code>fa</code> (many matches), <code>zzzz</code> (empty), <code>boom</code> (always
        fails), <code>a</code> (large result set).
      </p>
    </div>
  );
}
