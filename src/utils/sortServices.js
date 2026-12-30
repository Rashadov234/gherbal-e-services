import { LANGUAGE } from '../config.js';
import { localize } from '../i18n/index.js';

export const SORT_ORDERS = {
  NEWEST: 'newest',
  OLDEST: 'oldest',
  ADMINISTRATION: 'administration',
  SERVICE: 'service',
};

const { compare: compareText } = new Intl.Collator(LANGUAGE, {
  numeric: true,
  ignorePunctuation: true,
});

function getAdministrationNames(service) {
  return service.administrations.map(({ name }) => localize(name)).join(' / ');
}

/** Undated services always come last, whichever the direction. */
function compareDates(a, b, newestFirst) {
  if (a.launchDate === b.launchDate) return 0;
  if (!a.launchDate) return 1;
  if (!b.launchDate) return -1;
  const oldestFirstResult = a.launchDate < b.launchDate ? -1 : 1;
  return newestFirst ? -oldestFirstResult : oldestFirstResult;
}

const comparators = {
  [SORT_ORDERS.NEWEST]: (a, b) => compareDates(a, b, true),
  [SORT_ORDERS.OLDEST]: (a, b) => compareDates(a, b, false),
  [SORT_ORDERS.ADMINISTRATION]: (a, b) =>
    compareText(getAdministrationNames(a), getAdministrationNames(b)),
  [SORT_ORDERS.SERVICE]: (a, b) => compareText(localize(a.name), localize(b.name)),
};

/** Returns a sorted copy. Ties keep the order of the source data. */
export function sortServices(services, sortOrder) {
  const compare = comparators[sortOrder];
  return [...services].sort((a, b) => compare(a, b) || a.id - b.id);
}
