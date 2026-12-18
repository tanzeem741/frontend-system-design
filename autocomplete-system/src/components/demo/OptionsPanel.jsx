/** Learning aid: flip the Part 3 network options while you type. */
export default function OptionsPanel({ options, onChange }) {
  const set = (patch) => onChange({ ...options, ...patch });
  return (
    <div className="controls">
      <label>
        Race strategy
        <select value={options.raceStrategy} onChange={(e) => set({ raceStrategy: e.target.value })}>
          <option value="none">none (trust arrival order)</option>
          <option value="timestamp">timestamp (latest request)</option>
          <option value="keyed">keyed (response key = input)</option>
          <option value="generation">generation (key + generation)</option>
        </select>
      </label>
      <label>
        <span><input type="checkbox" checked={options.abortStale} onChange={(e) => set({ abortStale: e.target.checked })} /> Abort superseded requests (AbortController)</span>
      </label>
      <label>
        Retries: {options.retries}
        <input type="range" min="0" max="5" value={options.retries} onChange={(e) => set({ retries: Number(e.target.value) })} />
      </label>
      <label>
        Timeout per attempt: {options.timeout} ms
        <input type="range" min="500" max="5000" step="250" value={options.timeout} onChange={(e) => set({ timeout: Number(e.target.value) })} />
      </label>
    </div>
  );
}