/**
 * Hybrid Score Combiner & Candidate Reranker (Upgrade 2)
 * Pipeline step:
 *   Vector Top-K + BM25 Top-K -> Combine scores -> Top 8 candidate chunks -> Rerank -> Top 4 relevant chunks
 */

import { RagDocumentChunk, RetrievedChunkScore } from '../../types/rag';
import { Bm25Hit, tokenizeForBm25 } from '../rag/bm25Retriever';

export type RetrievalMode = 'hybrid_rerank' | 'vector_only' | 'keyword_only';

export interface CombineAndRerankOptions {
  mode: RetrievalMode;
  vectorWeight?: number; // default 0.58
  bm25Weight?: number; // default 0.42
  candidateLimit?: number; // default 8
  finalLimit?: number; // default 4
}

export function combineAndRerankCandidates(
  query: string,
  allChunks: RagDocumentChunk[],
  vectorHits: Array<{ chunk: RagDocumentChunk; score: number }>,
  bm25Hits: Bm25Hit[],
  options: CombineAndRerankOptions = { mode: 'hybrid_rerank' }
): {
  topCandidates8: RetrievedChunkScore[];
  topSelected4: RetrievedChunkScore[];
} {
  const vectorWeight = options.vectorWeight ?? 0.58;
  const bm25Weight = options.bm25Weight ?? 0.42;
  const candidateLimit = options.candidateLimit ?? 8;
  const finalLimit = options.finalLimit ?? 4;

  const chunkMap = new Map<string, RagDocumentChunk>();
  const vectorScoreMap = new Map<string, number>();
  const bm25ScoreMap = new Map<string, number>();

  for (const c of allChunks) chunkMap.set(c.chunkId, c);

  const maxVec = Math.max(0.0001, ...vectorHits.map((v) => v.score));
  for (const v of vectorHits) {
    chunkMap.set(v.chunk.chunkId, v.chunk);
    vectorScoreMap.set(v.chunk.chunkId, Math.max(0, Math.min(1, v.score / maxVec)));
  }

  for (const b of bm25Hits) {
    chunkMap.set(b.chunk.chunkId, b.chunk);
    bm25ScoreMap.set(b.chunk.chunkId, Math.max(0, Math.min(1, b.normalizedScore)));
  }

  const candidateIds = new Set<string>([
    ...Array.from(vectorScoreMap.keys()),
    ...Array.from(bm25ScoreMap.keys()),
  ]);

  const combined: RetrievedChunkScore[] = [];
  for (const chunkId of candidateIds) {
    const chunk = chunkMap.get(chunkId);
    if (!chunk) continue;

    const vScore = vectorScoreMap.get(chunkId) || 0;
    const bScore = bm25ScoreMap.get(chunkId) || 0;

    let hybridScore = 0;
    if (options.mode === 'vector_only') {
      hybridScore = vScore;
    } else if (options.mode === 'keyword_only') {
      hybridScore = bScore;
    } else {
      hybridScore = vScore > 0 ? vectorWeight * vScore + bm25Weight * bScore : bScore * 0.72;
    }

    combined.push({
      chunk,
      vectorScore: Number(vScore.toFixed(4)),
      bm25Score: Number(bScore.toFixed(4)),
      hybridScore: Number(hybridScore.toFixed(4)),
      rerankScore: Number(hybridScore.toFixed(4)),
      retrievalRank: 0,
    });
  }

  combined.sort((a, b) => b.hybridScore - a.hybridScore);
  const topCandidates8 = combined.slice(0, candidateLimit);

  // If mode is ablation baseline (vector_only or keyword_only), skip cross-signal reranker to keep ablation clean
  if (options.mode !== 'hybrid_rerank') {
    const ranked = topCandidates8.slice(0, finalLimit).map((item, idx) => ({
      ...item,
      retrievalRank: idx + 1,
    }));
    return { topCandidates8, topSelected4: ranked };
  }

  // Multi-signal reranking over Top 8 candidates -> Top 4 final context chunks
  const queryTokens = tokenizeForBm25(query);
  const qLower = query.toLowerCase();

  const reranked = topCandidates8.map((item) => {
    const c = item.chunk;
    const titleLower = c.pageTitle.toLowerCase();
    const contentLower = c.content.toLowerCase();

    // 1. Token coverage ratio in candidate chunk
    let matchedTokens = 0;
    for (const qt of queryTokens) {
      if (titleLower.includes(qt) || contentLower.includes(qt)) {
        matchedTokens++;
      }
    }
    const tokenCoverage = queryTokens.length > 0 ? matchedTokens / queryTokens.length : 0;

    // 2. Title & keyword precision boost
    const titleOverlap = queryTokens.filter((qt) => titleLower.includes(qt)).length / Math.max(1, queryTokens.length);
    const exactKeywordMatch = c.keywords.some((kw) => kw.length > 3 && qLower.includes(kw.toLowerCase())) ? 0.14 : 0;

    // 3. Verified authority boost
    const verifiedBoost = c.verified ? 0.05 : 0;

    // 4. Category focus boost
    const categoryBoost = qLower.includes(c.category.toLowerCase()) ? 0.1 : 0;

    const finalRerankScore =
      item.hybridScore * 0.62 +
      tokenCoverage * 0.18 +
      titleOverlap * 0.12 +
      exactKeywordMatch +
      verifiedBoost +
      categoryBoost;

    return {
      ...item,
      rerankScore: Number(finalRerankScore.toFixed(4)),
    };
  });

  reranked.sort((a, b) => b.rerankScore - a.rerankScore);
  const topSelected4 = reranked.slice(0, finalLimit).map((item, idx) => ({
    ...item,
    retrievalRank: idx + 1,
  }));

  return {
    topCandidates8,
    topSelected4,
  };
}
