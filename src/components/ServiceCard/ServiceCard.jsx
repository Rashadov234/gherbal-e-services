import { getServiceCardId } from '../../hooks/useServiceCards.js';
import { localize } from '../../i18n/index.js';
import Icon from '../Icon/Icon.jsx';
import ServiceDetails from './ServiceDetails.jsx';
import './ServiceCard.css';

/** A service: its logo and name, with a drop-down for the details. */
export default function ServiceCard({ service, isOpen, isHighlighted, onToggle }) {
  const detailsId = `service-details-${service.id}`;
  const className = ['service-card', isOpen && 'is-open', isHighlighted && 'is-highlighted']
    .filter(Boolean)
    .join(' ');

  return (
    <li className={className} id={getServiceCardId(service.id)} data-slide-id={service.id}>
      <h3>
        <button
          type="button"
          className="service-card-toggle"
          aria-expanded={isOpen}
          aria-controls={detailsId}
          onClick={onToggle}
        >
          <span className="service-logos">
            {service.administrations.map(({ id, logo }) => (
              <span key={id} className="service-logo">
                <img src={logo} alt="" />
              </span>
            ))}
          </span>
          <span className="service-name">
            <span>{localize(service.name)}</span>
          </span>
          <span className="service-card-arrow">
            <Icon name="arrowDown" strokeWidth={3} />
          </span>
        </button>
      </h3>

      <div className="service-details" id={detailsId}>
        <div className="service-details-clip">
          <ServiceDetails service={service} />
        </div>
      </div>
    </li>
  );
}
