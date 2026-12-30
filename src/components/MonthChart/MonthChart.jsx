import { useMemo } from 'react';
import { CHART_YEAR } from '../../config.js';
import { localize, monthNames, t } from '../../i18n/index.js';
import { formatDate } from '../../utils/format.js';
import { groupByMonth } from '../../utils/statistics.js';
import SlideTransition from '../SlideTransition/SlideTransition.jsx';
import './MonthChart.css';

/** A column chart built from small papers, one per service. Clicking a paper opens its card. */
export default function MonthChart({ services, onServiceSelect }) {
  const { months, undatedCount, outsideYearCount } = useMemo(
    () => groupByMonth(services),
    [services],
  );
  const highestCount = Math.max(1, ...months.map((month) => month.length));

  const leftOutNote = [
    t('notInChart', { count: undatedCount }),
    outsideYearCount > 0 && t('outsideYear', { count: outsideYearCount, year: CHART_YEAR }),
    '.',
  ];

  return (
    <section
      className="month-section panel"
      id="months"
      style={{ '--accent-color': 'var(--color-gold)' }}
    >
      <h2>{t('monthsTitle', { year: CHART_YEAR })}</h2>
      <p className="muted-text">{t('monthsHelp')}</p>

      <SlideTransition className="month-chart" trigger={services}>
        {months.map((monthServices, index) => (
          <MonthColumn
            key={monthNames[index]}
            monthNumber={index + 1}
            services={monthServices}
            isBusiest={monthServices.length === highestCount}
            onServiceSelect={onServiceSelect}
          />
        ))}
      </SlideTransition>

      <p className="muted-text">{leftOutNote}</p>
    </section>
  );
}

function MonthColumn({ monthNumber, services, isBusiest, onServiceSelect }) {
  const monthName = monthNames[monthNumber - 1];

  return (
    <div
      className={`month-column ${isBusiest ? 'is-busiest' : ''}`}
      title={`${monthName}: ${services.length}`}
    >
      {services.length > 0 && (
        <b>
          <span className="visually-hidden">{monthName}: </span>
          {services.length}
        </b>
      )}
      {services.map((service) => {
        const name = localize(service.name);
        return (
          <button
            key={service.id}
            type="button"
            className="service-paper"
            data-slide-id={service.id}
            title={`${formatDate(service.launchDate)} · ${name}`}
            aria-label={name}
            onClick={() => onServiceSelect(service.id)}
          >
            <img src={service.administrations[0].logo} alt="" />
          </button>
        );
      })}
      <small aria-hidden="true">{monthNumber}</small>
    </div>
  );
}
