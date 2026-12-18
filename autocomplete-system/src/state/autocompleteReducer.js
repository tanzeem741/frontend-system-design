/**
 * The controller's DATA MODEL as one explicit state machine.
 *
 * status: 'idle' | 'loading' | 'success' | 'error'
 *   - A successful search with zero matches is status 'success' + results [].
 *     "No results" is a normal outcome, not an error.
 */
export const initialState = {
  query: '',
  isOpen: false,
  status: 'idle',
  results: [],
  nextCursor: undefined,
  error: null,
};

export function autocompleteReducer(state, action) {
  switch (action.type) {
    case 'INPUT_CHANGED':
      return { ...state, query: action.query, isOpen: true };
    case 'RESULTS_CLEARED':
      return { ...state, status: 'idle', results: [], nextCursor: undefined, error: null };
    case 'REQUEST_STARTED':
      // results are kept on purpose: the old list stays visible while loading
      return { ...state, status: 'loading', error: null };
    case 'REQUEST_SUCCEEDED':
      return {
        ...state,
        status: 'success',
        results: action.items,
        nextCursor: action.nextCursor,
        error: null,
      };
    case 'REQUEST_FAILED':
      // never show an old list underneath an error message
      return { ...state, status: 'error', results: [], nextCursor: undefined, error: action.error };
    case 'OFFLINE':
      return { ...state, status: 'offline', results: [], nextCursor: undefined, error: null };
    case 'ITEM_SELECTED':
      return { ...initialState, query: action.text, isOpen: false };
    case 'OPENED':
      return state.isOpen ? state : { ...state, isOpen: true };
    case 'CLOSED':
      return state.isOpen ? { ...state, isOpen: false } : state;
    default:
      return state;
  }
}