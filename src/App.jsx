import { useRef } from 'react';
import { flushSync } from 'react-dom';
import AdministrationGrid from './components/AdministrationGrid/AdministrationGrid.jsx';
import FilterPanel from './components/FilterPanel/FilterPanel.jsx';
import Hero from './components/Hero/Hero.jsx';
import MonthChart from './components/MonthChart/MonthChart.jsx';
import SectionNav from './components/SectionNav/SectionNav.jsx';
import ServiceList from './components/ServiceList/ServiceList.jsx';
import { useServiceCards } from './hooks/useServiceCards.js';
import { useServiceFilters } from './hooks/useServiceFilters.js';
import { LANGUAGE, languageUrl } from './config.js';
import { t } from './i18n/index.js';

const otherLanguage = LANGUAGE === 'ar' ? 'en' : 'ar';

export default function App() {
  const {
    filters,
    updateFilters,
    toggleAdministration,
    clearFilters,
    sortOrder,
    setSortOrder,
    visibleServices,
    administrationCounts,
  } = useServiceFilters();
  const { openIds, highlightedId, toggleCard, revealCard } = useServiceCards();
  const resultsRef = useRef(null);

  function handleSearchSubmit() {
    resultsRef.current.focus({ preventScroll: true });
    resultsRef.current.scrollIntoView();
  }

  function handleSuggestionSelect(query) {
    // Update the page first: filtering changes its height, and so where the results are.
    flushSync(() => updateFilters({ query }));
    resultsRef.current.scrollIntoView();
  }

  return (
    <>
      <div className="top-bar">
        <div className="container top-bar-content">
          <a
            className="language-link"
            href={languageUrl(otherLanguage)}
            hrefLang={otherLanguage}
            lang={otherLanguage}
            onClick={(event) => (event.currentTarget.href = languageUrl(otherLanguage))}
          >
            {t('otherLanguage')}
          </a>
        </div>
      </div>
      <Hero services={visibleServices} />
      <SectionNav />

      <main className="page-content container">
        <FilterPanel
          filters={filters}
          visibleCount={visibleServices.length}
          onFiltersChange={updateFilters}
          onAdministrationToggle={toggleAdministration}
          onClear={clearFilters}
          onSearchSubmit={handleSearchSubmit}
          onSuggestionSelect={handleSuggestionSelect}
        />
        <AdministrationGrid
          administrationCounts={administrationCounts}
          selectedIds={filters.administrationIds}
          onToggle={toggleAdministration}
        />
        <MonthChart services={visibleServices} onServiceSelect={revealCard} />
        <ServiceList
          ref={resultsRef}
          services={visibleServices}
          sortOrder={sortOrder}
          onSortOrderChange={setSortOrder}
          openIds={openIds}
          highlightedId={highlightedId}
          onCardToggle={toggleCard}
        />
      </main>
    </>
  );
}
