/** Default row content: optional image + text + optional subtitle (mixed result types). */
export default function DefaultOption({ item, classNames = {} }) {
  return (
    <>
      {item.image && (
        <img className="ac__thumb" src={item.image} alt="" width="36" height="36" loading="lazy" decoding="async" />
      )}
      <span className="ac__option-body">
        <span className="ac__option-text">{item.text}</span>
        {item.subtitle && <span className={classNames.subtitle ?? 'ac__subtitle'}>{item.subtitle}</span>}
      </span>
    </>
  );
}