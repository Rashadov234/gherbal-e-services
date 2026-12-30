import { services } from '../../data/index.js';
import { t } from '../../i18n/index.js';
import ActiveFilters from './ActiveFilters.jsx';
import AdministrationFilter from './AdministrationFilter.jsx';
import DateFilter from './DateFilter.jsx';
import LinkFilter from './LinkFilter.jsx';
import SearchBar from './SearchBar.jsx';
import './FilterPanel.css';

/** The "Search and filter" section. */
export default function FilterPanel({
  filters,
  visibleCount,
  onFiltersChange,
  onAdministrationToggle,
  onClear,
  onSearchSubmit,
  onSuggestionSelect,
}) {
  return (
    <section className="panel">
      <div className="filter-header">
        <h2>{t('filtersTitle')}</h2>
        <strong role="status">
          {t('serviceCount', { shown: visibleCount, total: services.length })}
        </strong>
      </div>

      <SearchBar
        query={filters.query}
        onQueryChange={(query) => onFiltersChange({ query })}
        onSubmit={onSearchSubmit}
        onSuggestionSelect={onSuggestionSelect}
      />

      <div className="filter-fields">
        <AdministrationFilter
          selectedIds={filters.administrationIds}
          onToggle={onAdministrationToggle}
        />
        <DateFilter
          fromDate={filters.fromDate}
          toDate={filters.toDate}
          onChange={onFiltersChange}
        />
        <LinkFilter value={filters.hasLink} onChange={(hasLink) => onFiltersChange({ hasLink })} />
      </div>

      <ActiveFilters
        filters={filters}
        onFiltersChange={onFiltersChange}
        onAdministrationToggle={onAdministrationToggle}
        onClear={onClear}
      />
    </section>
  );
}
