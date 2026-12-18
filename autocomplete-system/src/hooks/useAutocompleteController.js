import { useCallback, useReducer, useRef, useState } from 'react';
import { autocompleteReducer, initialState } from '../state /autocompleteReducer';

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
export function useAutocompleteController({ 
  requestAdapter, 
  limit = 8, 
  minQueryLength = 1, 
  onInput,
  onChange,
  onSelect,
  onFocus,
  onBlur, }) {

  const [state, dispatch] = useReducer(autocompleteReducer, initialState);

  const listeners = useRef({});
  listeners.current = { onInput, onChange, onSelect, onFocus, onBlur };

  const search = useCallback(
    async (value) => {
      const query = value.trim();
      console.log(query.length);
      if (query.length < minQueryLength) {
        dispatch({ type: 'RESULTS_CLEARED' });
        return;
      }
      dispatch({ type: 'REQUEST_STARTED' });
      try {
        const { items, nextCursor } = await requestAdapter({ query, limit });
        dispatch({ type: 'REQUEST_SUCCEEDED', items, nextCursor });
      } catch (error) {
        dispatch({ type: 'REQUEST_FAILED', error });
      }
    },
    [requestAdapter, limit, minQueryLength],
  );

  const handleInputChange = useCallback(
    (value) => {
      dispatch({ type: 'INPUT_CHANGED', query: value });
      listeners.current.onInput?.(value);
      listeners.current.onChange?.(value);
      search(value);
    },
    [search],
  );

  const handleSelect = useCallback((item) => {
    const text = item.value ?? item.text; // contract: commit `value`, else `text`
    dispatch({ type: 'ITEM_SELECTED', text });
    listeners.current.onChange?.(text);
    listeners.current.onSelect?.(item);
  }, []);

  const open = useCallback(() => {
    dispatch({ type: 'OPENED' });
    listeners.current.onFocus?.();
  }, []);

  const close = useCallback(() => {
    dispatch({ type: 'CLOSED' });
  }, []);

  const notifyBlur = useCallback(() => listeners.current.onBlur?.(), []);
  return { ...state, handleInputChange, handleSelect, open, close, notifyBlur };
}
