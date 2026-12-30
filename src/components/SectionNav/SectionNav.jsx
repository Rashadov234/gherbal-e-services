import { t } from '../../i18n/index.js';
import Icon from '../Icon/Icon.jsx';
import './SectionNav.css';

const sections = [
  { href: '#administrations', label: t('navAdministrations'), icon: 'grid' },
  { href: '#months', label: t('navMonths'), icon: 'calendar' },
  { href: '#services', label: t('navServices'), icon: 'list' },
];

/** Shortcuts to the sections of the page. */
export default function SectionNav() {
  return (
    <nav className="section-nav container">
      {sections.map(({ href, label, icon }) => (
        <a key={href} href={href}>
          <span className="section-nav-label">{label}</span>
          <span className="section-nav-icon">
            <Icon name={icon} />
          </span>
        </a>
      ))}
    </nav>
  );
}
