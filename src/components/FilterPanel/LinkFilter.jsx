import { t } from '../../i18n/index.js';

const options = [
  { value: '', label: t('all') },
  { value: 'yes', label: t('yes') },
  { value: 'no', label: t('no') },
];

export default function LinkFilter({ value, onChange }) {
  return (
    <div className="filter-field" role="group" aria-labelledby="link-filter-label">
      <span className="filter-label" id="link-filter-label">
        {t('hasServiceLink')}
      </span>
      <div className="segmented-control">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
