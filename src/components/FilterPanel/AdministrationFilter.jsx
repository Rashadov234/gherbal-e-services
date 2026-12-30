import { useEffect, useRef } from 'react';
import { LANGUAGE } from '../../config.js';
import { administrations, getAdministration } from '../../data/index.js';
import { localize, t } from '../../i18n/index.js';

const { compare: compareText } = new Intl.Collator(LANGUAGE);

const alphabeticalAdministrations = [...administrations].sort((a, b) =>
  compareText(localize(a.name), localize(b.name)),
);

function getSelectionLabel(selectedIds) {
  if (selectedIds.length === 0) return t('allAdministrations');
  if (selectedIds.length === 1) return localize(getAdministration(selectedIds[0]).name);
  return t('administrationsSelected', { count: selectedIds.length });
}

/** A drop-down list with one checkbox per administration. */
export default function AdministrationFilter({ selectedIds, onToggle }) {
  const dropdownRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    function closeOnOutsideClick(event) {
      if (!dropdownRef.current.contains(event.target)) dropdownRef.current.open = false;
    }
    document.addEventListener('click', closeOnOutsideClick);
    return () => document.removeEventListener('click', closeOnOutsideClick);
  }, []);

  function closeOnEscape(event) {
    if (event.key !== 'Escape') return;
    dropdownRef.current.open = false;
    toggleRef.current.focus();
  }

  return (
    <div className="filter-field">
      <span className="filter-label">{t('administration')}</span>
      <details className="dropdown" ref={dropdownRef} onKeyDown={closeOnEscape}>
        <summary
          className={`dropdown-toggle ${selectedIds.length > 0 ? 'is-active' : ''}`}
          ref={toggleRef}
        >
          <span>{getSelectionLabel(selectedIds)}</span>
        </summary>
        <div className="dropdown-menu">
          {alphabeticalAdministrations.map(({ id, name }) => (
            <label key={id}>
              <input
                type="checkbox"
                checked={selectedIds.includes(id)}
                onChange={() => onToggle(id)}
              />
              {localize(name)}
            </label>
          ))}
        </div>
      </details>
    </div>
  );
}
