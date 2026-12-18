import Autocomplete from '../Autocomplete/Autocomplete.jsx';

/* ---- APPROACH A: theme object ------------------------------------------ */
export function ThemedExample({ requestAdapter }) {
  const theme = {
    textSize: '1.05rem',
    textColor: '#2a1a4a',
    backgroundColor: '#fbf7ff',
    borderColor: '#b79be6',
    accentColor: '#7c3aed',
    activeBackground: '#efe5ff',
    borderRadius: '0px',
  };
  return <Autocomplete requestAdapter={requestAdapter} theme={theme} placeholder="Themed search…" />;
}

/* ---- APPROACH B: class names ------------------------------------------- */
// The consumer's own CSS (below, in demo.css) targets these classes.
export function ClassNamesExample({ requestAdapter }) {
  const classNames = {
    root: 'my-search',
    input: 'my-search__input',
    popup: 'my-search__popup',
    option: 'my-search__option',
    subtitle: 'my-search__subtitle',
  };
  return <Autocomplete requestAdapter={requestAdapter} classNames={classNames} placeholder="Class-named search…" />;
}

/* ---- APPROACH C: render callback --------------------------------------- */
const ICON = { person: '👤', location: '📍', product: '🛍️', search: '🔎', organization: '🏢' };

export function RenderCallbackExample({ requestAdapter }) {
  // The consumer controls ALL row content. They never render the <li>.
  const renderOption = (item) => (
    <span className="rc-row">
      <span className="rc-row__icon" aria-hidden="true">{ICON[item.type] ?? '•'}</span>
      <span className="rc-row__main">
        <strong>{item.text}</strong>
        <small>{item.type}{item.subtitle ? ` · ${item.subtitle}` : ''}</small>
      </span>
    </span>
  );
  return <Autocomplete requestAdapter={requestAdapter} renderOption={renderOption} placeholder="Render-callback search…" />;
}