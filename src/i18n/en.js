/** Interface texts in English. Every key must exist in both en.js and ar.js. */
export default {
  // Header and shortcuts
  pageTitle: 'Government e‑services in Lebanon',
  totalServices: 'Total services',
  totalAdministrations: 'Administrations',
  servicesWithWorkingLink: 'Services with a working link',
  mostRecentLaunch: 'Most recent launch',
  navAdministrations: 'Administrations',
  navMonths: 'By month',
  navServices: 'All services',
  otherLanguage: 'العربية',

  // Search and filter
  filtersTitle: 'Search and filter',
  serviceCount: '{shown} of {total} services',
  searchButton: 'Search',
  searchPlaceholder: 'Search a service or administration, e.g. tax',
  trySuggestions: 'Try:',
  administration: 'Administration',
  allAdministrations: 'All administrations',
  administrationsSelected: '{count} administrations selected',
  launchDate: 'Launch date',
  fromDate: 'From date',
  toDate: 'To date',
  hasServiceLink: 'Has a service link',
  all: 'All',
  yes: 'Yes',
  no: 'No',
  searchFilter: 'Search',
  removeFilter: 'Remove filter',
  clearAll: 'Clear all',
  undatedHidden: 'Undated services are hidden while a date is set.',

  // Services by administration
  administrationsTitle: 'Services by administration',
  administrationsHelp:
    'Select an administration to filter the list. A joint service counts for each administration involved.',

  // Services by month
  monthsTitle: 'Services by month, {year}',
  monthsHelp:
    'Each paper is a service: click one to go to its card. Blue: the month with the most services.',
  notInChart: 'Not in the chart: {count} undated',
  outsideYear: ', {count} dated outside {year}',

  // Service list
  servicesTitle: 'Services',
  sortBy: 'Sort by',
  sortNewest: 'Newest first',
  sortOldest: 'Oldest first',
  sortService: 'Service',
  exportCsv: 'Export to CSV',
  noResults: 'No services match these filters. Try another word or clear the filters.',
  noDate: 'NA',
  availableThrough: 'Service available through',
  notes: 'Notes',
  goToService: 'Go to service',
  noServiceLink: 'No service link',
  linkBroken: 'Link reported as not working',
  newsSource: 'News source',

  searchSuggestions: ['eSIM', 'tax', 'passport', 'residency', 'license', 'social security'],

  monthNames: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],

  // Column titles of the exported CSV file
  csvHeaders: [
    'Administration (Arabic)',
    'Administration (English)',
    'Service (Arabic)',
    'Service (English)',
    'Date',
    'Service link',
    'News source',
    'Notes (Arabic)',
    'Notes (English)',
  ],
};
