import { useAutocompleteController } from '../../hooks/useAutocompleteController.js';
import AutocompleteInput from './AutocompleteInput.jsx';
import ResultsPopup from './ResultsPopup.jsx';
import './Autocomplete.css';

/**
 * Public component. Composes the pieces from the article's architecture:
 *   Input field UI  <->  Controller  <->  Results UI (popup)
 * (The Cache box joins the diagram in Part 4.)
 *
 * It is generic: the host site injects the backend via `getSuggestions`.
 */
export default function Autocomplete({ getSuggestions, limit, onSelect, placeholder = 'Search…' }) {
  const controller = useAutocompleteController({ getSuggestions, limit, onSelect });

  // Close only when focus leaves the WHOLE component, not just the input.
  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) controller.close();
  };

  const showPopup = controller.isOpen && controller.status !== 'idle';

  return (
    <div className="ac" onBlur={handleBlur}>
      <AutocompleteInput
        value={controller.query}
        onChange={controller.handleInputChange}
        onFocus={controller.open}
        placeholder={placeholder}
      />
      {showPopup && (
        <ResultsPopup
          results={controller.results}
          status={controller.status}
          onSelect={controller.handleSelect}
        />
      )}
    </div>
  );
}
