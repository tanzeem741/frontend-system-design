import { useCallback, useEffect, useMemo, useReducer, useRef } from 'react';
import { autocompleteReducer, initialState } from '../state/autocompleteReducer';
import { createRaceStrategy } from '../services/raceStrategies/index.js';
import { requestWithPolicy, isAbortError } from '../services/requestPolicy.js';
import { useOnlineStatus } from './useOnlineStatus.js';
import { normalizeQuery } from '../utils/normalizeQuery.js';

/**
 * The CONTROLLER. Options:
 *   Part 2: requestAdapter, limit, minQueryLength, onInput/onChange/onSelect/onFocus/onBlur
 *   Part 3: raceStrategy ('none'|'timestamp'|'keyed'|'generation'), abortStale,
 *           timeout (ms per attempt), retries, retryBaseMs, onRetry
 */
export function useAutocompleteController({
  requestAdapter,
  limit = 8,
  minQueryLength = 1,
  raceStrategy = 'generation',
  abortStale = true,
  timeout = 5000,
  retries = 2,
  retryBaseMs = 300,
  onRetry,
  onInput,
  onChange,
  onSelect,
  onFocus,
  onBlur,
}) {
  const [state, dispatch] = useReducer(autocompleteReducer, initialState);
  const isOnline = useOnlineStatus();

  // Mutable concurrency bookkeeping lives in refs: it must be read
  // SYNCHRONOUSLY inside async callbacks and must not trigger renders.
  const strategy = useMemo(() => createRaceStrategy(raceStrategy), [raceStrategy]);
  const currentKeyRef = useRef(''); // normalized text that is in the input RIGHT NOW
  const abortRef = useRef(null); // controller of the in-flight request
  const onlineRef = useRef(isOnline);
  onlineRef.current = isOnline;

  const listeners = useRef({});
  listeners.current = { onInput, onChange, onSelect, onFocus, onBlur, onRetry };

  const cancelInFlight = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
  }, []);

  const search = useCallback(
    async (raw) => {
      const query = raw.trim();
      const key = normalizeQuery(raw);

      if (abortStale) cancelInFlight(); // OPTIMIZATION only; correctness comes from the strategy

      if (key.length < minQueryLength) {
        strategy.invalidate();
        dispatch({ type: 'RESULTS_CLEARED' });
        return;
      }
      if (!onlineRef.current) {
        strategy.invalidate();
        dispatch({ type: 'OFFLINE' });
        return;
      }

      const controller = new AbortController();
      abortRef.current = controller;
      const ticket = strategy.begin(key);
      dispatch({ type: 'REQUEST_STARTED' });

      try {
        const { items, nextCursor } = await requestWithPolicy({
          requestAdapter,
          request: { query, limit },
          signal: controller.signal,
          timeoutMs: timeout,
          retries,
          retryBaseMs,
          onRetry: (info) => listeners.current.onRetry?.(info),
        });
        if (!strategy.canRender(ticket, currentKeyRef.current)) return; // stale: drop silently
        dispatch({ type: 'REQUEST_SUCCEEDED', items, nextCursor });
      } catch (error) {
        if (isAbortError(error)) return; // we cancelled it ourselves
        if (!strategy.canRender(ticket, currentKeyRef.current)) return;
        dispatch({ type: 'REQUEST_FAILED', error });
      }
    },
    [requestAdapter, limit, minQueryLength, strategy, abortStale, timeout, retries, retryBaseMs, cancelInFlight],
  );

  const handleInputChange = useCallback(
    (value) => {
      currentKeyRef.current = normalizeQuery(value); // BEFORE search: the guard compares against it
      dispatch({ type: 'INPUT_CHANGED', query: value });
      listeners.current.onInput?.(value);
      listeners.current.onChange?.(value);
      search(value);
    },
    [search],
  );

  const handleSelect = useCallback(
    (item) => {
      const text = item.value ?? item.text;
      strategy.invalidate(); // anything still in flight belongs to the past
      cancelInFlight();
      currentKeyRef.current = normalizeQuery(text);
      dispatch({ type: 'ITEM_SELECTED', text });
      listeners.current.onChange?.(text);
      listeners.current.onSelect?.(item);
    },
    [strategy, cancelInFlight],
  );

  const open = useCallback(() => {
    dispatch({ type: 'OPENED' });
    listeners.current.onFocus?.();
  }, []);
  const close = useCallback(() => dispatch({ type: 'CLOSED' }), []);
  const notifyBlur = useCallback(() => listeners.current.onBlur?.(), []);

  // Back online: automatically retry the query the user is waiting on.
  useEffect(() => {
    if (isOnline && state.status === 'offline') search(state.query);
  }, [isOnline, state.status, state.query, search]);

  useEffect(() => cancelInFlight, [cancelInFlight]); // abort on unmount

  return { ...state, isOnline, handleInputChange, handleSelect, open, close, notifyBlur };
}