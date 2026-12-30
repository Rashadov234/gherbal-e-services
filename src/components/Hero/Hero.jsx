import { t } from '../../i18n/index.js';
import { formatDate } from '../../utils/format.js';
import { getSummary } from '../../utils/statistics.js';
import AnimatedNumber from '../AnimatedNumber/AnimatedNumber.jsx';
import SummaryCard from './SummaryCard.jsx';
import './Hero.css';

/** The page title and the four summary numbers, which follow the filters. */
export default function Hero({ services }) {
  const { serviceCount, administrationCount, workingLinkCount, latestLaunchDate } =
    getSummary(services);

  return (
    <header className="hero">
      <div className="hero-layout container">
        <h1>{t('pageTitle')}</h1>

        <dl className="summary-cards">
          <SummaryCard label={t('totalServices')} accentColor="var(--color-teal)">
            <AnimatedNumber value={serviceCount} />
          </SummaryCard>
          <SummaryCard label={t('totalAdministrations')} accentColor="var(--color-red)">
            <AnimatedNumber value={administrationCount} />
          </SummaryCard>
          <SummaryCard label={t('servicesWithWorkingLink')} accentColor="var(--color-violet)">
            <AnimatedNumber value={workingLinkCount} />
          </SummaryCard>
          <SummaryCard label={t('mostRecentLaunch')} accentColor="var(--color-gold)" isDate>
            {latestLaunchDate ? formatDate(latestLaunchDate) : '–'}
          </SummaryCard>
        </dl>
      </div>
    </header>
  );
}
