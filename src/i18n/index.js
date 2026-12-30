import { LANGUAGE } from '../config.js';
import ar from './ar.js';
import en from './en.js';

const messages = { en, ar }[LANGUAGE];

/**
 * Returns an interface text in the current language.
 * Placeholders are filled from `values`: t('serviceCount', { shown: 8, total: 31 }).
 */
export function t(key, values = {}) {
  return Object.entries(values).reduce(
    (text, [name, value]) => text.replace(`{${name}}`, value),
    messages[key],
  );
}

/** Picks the current language from a data field shaped like { en, ar }. */
export function localize(text) {
  return text ? text[LANGUAGE] : '';
}

export const monthNames = messages.monthNames;
export const searchSuggestions = messages.searchSuggestions;
