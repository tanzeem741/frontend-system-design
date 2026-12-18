import { cx } from '../../utils/cx.js';
import DefaultOption from './DefaultOption.jsx';

/**
 * RESULTS UI (POPUP). Renders what the controller gives it.
 *
 * APPROACH C (render callback): `renderOption(item, { query })` supplies the
 * row CONTENT. The component keeps ownership of the <li> wrapper (key, click
 * handling, and from Part 7 the ARIA role), so a consumer's markup cannot
 * break behaviour or accessibility.
 */
export default function  ResultsPopup({ results, status, query, onSelect, classNames = {}, renderOption }) {
  return (
    // mousedown preventDefault: keep focus in the input while clicking inside.
    // tabIndex -1: Chrome makes scrollable containers tabbable; opt out.
    <div className={cx('ac__popup', classNames.popup)} tabIndex={-1} onMouseDown={(e) => e.preventDefault()}>
      {status === 'loading' && <div className={cx('ac__status', classNames.status)}>Searching…</div>}
      {status === 'offline' && (
        <div className={cx('ac__status', classNames.status)}>You're offline. Suggestions will load when you reconnect.</div>
      )}
      {status === 'error' && (
        <div className={cx('ac__status ac__status--error', classNames.status)}>Couldn't load suggestions.</div>
      )}
      {status === 'success' && results.length === 0 && (
        <div className={cx('ac__status', classNames.status)}>No results found</div>
      )}

      {results.length > 0 && (
        <ul className={cx('ac__list', classNames.list)}>
          {results.map((item) => (
            <li key={item.id} className={cx('ac__option', classNames.option)} onClick={() => onSelect(item)}>
              {renderOption ? renderOption(item, { query }) : <DefaultOption item={item} classNames={classNames} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}