/**
 * RESULTS UI (POPUP): renders what the controller gives it and reports
 * which result the user picked.
 */
export default function ResultsPopup({ results, status, onSelect }) {
  return (
    // onMouseDown: keep focus in the input while the user clicks inside the
    // popup, so the input never blurs (and closes the popup) mid-click.
    // tabIndex=-1: Chrome makes scrollable containers keyboard-focusable;
    // without this, Tab would land on the popup <div> instead of leaving.
    <div className="ac__popup" tabIndex={-1} onMouseDown={(event) => event.preventDefault()}>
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
            <li key={item.id} className="ac__option" onClick={() => onSelect(item)}>
              {item.text}
              {item.subtitle && <span className="ac__subtitle">{item.subtitle}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
