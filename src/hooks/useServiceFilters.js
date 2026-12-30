import { useMemo, useState } from 'react';
import { EMPTY_FILTERS, filterServices } from '../utils/filterServices.js';
import { SORT_ORDERS, sortServices } from '../utils/sortServices.js';
import { countByAdministration } from '../utils/statistics.js';

/** Holds the filters and the sort order, and works out which services to show. */
export function useServiceFilters() {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [sortOrder, setSortOrder] = useState(SORT_ORDERS.NEWEST);

  const visibleServices = useMemo(
    () => sortServices(filterServices(filters), sortOrder),
    [filters, sortOrder],
  );

  // Ignores the administration filter, so the other administrations stay available to add.
  const administrationCounts = useMemo(
    () => countByAdministration(filterServices({ ...filters, administrationIds: [] })),
    [filters],
  );

  /** Changes some filters and keeps the rest: updateFilters({ query: 'tax' }). */
  function updateFilters(changes) {
    setFilters((current) => ({ ...current, ...changes }));
  }

  function toggleAdministration(id) {
    setFilters((current) => {
      const isSelected = current.administrationIds.includes(id);
      const administrationIds = isSelected
        ? current.administrationIds.filter((selectedId) => selectedId !== id)
        : [...current.administrationIds, id];
      return { ...current, administrationIds };
    });
  }

  function clearFilters() {
    setFilters(EMPTY_FILTERS);
  }

  return {
    filters,
    updateFilters,
    toggleAdministration,
    clearFilters,
    sortOrder,
    setSortOrder,
    visibleServices,
    administrationCounts,
  };
}
