import { useAutocompleteController } from '../../hooks/useAutocompleteController.js';
import { themeToStyle } from '../../utils/theme.js';
import { cx } from '../../utils/cx.js';
import AutocompleteInput from './AutocompleteInput.jsx';
import ResultsPopup from './ResultsPopup.jsx';
import './Autocomplete.css';

/**
 * Public component: Input UI <-> Controller <-> Results UI.
 *
 * Customization (three approaches, see the lesson):
 *   theme        object of design tokens          (easiest, least flexible)
 *   classNames   your CSS classes per sub-part    (flexible styling)
 *   renderOption you render the row content       (most flexible, most work)
 */
export default function Autocomplete({
  requestAdapter,
  limit,
  minQueryLength,
  raceStrategy,
  abortStale,
  timeout,
  retries,
  retryBaseMs,
  onRetry,
  onInput,
  onChange,
  onSelect,
  onFocus,
  onBlur,
  theme,
  classNames = {},
  renderOption,
  placeholder = 'Search…',
}) {
  const c = useAutocompleteController({
     requestAdapter, limit, minQueryLength, raceStrategy, abortStale, timeout, retries, retryBaseMs, onRetry,
     onInput, onChange, onSelect, onFocus, onBlur,
  });

  // Close only when focus leaves the WHOLE component.
  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      c.close();
      c.notifyBlur();
    }
  };

  const showPopup = c.isOpen && c.status !== 'idle';

  return (
    <div className={cx('ac', classNames.root)} style={themeToStyle(theme)} onBlur={handleBlur}>
      <AutocompleteInput
        className={classNames.input}
        value={c.query}
        onChange={c.handleInputChange}
        onFocus={c.open}
        placeholder={placeholder}
      />
      {showPopup && (
        <ResultsPopup
          results={c.results}
          status={c.status}
          query={c.query}
          onSelect={c.handleSelect}
          classNames={classNames}
          renderOption={renderOption}
        />
      )}
    </div>
  );
}