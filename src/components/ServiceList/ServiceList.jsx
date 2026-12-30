import { services as allServices } from '../../data/index.js';
import { t } from '../../i18n/index.js';
import { exportServicesToCsv } from '../../utils/exportCsv.js';
import { SORT_ORDERS } from '../../utils/sortServices.js';
import ServiceCard from '../ServiceCard/ServiceCard.jsx';
import SlideTransition from '../SlideTransition/SlideTransition.jsx';
import './ServiceList.css';

const sortOptions = [
  { value: SORT_ORDERS.NEWEST, label: t('sortNewest') },
  { value: SORT_ORDERS.OLDEST, label: t('sortOldest') },
  { value: SORT_ORDERS.ADMINISTRATION, label: t('administration') },
  { value: SORT_ORDERS.SERVICE, label: t('sortService') },
];

/** The service cards, with the sort menu and the CSV export. */
export default function ServiceList({
  ref,
  services,
  sortOrder,
  onSortOrderChange,
  openIds,
  highlightedId,
  onCardToggle,
}) {
  const isEmpty = services.length === 0;

  return (
    <section className="service-section" id="services" ref={ref} tabIndex={-1}>
      <div className="service-list-header">
        <div>
          <h2>{t('servicesTitle')}</h2>
          <p className="muted-text">
            {t('serviceCount', { shown: services.length, total: allServices.length })}
          </p>
        </div>
        <div className="service-list-controls">
          <label htmlFor="sort">{t('sortBy')}</label>
          <select
            id="sort"
            className="pill-button"
            value={sortOrder}
            onChange={(event) => onSortOrderChange(event.target.value)}
          >
            {sortOptions.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="pill-button"
            disabled={isEmpty}
            onClick={() => exportServicesToCsv(services)}
          >
            {t('exportCsv')}
          </button>
        </div>
      </div>

      {isEmpty && <p className="panel">{t('noResults')}</p>}

      <SlideTransition as="ul" className="service-list" trigger={services}>
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            isOpen={openIds.includes(service.id)}
            isHighlighted={service.id === highlightedId}
            onToggle={() => onCardToggle(service.id)}
          />
        ))}
      </SlideTransition>
    </section>
  );
}
