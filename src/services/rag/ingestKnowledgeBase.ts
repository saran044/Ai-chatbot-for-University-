/**
 * HITS Knowledge Base Ingestion Service (Upgrade 2)
 * Builds meaningful chunks across all 20 directory categories, generates real
 * `gemini-embedding-2` vectors, and persists them to pgvector / LocalVectorStore.
 */

import { pathToFileURL } from 'url';
import { AI_MODELS } from '../../config/ai-models';
import { RagDocumentChunk } from '../../types/rag';
import { buildHitsKnowledgeChunks } from './chunker';
import { Bm25Retriever } from './bm25Retriever';
import { generateDocumentEmbeddingsBatch } from '../embeddings/embeddingService';
import { sharedVectorStore, VectorBackendType } from '../../vector-store/pgvectorStore';
import { isGeminiConfigured } from '../gemini/geminiClient';

let cachedChunks: RagDocumentChunk[] | null = null;
let cachedBm25: Bm25Retriever | null = null;
let ingestionPromise: Promise<{
  chunkCount: number;
  embeddedCount: number;
  backend: VectorBackendType;
}> | null = null;

export function getKnowledgeChunks(): RagDocumentChunk[] {
  if (!cachedChunks) {
    cachedChunks = buildHitsKnowledgeChunks();
  }
  return cachedChunks;
}

export function getBm25Index(): Bm25Retriever {
  const chunks = getKnowledgeChunks();
  if (!cachedBm25) {
    cachedBm25 = new Bm25Retriever(chunks);
  }
  return cachedBm25;
}

export async function ensureKnowledgeIndexReady(forceReembed = false): Promise<{
  chunkCount: number;
  embeddedCount: number;
  backend: VectorBackendType;
}> {
  if (ingestionPromise && !forceReembed) {
    return ingestionPromise;
  }

  ingestionPromise = (async () => {
    const chunks = buildHitsKnowledgeChunks();
    cachedChunks = chunks;
    cachedBm25 = new Bm25Retriever(chunks);

    const missingChunks = forceReembed
      ? chunks
      : chunks.filter((c) => !sharedVectorStore.hasLocalVectorFor(c.chunkId));

    let embeddingsMap = new Map<string, number[]>();
    if (missingChunks.length > 0 && isGeminiConfigured()) {
      embeddingsMap = await generateDocumentEmbeddingsBatch(
        missingChunks.map((c) => ({
          chunkId: c.chunkId,
          title: `${c.category}: ${c.pageTitle}`,
          content: c.content,
        })),
        12
      );
    }

    const entriesToUpsert = missingChunks
      .filter((c) => embeddingsMap.has(c.chunkId))
      .map((c) => ({
        chunk: c,
        embedding: embeddingsMap.get(c.chunkId) || [],
      }));

    let backend: VectorBackendType = await sharedVectorStore.getBackendType();
    if (entriesToUpsert.length > 0) {
      backend = await sharedVectorStore.upsertChunks(entriesToUpsert);
    }

    return {
      chunkCount: chunks.length,
      embeddedCount: sharedVectorStore.getLocalVectorCount(),
      backend,
    };
  })();

  try {
    return await ingestionPromise;
  } finally {
    if (forceReembed) {
      ingestionPromise = null;
    }
  }
}

// Allow standalone CLI execution: `npx tsx src/services/rag/ingestKnowledgeBase.ts`
const isDirectRun =
  typeof process !== 'undefined' &&
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectRun) {
  (async () => {
    const force = process.argv.includes('--force');
    console.log(`[RAG Ingest] Starting ingestion using embedding model: ${AI_MODELS.embedding} (force=${force})`);
    const status = await ensureKnowledgeIndexReady(force);
    console.log('[RAG Ingest] Completed:', JSON.stringify(status, null, 2));
  })();
}
