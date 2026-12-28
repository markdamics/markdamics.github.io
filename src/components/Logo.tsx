/** The [•] mark. It opens and closes once when the page loads. */
export function Logo() {
  return (
    <svg className="logo" width="44" height="22" viewBox="0 0 44 22" aria-hidden="true">
      <path className="logo__left" d="M16 1H9v20h7" />
      <path className="logo__right" d="M28 1h7v20h-7" />
      <circle className="logo__dot" cx="22" cy="11" r="2.5" />
    </svg>
  );
}
