import { t } from '../../i18n/index.js';

export default function DateFilter({ fromDate, toDate, onChange }) {
  const isActive = Boolean(fromDate || toDate);

  return (
    <div className="filter-field" role="group" aria-labelledby="date-filter-label">
      <span className="filter-label" id="date-filter-label">
        {t('launchDate')}
      </span>
      <div className={`date-range ${isActive ? 'is-active' : ''}`}>
        <label>
          <small>{t('fromDate')}</small>
          <input
            type="date"
            value={fromDate}
            onChange={(event) => onChange({ fromDate: event.target.value })}
          />
        </label>
        <label>
          <small>{t('toDate')}</small>
          <input
            type="date"
            value={toDate}
            onChange={(event) => onChange({ toDate: event.target.value })}
          />
        </label>
      </div>
    </div>
  );
}
