import { cx } from '../../utils/cx.js';

/** INPUT FIELD UI: a controlled input. Reports typing; never fetches or decides. */
export default function AutocompleteInput({ value, onChange, onFocus, placeholder, className, ...rest }) {
  return (
    <input
      className={cx('ac__input', className)}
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