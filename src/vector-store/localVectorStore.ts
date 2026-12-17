/**
 * Persisted Local File-Backed Vector Store (Upgrade 2)
 * Used seamlessly when PostgreSQL + pgvector (DATABASE_URL) is not attached
 * in the container environment. Stores real gemini-embedding-2 vectors on disk.
 */

import fs from 'fs';
import path from 'path';
import { RagDocumentChunk } from '../types/rag';
import { cosineSimilarity } from '../services/embeddings/embeddingService';

export interface StoredVectorEntry {
  chunk: RagDocumentChunk;
  embedding: number[];
}

interface PersistedVectorIndex {
  model: string;
  dimension: number;
  updatedAt: string;
  entries: StoredVectorEntry[];
}

const DEFAULT_STORE_PATH = path.join(process.cwd(), 'vector-store', 'embeddings-cache.json');

export class LocalVectorStore {
  private filePath: string;
  private entries = new Map<string, StoredVectorEntry>();
  private loaded = false;

  constructor(filePath = DEFAULT_STORE_PATH) {
    this.filePath = filePath;
  }

  private ensureLoaded(): void {
    if (this.loaded) return;
    this.loaded = true;
    try {
      if (fs.existsSync(this.filePath)) {
        const raw = fs.readFileSync(this.filePath, 'utf-8');
        const parsed = JSON.parse(raw) as PersistedVectorIndex;
        if (Array.isArray(parsed.entries)) {
          for (const entry of parsed.entries) {
            if (entry?.chunk?.chunkId && Array.isArray(entry.embedding)) {
              this.entries.set(entry.chunk.chunkId, entry);
            }
          }
        }
      }
    } catch (err: any) {
      console.warn('[LocalVectorStore] Could not read persisted vector index:', err?.message || err);
    }
  }

  saveToDisk(modelName: string): void {
    try {
      const dir = path.dirname(this.filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      const entriesArray = Array.from(this.entries.values());
      const payload: PersistedVectorIndex = {
        model: modelName,
        dimension: entriesArray[0]?.embedding?.length || 768,
        updatedAt: new Date().toISOString(),
        entries: entriesArray,
      };
      fs.writeFileSync(this.filePath, JSON.stringify(payload), 'utf-8');
    } catch (err: any) {
      console.warn('[LocalVectorStore] Failed to persist vector index:', err?.message || err);
    }
  }

  upsertMany(items: StoredVectorEntry[], modelName = 'gemini-embedding-2'): void {
    this.ensureLoaded();
    for (const item of items) {
      this.entries.set(item.chunk.chunkId, item);
    }
    this.saveToDisk(modelName);
  }

  getAllChunks(): RagDocumentChunk[] {
    this.ensureLoaded();
    return Array.from(this.entries.values()).map((e) => e.chunk);
  }

  hasVectorFor(chunkId: string): boolean {
    this.ensureLoaded();
    const item = this.entries.get(chunkId);
    return Boolean(item && item.embedding.length > 0);
  }

  getVectorCount(): number {
    this.ensureLoaded();
    let count = 0;
    for (const entry of this.entries.values()) {
      if (entry.embedding.length > 0) count++;
    }
    return count;
  }

  searchByVector(queryEmbedding: number[], topK = 12): Array<{ chunk: RagDocumentChunk; score: number }> {
    this.ensureLoaded();
    if (!queryEmbedding || queryEmbedding.length === 0) return [];

    const scored: Array<{ chunk: RagDocumentChunk; score: number }> = [];
    for (const entry of this.entries.values()) {
      if (entry.embedding.length === queryEmbedding.length) {
        const sim = cosineSimilarity(queryEmbedding, entry.embedding);
        scored.push({ chunk: entry.chunk, score: Math.max(0, sim) });
      }
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, topK);
  }
}
