/** Languages of the interface. Each one has its own address: /en/ and /ar/. */
export const LANGUAGES = ['en', 'ar'];

/**
 * The language of the page, read from the first part of the address (/ar/ or /en/).
 * Any other address is sent to the language of the visitor's browser, or English.
 */
export const LANGUAGE = readLanguage();

function readLanguage() {
  const [, first] = window.location.pathname.split('/');
  if (LANGUAGES.includes(first)) return first;

  const preferred = navigator.language?.startsWith('ar') ? 'ar' : 'en';
  const { search, hash } = window.location;
  window.history.replaceState(null, '', `/${preferred}/${search}${hash}`);
  return preferred;
}

/** The address of this page in another language, keeping the section it points to. */
export function languageUrl(language) {
  return `/${language}/${window.location.hash}`;
}

/** The year shown in the "Services by month" chart. */
export const CHART_YEAR = 2026;
