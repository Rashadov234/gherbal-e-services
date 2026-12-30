import { monthNames } from '../i18n/index.js';

/** '2026-12-18' becomes '18 December 2026'. */
export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return `${day} ${monthNames[month - 1]} ${year}`;
}

/** 'https://www.undp.org/lebanon' becomes 'undp.org'. */
export function getHostName(url) {
  return new URL(url).hostname.replace(/^www\./, '');
}
