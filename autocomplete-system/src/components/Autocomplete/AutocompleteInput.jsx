/**
 * INPUT FIELD UI: a controlled input. It only reports what the user typed;
 * it never fetches, filters or decides anything.
 */
export default function AutocompleteInput({ value, onChange, onFocus, placeholder, ...rest }) {
  return (
    <input
      className="ac__input"
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value)}
      onFocus={onFocus}
      autoComplete="off"
      spellCheck={false}
      {...rest}
    />
  );
}
