import { searchSuggestions, t } from '../../i18n/index.js';

export default function SearchBar({ query, onQueryChange, onSubmit, onSuggestionSelect }) {
  function handleSubmit(event) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <>
      <form className="search-bar" role="search" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="search">
          {t('searchButton')}
        </label>
        <input
          id="search"
          type="search"
          autoComplete="off"
          placeholder={t('searchPlaceholder')}
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
        <button className="primary-button">{t('searchButton')}</button>
      </form>

      <div className="search-suggestions">
        <span>{t('trySuggestions')}</span>
        {searchSuggestions.map((suggestion) => (
          <button key={suggestion} type="button" onClick={() => onSuggestionSelect(suggestion)}>
            {suggestion}
          </button>
        ))}
      </div>
    </>
  );
}
