/**
 * The CONTRACT between the component and the outside world (article: "Interface
 * definition"). Nothing here runs; it documents the shapes the code relies on.
 *
 * @typedef {Object} Result
 * @property {string} id          Stable, unique. Used for React keys and (Part 7) ARIA ids.
 * @property {string} text        Visible label.
 * @property {string} [value]     Committed to the input on selection. Falls back to `text`.
 * @property {string} [type]      Free-form category (person, product, ...).
 * @property {string} [subtitle]  Extension field (consumers may add any extra fields).
 * @property {string} [image]     Extension field (URL or data URI).
 *
 * @typedef {Object} SuggestionsResponse
 * @property {Result[]} items
 * @property {string} [nextCursor]  Opaque continuation token (preferred over page numbers).
 *
 * REQUEST ADAPTER: the only thing the component knows about the backend.
 * @callback RequestAdapter
 * @param {{ query: string, limit: number, cursor?: string, signal?: AbortSignal }} request
 * @returns {Promise<SuggestionsResponse>}
 *
 * BASIC OPTIONS:    requestAdapter, limit, onInput/onChange/onSelect/onFocus/onBlur,
 *                   theme | classNames | renderOption (3 customization approaches)
 * ADVANCED OPTIONS: minQueryLength (Part 2) · timeout, retries (Part 3) ·
 *                   cache, source, initialResults (Part 4) · debounceMs (Part 5)
 */
export {};