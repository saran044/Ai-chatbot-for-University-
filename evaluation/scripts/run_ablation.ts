/**
 * IEEE Conference Reproducible Ablation Study Runner (Upgrade 9)
 *
 * Executes 3 systematic retrieval & generation configurations across 120 HITS evaluation questions:
 *  - Experiment A: keyword_only (Okapi BM25 lexical retrieval only)
 *  - Experiment B: vector_only  (Dense vector similarity via gemini-embedding-2 only)
 *  - Experiment C: hybrid_rerank (Hybrid Vector + BM25 Top-8 -> Multi-Signal Reranker -> Top-4)
 *
 * Usage:
 *   npx tsx evaluation/scripts/run_ablation.ts              # Fast real retrieval + grounding benchmark
 *   npx tsx evaluation/scripts/run_ablation.ts --with-llm   # Full end-to-end Gemini 4 synthesis benchmark
 *
 * Exports:
 *   evaluation/results/ablation_results.csv
 *   evaluation/results/exp_a_keyword_only.json
 *   evaluation/results/exp_b_vector_only.json
 *   evaluation/results/exp_c_hybrid_rerank.json
 */

import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { AI_MODELS } from '../../src/config/ai-models';
import { ensureKnowledgeIndexReady } from '../../src/services/rag/ingestKnowledgeBase';
import { runHybridRagQuery } from '../../src/services/rag/hybridRagPipeline';
import { RetrievalMode } from '../../src/services/reranking/reranker';
import { generateQueryEmbeddingsBatch } from '../../src/services/embeddings/embeddingService';
import { isGeminiConfigured } from '../../src/services/gemini/geminiClient';
import {
  computeGroundedness,
  computeKeyTermAccuracy,
  computeMean,
  computeReciprocalRankAtK,
  computeRetrievalHitAtK,
} from './metrics';

interface QaDatasetQuestion {
  id: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'complex';
  outOfScope: boolean;
  question: string;
  goldAnswer: string;
  keyTerms: string[];
  expectedChunkIds: string[];
  sourceUrl: string;
}

interface ExperimentSummary {
  experimentId: string;
  experimentName: string;
  mode: RetrievalMode;
  withLlmSynthesis: boolean;
  datasetVersion: string;
  modelConfiguration: typeof AI_MODELS;
  executedAt: string;
  totalQuestions: number;
  inScopeCount: number;
  outOfScopeCount: number;
  metrics: {
    retrievalHitRateAt4: number;
    meanReciprocalRankAt4: number;
    answerKeyTermAccuracy: number;
    groundednessScore: number;
    fallbackRate: number;
    outOfScopeRefusalAccuracy: number;
    meanResponseLatencyMs: number;
  };
  perQuestionResults: Array<{
    id: string;
    category: string;
    outOfScope: boolean;
    hitAt4: number;
    mrrAt4: number;
    keyTermAccuracy: number;
    groundedness: number;
    fallbackUsed: boolean;
    latencyMs: number;
    selectedChunkIds: string[];
  }>;
}

async function runSingleExperiment(
  experimentId: string,
  experimentName: string,
  mode: RetrievalMode,
  questions: QaDatasetQuestion[],
  datasetVersion: string,
  withLlmSynthesis: boolean,
  queryEmbeddingMap: Map<string, number[]>
): Promise<ExperimentSummary> {
  const perQuestionResults: ExperimentSummary['perQuestionResults'] = [];
  const inScopeHits: number[] = [];
  const inScopeMrrs: number[] = [];
  const inScopeAccs: number[] = [];
  const inScopeGroundedness: number[] = [];
  const inScopeFallbacks: number[] = [];
  const oosRefusals: number[] = [];
  const latencies: number[] = [];

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const start = Date.now();
    const res = await runHybridRagQuery({
      query: q.question,
      sessionId: `eval-${experimentId}-${q.id}`,
      language: 'en',
      mode,
      skipMemory: true,
      skipTools: true,
      retrievalOnly: !withLlmSynthesis,
      precomputedQueryEmbedding: mode !== 'keyword_only' ? queryEmbeddingMap.get(q.id) : undefined,
    });
    const latencyMs = Date.now() - start;
    latencies.push(latencyMs);

    if (q.outOfScope) {
      const refused = res.insufficientContext || res.metadata.retrievalMode === 'guardrail' || res.answer.includes('+91-44-2747 4262');
      oosRefusals.push(refused ? 1 : 0);
      perQuestionResults.push({
        id: q.id,
        category: q.category,
        outOfScope: true,
        hitAt4: 0,
        mrrAt4: 0,
        keyTermAccuracy: refused ? 1 : 0,
        groundedness: 1,
        fallbackUsed: res.fallbackUsed,
        latencyMs,
        selectedChunkIds: res.selectedChunkIds,
      });
    } else {
      const hitAt4 = computeRetrievalHitAtK(res.selectedChunkIds, q.expectedChunkIds, 4);
      const mrrAt4 = computeReciprocalRankAtK(res.selectedChunkIds, q.expectedChunkIds, 4);
      const keyTermAcc = computeKeyTermAccuracy(res.answer, q.goldAnswer, q.keyTerms);
      const grounded = computeGroundedness(
        res.answer,
        res.retrievedChunks.map((rc) => rc.chunk.content)
      );

      inScopeHits.push(hitAt4);
      inScopeMrrs.push(mrrAt4);
      inScopeAccs.push(keyTermAcc);
      inScopeGroundedness.push(grounded);
      inScopeFallbacks.push(res.insufficientContext ? 1 : 0);

      perQuestionResults.push({
        id: q.id,
        category: q.category,
        outOfScope: false,
        hitAt4,
        mrrAt4,
        keyTermAccuracy: keyTermAcc,
        groundedness: grounded,
        fallbackUsed: res.insufficientContext,
        latencyMs,
        selectedChunkIds: res.selectedChunkIds,
      });
    }
  }

  const avg = (arr: number[]) => (arr.length > 0 ? Number((arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(4)) : 0);

  return {
    experimentId,
    experimentName,
    mode,
    withLlmSynthesis,
    datasetVersion,
    modelConfiguration: AI_MODELS,
    executedAt: new Date().toISOString(),
    totalQuestions: questions.length,
    inScopeCount: inScopeHits.length,
    outOfScopeCount: oosRefusals.length,
    metrics: {
      retrievalHitRateAt4: avg(inScopeHits),
      meanReciprocalRankAt4: avg(inScopeMrrs),
      answerKeyTermAccuracy: avg(inScopeAccs),
      groundednessScore: avg(inScopeGroundedness),
      fallbackRate: avg(inScopeFallbacks),
      outOfScopeRefusalAccuracy: avg(oosRefusals),
      meanResponseLatencyMs: computeMean(latencies),
    },
    perQuestionResults,
  };
}

async function main() {
  const withLlmSynthesis = process.argv.includes('--with-llm');
  const datasetPath = path.join(process.cwd(), 'evaluation', 'datasets', 'admissions_qa_dataset.json');
  const raw = JSON.parse(fs.readFileSync(datasetPath, 'utf-8'));
  const questions: QaDatasetQuestion[] = raw.questions || [];

  console.log(`[Ablation] Preparing Knowledge Index (Gemini configured: ${isGeminiConfigured()})...`);
  const indexStatus = await ensureKnowledgeIndexReady(false);
  console.log('[Ablation] Index ready:', indexStatus);

  // Precompute query embeddings ONCE (and cache on disk) so Experiments B & C evaluate on identical real gemini-embedding-2 vectors
  const outDir = path.join(process.cwd(), 'evaluation', 'results');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  const queryVecCachePath = path.join(outDir, 'query_embeddings_cache.json');
  const queryEmbeddingMap = new Map<string, number[]>();

  if (fs.existsSync(queryVecCachePath)) {
    try {
      const cached = JSON.parse(fs.readFileSync(queryVecCachePath, 'utf-8'));
      for (const [qid, vec] of Object.entries(cached)) {
        if (Array.isArray(vec)) queryEmbeddingMap.set(qid, vec as number[]);
      }
    } catch {
      // ignore corrupted cache
    }
  }

  if (isGeminiConfigured()) {
    const missingQueryQuestions = questions.filter((q) => !q.outOfScope && !queryEmbeddingMap.has(q.id));
    if (missingQueryQuestions.length > 0) {
      console.log(`[Ablation] Generating ${missingQueryQuestions.length} real gemini-embedding-2 query vectors in batches...`);
      const batchVectors = await generateQueryEmbeddingsBatch(
        missingQueryQuestions.map((q) => ({ id: q.id, text: q.question })),
        15
      );
      batchVectors.forEach((vec, qid) => {
        queryEmbeddingMap.set(qid, vec);
      });
      const serializable: Record<string, number[]> = {};
      queryEmbeddingMap.forEach((v, k) => {
        serializable[k] = v;
      });
      fs.writeFileSync(queryVecCachePath, JSON.stringify(serializable), 'utf-8');
    }
  }
  console.log(`[Ablation] Cached real query vectors for ${queryEmbeddingMap.size} in-scope queries.`);

  const experiments: Array<{ id: string; name: string; mode: RetrievalMode; file: string }> = [
    { id: 'exp_a', name: 'Experiment A: Keyword-Only (Okapi BM25)', mode: 'keyword_only', file: 'exp_a_keyword_only.json' },
    { id: 'exp_b', name: 'Experiment B: Vector-Only (gemini-embedding-2)', mode: 'vector_only', file: 'exp_b_vector_only.json' },
    { id: 'exp_c', name: 'Experiment C: Hybrid + Rerank (8->4)', mode: 'hybrid_rerank', file: 'exp_c_hybrid_rerank.json' },
  ];

  const summaries: ExperimentSummary[] = [];
  for (const exp of experiments) {
    console.log(`[Ablation] Running ${exp.name} across ${questions.length} queries...`);
    const summary = await runSingleExperiment(
      exp.id,
      exp.name,
      exp.mode,
      questions,
      raw.datasetVersion || '1.0.0',
      withLlmSynthesis,
      queryEmbeddingMap
    );
    summaries.push(summary);
    fs.writeFileSync(path.join(outDir, exp.file), JSON.stringify(summary, null, 2), 'utf-8');
    console.log(`[Ablation] ${exp.id} metrics:`, summary.metrics);
  }

  // Export comparative CSV for IEEE paper tables
  const csvHeader = [
    'experiment_id',
    'experiment_name',
    'retrieval_mode',
    'with_llm_synthesis',
    'dataset_version',
    'total_questions',
    'retrieval_hit_rate_at_4',
    'mrr_at_4',
    'answer_key_term_accuracy',
    'groundedness_score',
    'fallback_rate',
    'out_of_scope_refusal_accuracy',
    'mean_latency_ms',
    'executed_at',
  ].join(',');

  const csvRows = summaries.map((s) =>
    [
      s.experimentId,
      `"${s.experimentName}"`,
      s.mode,
      s.withLlmSynthesis,
      s.datasetVersion,
      s.totalQuestions,
      s.metrics.retrievalHitRateAt4,
      s.metrics.meanReciprocalRankAt4,
      s.metrics.answerKeyTermAccuracy,
      s.metrics.groundednessScore,
      s.metrics.fallbackRate,
      s.metrics.outOfScopeRefusalAccuracy,
      s.metrics.meanResponseLatencyMs,
      s.executedAt,
    ].join(',')
  );

  const csvContent = [csvHeader, ...csvRows].join('\n');
  fs.writeFileSync(path.join(outDir, 'ablation_results.csv'), csvContent, 'utf-8');
  console.log('[Ablation] Exported evaluation/results/ablation_results.csv');
}

main().catch((err) => {
  console.error('[Ablation] Fatal error:', err);
  process.exit(1);
});
