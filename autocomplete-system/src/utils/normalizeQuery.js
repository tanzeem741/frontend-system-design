/**
 * The QUERY KEY. Equivalent inputs must map to one key: "  Face  ", "face",
 * "FACE" and "face" (composed/decomposed unicode) all mean the same search.
 */
export function normalizeQuery(query = '') {
  return query.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ');
}