/**
 * Normalised Levenshtein Distance Name Comparison (Preserved & Upgraded Feature C / Upgrade 6)
 */

import { LevenshteinComparisonResult } from '../../types/document';

function normalizeNameString(name: string): string {
  return (name || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function levenshteinDistance(a: string, b: string): number {
  const s1 = a || '';
  const s2 = b || '';
  const m = s1.length;
  const n = s2.length;

  if (m === 0) return n;
  if (n === 0) return m;

  const prev = new Array<number>(n + 1);
  const curr = new Array<number>(n + 1);

  for (let j = 0; j <= n; j++) prev[j] = j;

  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
      curr[j] = Math.min(
        prev[j] + 1,      // deletion
        curr[j - 1] + 1,  // insertion
        prev[j - 1] + cost // substitution
      );
    }
    for (let j = 0; j <= n; j++) prev[j] = curr[j];
  }

  return prev[n];
}

/**
 * Computes Normalised Levenshtein Distance in [0, 1] and similarity score in [0, 1].
 * normalizedDistance = distance / max(len(a), len(b))
 * similarityScore    = 1 - normalizedDistance
 */
export function normalizedLevenshteinComparison(
  extractedName: string,
  referenceName: string
): LevenshteinComparisonResult {
  const normExtracted = normalizeNameString(extractedName);
  const normReference = normalizeNameString(referenceName);

  if (!normExtracted || !normReference) {
    return {
      extractedName: extractedName || '',
      referenceName: referenceName || '',
      distance: 0,
      maxLength: 0,
      normalizedDistance: 1,
      similarityScore: 0,
      status: 'Unavailable',
    };
  }

  const distance = levenshteinDistance(normExtracted, normReference);
  const maxLength = Math.max(normExtracted.length, normReference.length, 1);
  const normalizedDistance = Number((distance / maxLength).toFixed(4));
  const similarityScore = Number((1 - normalizedDistance).toFixed(4));

  let status: LevenshteinComparisonResult['status'] = 'Mismatch';
  if (normalizedDistance === 0) {
    status = 'Exact Match';
  } else if (similarityScore >= 0.78) {
    status = 'Minor Variation';
  }

  return {
    extractedName: extractedName.trim(),
    referenceName: referenceName.trim(),
    distance,
    maxLength,
    normalizedDistance,
    similarityScore,
    status,
  };
}
