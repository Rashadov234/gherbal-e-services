import { getAdministration } from '../../data/index.js';
import { localize, t } from '../../i18n/index.js';
import { formatDate } from '../../utils/format.js';
import Icon from '../Icon/Icon.jsx';

/** The strip under the filters: one removable chip per active filter. Hidden when there is none. */
export default function ActiveFilters({
  filters,
  onFiltersChange,
  onAdministrationToggle,
  onClear,
}) {
  const { administrationIds, fromDate, toDate, hasLink } = filters;
  const query = filters.query.trim();
  const chips = [];

  if (query) {
    chips.push({
      key: 'query',
      label: `${t('searchFilter')}: ${query}`,
      onRemove: () => onFiltersChange({ query: '' }),
    });
  }
  administrationIds.forEach((id) => {
    chips.push({
      key: id,
      label: localize(getAdministration(id).name),
      onRemove: () => onAdministrationToggle(id),
    });
  });
  if (fromDate) {
    chips.push({
      key: 'fromDate',
      label: `${t('fromDate')}: ${formatDate(fromDate)}`,
      onRemove: () => onFiltersChange({ fromDate: '' }),
    });
  }
  if (toDate) {
    chips.push({
      key: 'toDate',
      label: `${t('toDate')}: ${formatDate(toDate)}`,
      onRemove: () => onFiltersChange({ toDate: '' }),
    });
  }
  if (hasLink) {
    chips.push({
      key: 'hasLink',
      label: `${t('hasServiceLink').replace('؟', '')}: ${t(hasLink)}`,
      onRemove: () => onFiltersChange({ hasLink: '' }),
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="active-filters">
      <div className="filter-chips">
        {chips.map(({ key, label, onRemove }) => (
          <button
            key={key}
            type="button"
            className="filter-chip"
            aria-label={`${t('removeFilter')}: ${label}`}
            onClick={onRemove}
          >
            {label}
            <Icon name="close" strokeWidth={4.4} />
          </button>
        ))}
      </div>
      <button type="button" className="clear-button" onClick={onClear}>
        {t('clearAll')}
      </button>
      {(fromDate || toDate) && <p className="muted-text">{t('undatedHidden')}</p>}
    </div>
  );
}
