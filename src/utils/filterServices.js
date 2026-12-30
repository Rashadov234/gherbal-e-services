import { services } from '../data/index.js';
import { matchesSearch, normalize, parseSearchQuery } from './search.js';

/** Filters with nothing selected. */
export const EMPTY_FILTERS = {
  query: '',
  administrationIds: [],
  fromDate: '', // 'YYYY-MM-DD', or '' for no limit
  toDate: '',
  hasLink: '', // 'yes', 'no', or '' for all
};

/** The text each service is searched in, in both languages, prepared once. */
const searchTextById = new Map(
  services.map((service) => {
    const texts = [service.name, service.notes, ...service.administrations.map(({ name }) => name)];
    const searchText = texts.flatMap((text) => (text ? [text.en, text.ar] : [])).join(' | ');
    return [service.id, normalize(searchText)];
  }),
);

function matchesAdministrations(service, administrationIds) {
  if (administrationIds.length === 0) return true;
  return service.administrations.some(({ id }) => administrationIds.includes(id));
}

/** Undated services never match while a date limit is set. */
function matchesDates(service, fromDate, toDate) {
  if (fromDate && !(service.launchDate && service.launchDate >= fromDate)) return false;
  if (toDate && !(service.launchDate && service.launchDate <= toDate)) return false;
  return true;
}

function matchesLink(service, hasLink) {
  if (!hasLink) return true;
  return service.links.length > 0 === (hasLink === 'yes');
}

export function filterServices({ query, administrationIds, fromDate, toDate, hasLink }) {
  const parsedQuery = parseSearchQuery(query);

  return services.filter(
    (service) =>
      matchesAdministrations(service, administrationIds) &&
      matchesDates(service, fromDate, toDate) &&
      matchesLink(service, hasLink) &&
      matchesSearch(searchTextById.get(service.id), parsedQuery),
  );
}
