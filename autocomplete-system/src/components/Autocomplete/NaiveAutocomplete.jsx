import { useState } from 'react';
import { searchApi } from '../../services/mockApi.js';
import './Autocomplete.css';

/**
 * v1 BASELINE: one component does everything.
 * Deliberately naive: no controller, no cache, no debounce, no stale-response guard.
 */
export default function NaiveAutocomplete() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  async function handleChange(event) {
    const value = event.target.value;
    setQuery(value);

    if (!value.trim()) {
      setResults([]);
      setStatus('idle');
      return;
    }

    setStatus('loading');
    try {
      const { items } = await searchApi({ query: value, limit: 8 });
      setResults(items);
      setStatus('success');
    } catch {
      setResults([]); // never show an old list underneath an error message
      setStatus('error');
    }
  }

  function handleSelect(item) {
    setQuery(item.text);
    setResults([]);
    setStatus('idle');
  }

  return (
    <div className="ac">
      <input
        className="ac__input"
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search…"
        autoComplete="off"
      />

      {status !== 'idle' && (
        <div className="ac__popup">
          {status === 'loading' && <div className="ac__status">Searching…</div>}
          {status === 'error' && (
            <div className="ac__status ac__status--error">Couldn't load suggestions.</div>
          )}
          {status === 'success' && results.length === 0 && (
            <div className="ac__status">No results found</div>
          )}
          {results.length > 0 && (
            <ul className="ac__list">
              {results.map((item) => (
                <li key={item.id} className="ac__option" onClick={() => handleSelect(item)}>
                  {item.text}
                  {item.subtitle && <span className="ac__subtitle">{item.subtitle}</span>}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
