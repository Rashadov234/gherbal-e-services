import { localize, t } from '../../i18n/index.js';
import SlideTransition from '../SlideTransition/SlideTransition.jsx';
import './AdministrationGrid.css';

/** One small mark per service, followed by the number. */
function ServiceMarks({ count }) {
  return (
    <span className="service-marks">
      {Array.from({ length: count }, (_, index) => (
        <i key={index} />
      ))}
      <b>{count}</b>
    </span>
  );
}

/** The wall of logos. Clicking one filters the whole page by that administration. */
export default function AdministrationGrid({ administrationCounts, selectedIds, onToggle }) {
  const hasSelection = selectedIds.length > 0;

  return (
    <section
      className="panel"
      id="administrations"
      style={{ '--accent-color': 'var(--color-violet)' }}
    >
      <h2>{t('administrationsTitle')}</h2>
      <p className="muted-text">{t('administrationsHelp')}</p>

      <SlideTransition
        as="ul"
        className={`administration-grid ${hasSelection ? 'has-selection' : ''}`}
        trigger={administrationCounts}
      >
        {administrationCounts.map(({ administration, count }) => {
          const name = localize(administration.name);
          return (
            <li key={administration.id} data-slide-id={administration.id}>
              <button
                type="button"
                className="administration-tile"
                aria-pressed={selectedIds.includes(administration.id)}
                aria-label={`${name}: ${count}`}
                onClick={() => onToggle(administration.id)}
              >
                <span className="tile-logo">
                  <img src={administration.logo} alt="" />
                </span>
                {name}
                <ServiceMarks count={count} />
              </button>
            </li>
          );
        })}
      </SlideTransition>
    </section>
  );
}
