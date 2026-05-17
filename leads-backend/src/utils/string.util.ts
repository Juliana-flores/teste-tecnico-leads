/**
 * Normalizes text by removing accents (diacritics), converting to lowercase,
 * trimming spaces, and consolidating double spaces.
 * Essential for fuzzy-matching lead names with corporate QSA records.
 */
export const normalizeText = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');

/**
 * Formats names (typically in ALL CAPS from Receita Federal) into beautiful Title Case,
 * while keeping Portuguese prepositions (de, da, do, dos, das, e) lowercase.
 */
export const toTitleCase = (str: string): string =>
  str
    ? str
        .toLowerCase()
        .split(' ')
        .map(w => (['de', 'da', 'do', 'dos', 'das', 'e'].includes(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
        .join(' ')
    : '';
