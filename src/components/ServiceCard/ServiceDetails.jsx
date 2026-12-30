import { localize, t } from '../../i18n/index.js';
import { formatDate, getHostName } from '../../utils/format.js';

/** Uses the link's own label, or the site name when a service has several links. */
function getLinkLabel(link, linkCount) {
  if (link.label) return localize(link.label);
  return linkCount > 1 ? getHostName(link.url) : null;
}

export default function ServiceDetails({ service }) {
  const { administrations, launchDate, links, isLinkBroken, accessChannels, notes, sources } =
    service;

  return (
    <div className="service-details-content">
      {administrations.map(({ id, name }) => (
        <div key={id} className="service-administration">
          {localize(name)}
        </div>
      ))}

      <span className={`service-date ${launchDate ? '' : 'is-missing'}`}>
        {launchDate ? formatDate(launchDate) : t('noDate')}
      </span>

      {accessChannels && (
        <p>
          <b>{t('availableThrough')}:</b>
          {'\n'}
          {localize(accessChannels)}
        </p>
      )}
      {notes && (
        <p>
          <b>{t('notes')}:</b> {localize(notes)}
        </p>
      )}

      <div className="service-actions">
        {links.map((link) => {
          const label = getLinkLabel(link, links.length);
          return (
            <a
              key={link.url}
              className="primary-button"
              href={link.url}
              target="_blank"
              rel="noopener"
            >
              {t('goToService')}
              {label && <small>{label}</small>}
            </a>
          );
        })}
        {links.length === 0 && <span className="link-status">{t('noServiceLink')}</span>}
        {isLinkBroken && <span className="link-status is-broken">{t('linkBroken')}</span>}

        {sources.map(({ url }) => (
          <span key={url}>
            {t('newsSource')}:{' '}
            <a href={url} target="_blank" rel="noopener">
              <bdi>{getHostName(url)}</bdi>
            </a>
          </span>
        ))}
      </div>
    </div>
  );
}
