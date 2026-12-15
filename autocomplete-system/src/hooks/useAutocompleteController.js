import { useCallback, useState } from 'react';

/**
 * The CONTROLLER ("brain") from the article's architecture.
 *
 * It owns the state and the data flow. It knows NOTHING about how things look
 * and NOTHING about which backend is used: the backend is injected as
 * `getSuggestions`, following the article's request-adapter contract:
 *
 *   getSuggestions({ query, limit }) -> Promise<{ items: Result[] }>
 *
 * (Part 2 will extend the contract with `cursor` and `signal`.)
 */
export function useAutocompleteController({ getSuggestions, limit = 8, onSelect }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [isOpen, setIsOpen] = useState(false);

  const search = useCallback(
    async (value) => {
      if (!value.trim()) {
        setResults([]);
        setStatus('idle');
        return;
      }
      setStatus('loading');
      try {
        const { items } = await getSuggestions({ query: value, limit });
        setResults(items);
        setStatus('success');
      } catch {
        setResults([]); // never show an old list underneath an error message
        setStatus('error');
      }
    },
    [getSuggestions, limit],
  );

  // Input UI -> controller
  const handleInputChange = useCallback(
    (value) => {
      setQuery(value);
      setIsOpen(true);
      search(value);
    },
    [search],
  );

  // Results UI -> controller
  const handleSelect = useCallback(
    (item) => {
      setQuery(item.value ?? item.text); // contract: commit `value`, else `text`
      setResults([]);
      setStatus('idle');
      setIsOpen(false);
      onSelect?.(item); // tell the host app what was chosen
    },
    [onSelect],
  );

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  return { query, results, status, isOpen, handleInputChange, handleSelect, open, close };
}
