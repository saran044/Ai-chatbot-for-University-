/**
 * IEEE Research Evaluation Metrics Library (Upgrade 9)
 * Computes standard IR, RAG groundedness, latency, and classification precision/recall metrics.
 */

export interface ClassificationCounts {
  tp: number;
  fp: number;
  fn: number;
  tn: number;
}

export function computePrecision(tp: number, fp: number): number {
  return tp + fp > 0 ? Number((tp / (tp + fp)).toFixed(4)) : 0;
}

export function computeRecall(tp: number, fn: number): number {
  return tp + fn > 0 ? Number((tp / (tp + fn)).toFixed(4)) : 0;
}

export function computeF1(precision: number, recall: number): number {
  return precision + recall > 0 ? Number(((2 * precision * recall) / (precision + recall)).toFixed(4)) : 0;
}

export function computeRetrievalHitAtK(retrievedIds: string[], expectedIds: string[], k = 4): number {
  if (!expectedIds || expectedIds.length === 0) return 0;
  const topK = retrievedIds.slice(0, k);
  const hit = expectedIds.some((exp) =>
    topK.some((ret) => ret === exp || ret.startsWith(`${exp}-p`))
  );
  return hit ? 1 : 0;
}

export function computeReciprocalRankAtK(retrievedIds: string[], expectedIds: string[], k = 4): number {
  const topK = retrievedIds.slice(0, k);
  for (let i = 0; i < topK.length; i++) {
    const ret = topK[i];
    if (expectedIds.some((exp) => ret === exp || ret.startsWith(`${exp}-p`))) {
      return Number((1 / (i + 1)).toFixed(4));
    }
  }
  return 0;
}

/**
 * Computes lexical key-term coverage between predicted answer/context and reference gold answer.
 */
export function computeKeyTermAccuracy(predictedText: string, goldAnswer: string, keyTerms: string[] = []): number {
  const predLower = (predictedText || '').toLowerCase();
  if (keyTerms.length > 0) {
    const matched = keyTerms.filter((t) => predLower.includes(t.toLowerCase())).length;
    return Number((matched / keyTerms.length).toFixed(4));
  }

  const goldTokens = Array.from(
    new Set(
      (goldAnswer || '')
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length > 3)
    )
  );
  if (goldTokens.length === 0) return 0;
  const hits = goldTokens.filter((w) => predLower.includes(w)).length;
  return Number(Math.min(1, hits / Math.max(1, Math.min(8, goldTokens.length))).toFixed(4));
}

/**
 * Measures Groundedness: fraction of answer tokens supported by retrieved context chunks.
 */
export function computeGroundedness(answerText: string, retrievedContextTexts: string[]): number {
  const ansTokens = (answerText || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 4);

  if (ansTokens.length === 0 || retrievedContextTexts.length === 0) return 0;
  const contextBlob = retrievedContextTexts.join(' ').toLowerCase();
  const supported = ansTokens.filter((t) => contextBlob.includes(t)).length;
  return Number((supported / ansTokens.length).toFixed(4));
}

export function computeMean(values: number[]): number {
  if (values.length === 0) return 0;
  const sum = values.reduce((acc, v) => acc + v, 0);
  return Number((sum / values.length).toFixed(2));
}
