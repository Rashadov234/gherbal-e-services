import { searchSynonyms } from '../data/searchSynonyms.js';

/** Lowercases the text and removes Arabic diacritics and spelling variants. */
export function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u0640]/g, '') // diacritics and tatweel
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Drops the Arabic article "ال" and the final "ه", so that ضريبة also finds ضريبي. */
function stem(word) {
  let result = word;
  if (/^ال.{3,}/.test(result)) result = result.slice(2);
  if (/^[\u0600-\u06FF]{3,}ه$/.test(result)) result = result.slice(0, -1);
  return result;
}

const synonymGroups = searchSynonyms.map((group) => group.map((word) => stem(normalize(word))));

/**
 * Splits a query into words, each with the list of spellings that count as a match.
 * 'my tax' becomes [['my'], ['tax', 'tax', 'taxes', ...]].
 */
export function parseSearchQuery(query) {
  const text = normalize(query);
  if (!text) return [];

  return text.split(' ').map((word) => {
    const stemmed = stem(word);
    const synonyms = synonymGroups.filter((group) => group.includes(stemmed)).flat();
    return [stemmed, ...synonyms];
  });
}

/** True when every word of the query (or one of its synonyms) appears in the text. */
export function matchesSearch(normalizedText, parsedQuery) {
  return parsedQuery.every((spellings) =>
    spellings.some((spelling) => normalizedText.includes(spelling)),
  );
}
