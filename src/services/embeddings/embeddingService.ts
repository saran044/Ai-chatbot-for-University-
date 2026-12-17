/**
 * Gemini Embedding Service (Upgrade 2)
 * Uses verified official model ID `gemini-embedding-2` via ai.models.embedContent.
 */

import { AI_MODELS } from '../../config/ai-models';
import { getStandardAiClient, isModelInCooldown, markModelCooldown } from '../gemini/geminiClient';

export const EMBEDDING_DIMENSION = 768;

function parseRetryDelayMs(err: any): number {
  const msg = String(err?.message || err || '');
  const match = msg.match(/retryDelay["':\s]+(\d+)s/i) || msg.match(/retry in\s+(\d+(?:\.\d+)?)s/i);
  if (match && match[1]) {
    const secs = Math.ceil(Number(match[1]));
    return Math.min(Math.max(secs * 1000 + 1500, 5000), 65000);
  }
  return 60000;
}

function isRateLimitError(err: any): boolean {
  const msg = String(err?.message || err || '');
  return err?.status === 429 || msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED');
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function generateEmbedding(
  text: string,
  taskType: 'RETRIEVAL_DOCUMENT' | 'RETRIEVAL_QUERY' = 'RETRIEVAL_QUERY',
  title?: string,
  retries = 0
): Promise<number[] | null> {
  const ai = getStandardAiClient();
  if (!ai || !text || !text.trim()) return null;
  if (retries === 0 && isModelInCooldown(AI_MODELS.embedding)) {
    return null;
  }

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const response = await ai.models.embedContent({
        model: AI_MODELS.embedding,
        contents: text.trim().slice(0, 8000),
        config: {
          taskType,
          outputDimensionality: EMBEDDING_DIMENSION,
          ...(taskType === 'RETRIEVAL_DOCUMENT' && title ? { title: title.slice(0, 200) } : {}),
        },
      });

      const values = response.embeddings?.[0]?.values;
      if (!Array.isArray(values) || values.length === 0) {
        return null;
      }
      return values;
    } catch (err: any) {
      if (isRateLimitError(err)) {
        markModelCooldown(AI_MODELS.embedding, err);
        if (attempt < retries) {
          const waitMs = parseRetryDelayMs(err);
          console.warn(`[EmbeddingService] 429 rate-limit on ${AI_MODELS.embedding}; waiting ${Math.round(waitMs / 1000)}s before retry...`);
          await sleep(waitMs);
          continue;
        }
        return null;
      }
      console.warn(`[EmbeddingService] Failed to embed with ${AI_MODELS.embedding}:`, err?.message || err);
      return null;
    }
  }
  return null;
}

export async function generateDocumentEmbeddingsBatch(
  items: Array<{ chunkId: string; title: string; content: string }>,
  batchSize = 15
): Promise<Map<string, number[]>> {
  const ai = getStandardAiClient();
  const resultMap = new Map<string, number[]>();
  if (!ai || items.length === 0) return resultMap;

  for (let i = 0; i < items.length; i += batchSize) {
    const slice = items.slice(i, i + batchSize);
    let batchDone = false;

    for (let attempt = 0; attempt < 3 && !batchDone; attempt++) {
      try {
        const response = await ai.models.embedContent({
          model: AI_MODELS.embedding,
          contents: slice.map((item) => ({
            parts: [{ text: `${item.title}\n${item.content}`.slice(0, 8000) }],
          })),
          config: {
            taskType: 'RETRIEVAL_DOCUMENT',
            outputDimensionality: EMBEDDING_DIMENSION,
          },
        });

        const embeddings = response.embeddings || [];
        slice.forEach((item, idx) => {
          const vec = embeddings[idx]?.values;
          if (Array.isArray(vec) && vec.length > 0) {
            resultMap.set(item.chunkId, vec);
          }
        });
        batchDone = true;
      } catch (err: any) {
        if (isRateLimitError(err) && attempt < 2) {
          const waitMs = parseRetryDelayMs(err);
          console.warn(`[EmbeddingService] Batch ${i}-${i + slice.length} hit 429; waiting ${Math.round(waitMs / 1000)}s...`);
          await sleep(waitMs);
        } else {
          console.warn(`[EmbeddingService] Batch ${i}-${i + slice.length} failed:`, err?.message || err);
          break;
        }
      }
    }
  }

  return resultMap;
}

export async function generateQueryEmbeddingsBatch(
  items: Array<{ id: string; text: string }>,
  batchSize = 15
): Promise<Map<string, number[]>> {
  const ai = getStandardAiClient();
  const resultMap = new Map<string, number[]>();
  if (!ai || items.length === 0) return resultMap;

  for (let i = 0; i < items.length; i += batchSize) {
    const slice = items.slice(i, i + batchSize);
    let batchDone = false;

    for (let attempt = 0; attempt < 3 && !batchDone; attempt++) {
      try {
        const response = await ai.models.embedContent({
          model: AI_MODELS.embedding,
          contents: slice.map((item) => ({
            parts: [{ text: item.text.trim().slice(0, 8000) }],
          })),
          config: {
            taskType: 'RETRIEVAL_QUERY',
            outputDimensionality: EMBEDDING_DIMENSION,
          },
        });

        const embeddings = response.embeddings || [];
        slice.forEach((item, idx) => {
          const vec = embeddings[idx]?.values;
          if (Array.isArray(vec) && vec.length > 0) {
            resultMap.set(item.id, vec);
          }
        });
        batchDone = true;
      } catch (err: any) {
        if (isRateLimitError(err) && attempt < 2) {
          const waitMs = parseRetryDelayMs(err);
          console.warn(`[EmbeddingService] Query batch ${i}-${i + slice.length} hit 429; waiting ${Math.round(waitMs / 1000)}s...`);
          await sleep(waitMs);
        } else {
          console.warn(`[EmbeddingService] Query batch ${i}-${i + slice.length} failed:`, err?.message || err);
          break;
        }
      }
    }
  }

  return resultMap;
}

export function cosineSimilarity(a: number[], b: number[]): number {
  if (!a || !b || a.length === 0 || a.length !== b.length) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    const va = a[i];
    const vb = b[i];
    dot += va * vb;
    normA += va * va;
    normB += vb * vb;
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom > 0 ? dot / denom : 0;
}
