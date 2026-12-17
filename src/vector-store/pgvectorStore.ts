/**
 * PostgreSQL + pgvector Store Adapter (Upgrade 2)
 * Uses real `pg` Pool parameterized SQL + `<=>` cosine distance when DATABASE_URL / VECTOR_DATABASE_URL
 * is configured, with seamless LocalVectorStore fallback when no Postgres server is attached.
 */

import { Pool } from 'pg';
import { getEnvironmentConfig } from '../config/environment';
import { AI_MODELS } from '../config/ai-models';
import { RagDocumentChunk } from '../types/rag';
import { LocalVectorStore, StoredVectorEntry } from './localVectorStore';

export type VectorBackendType = 'pgvector' | 'local_vector_store';

export class PgVectorStore {
  private pool: Pool | null = null;
  private pgInitialized = false;
  private pgHealthy = false;
  private localFallback = new LocalVectorStore();

  constructor() {
    const { vectorDatabaseUrl } = getEnvironmentConfig();
    if (vectorDatabaseUrl) {
      this.pool = new Pool({
        connectionString: vectorDatabaseUrl,
        max: 10,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 5000,
      });
    }
  }

  async ensurePgReady(): Promise<boolean> {
    if (!this.pool) return false;
    if (this.pgInitialized) return this.pgHealthy;

    this.pgInitialized = true;
    try {
      await this.pool.query('CREATE EXTENSION IF NOT EXISTS vector');
      await this.pool.query(`
        CREATE TABLE IF NOT EXISTS rag_chunks (
          chunk_id TEXT PRIMARY KEY,
          category TEXT NOT NULL,
          page_title TEXT NOT NULL,
          source_url TEXT NOT NULL,
          last_synced_at TIMESTAMPTZ NOT NULL,
          academic_year TEXT NOT NULL DEFAULT '2026-2027',
          content TEXT NOT NULL,
          keywords JSONB NOT NULL DEFAULT '[]'::jsonb,
          bullets JSONB NOT NULL DEFAULT '[]'::jsonb,
          verified BOOLEAN NOT NULL DEFAULT TRUE,
          embedding vector(768),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `);
      this.pgHealthy = true;
      return true;
    } catch (err: any) {
      console.warn('[PgVectorStore] Postgres/pgvector unreachable, activating LocalVectorStore:', err?.message || err);
      this.pgHealthy = false;
      return false;
    }
  }

  async getBackendType(): Promise<VectorBackendType> {
    const ready = await this.ensurePgReady();
    return ready ? 'pgvector' : 'local_vector_store';
  }

  async upsertChunks(entries: StoredVectorEntry[]): Promise<VectorBackendType> {
    // Always keep local index warm for deterministic BM25 & zero-downtime fallback
    this.localFallback.upsertMany(entries, AI_MODELS.embedding);

    const ready = await this.ensurePgReady();
    if (!ready || !this.pool) {
      return 'local_vector_store';
    }

    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      const sql = `
        INSERT INTO rag_chunks (
          chunk_id, category, page_title, source_url, last_synced_at,
          academic_year, content, keywords, bullets, verified, embedding, updated_at
        )
        VALUES ($1, $2, $3, $4, $5::timestamptz, $6, $7, $8::jsonb, $9::jsonb, $10, $11::vector, NOW())
        ON CONFLICT (chunk_id) DO UPDATE SET
          category = EXCLUDED.category,
          page_title = EXCLUDED.page_title,
          source_url = EXCLUDED.source_url,
          last_synced_at = EXCLUDED.last_synced_at,
          academic_year = EXCLUDED.academic_year,
          content = EXCLUDED.content,
          keywords = EXCLUDED.keywords,
          bullets = EXCLUDED.bullets,
          verified = EXCLUDED.verified,
          embedding = EXCLUDED.embedding,
          updated_at = NOW()
      `;

      for (const item of entries) {
        const vecLiteral = item.embedding.length > 0 ? `[${item.embedding.join(',')}]` : null;
        await client.query(sql, [
          item.chunk.chunkId,
          item.chunk.category,
          item.chunk.pageTitle,
          item.chunk.sourceUrl,
          new Date(item.chunk.lastSyncedAt || Date.now()).toISOString(),
          item.chunk.academicYear || '2026-2027',
          item.chunk.content,
          JSON.stringify(item.chunk.keywords || []),
          JSON.stringify(item.chunk.bullets || []),
          Boolean(item.chunk.verified),
          vecLiteral,
        ]);
      }

      await client.query('COMMIT');
      return 'pgvector';
    } catch (err: any) {
      await client.query('ROLLBACK').catch(() => {});
      console.warn('[PgVectorStore] Upsert failed, using LocalVectorStore:', err?.message || err);
      return 'local_vector_store';
    } finally {
      client.release();
    }
  }

  async searchByVector(
    queryEmbedding: number[],
    topK = 12
  ): Promise<{ backend: VectorBackendType; results: Array<{ chunk: RagDocumentChunk; score: number }> }> {
    const ready = await this.ensurePgReady();
    if (ready && this.pool && queryEmbedding.length > 0) {
      try {
        const vecLiteral = `[${queryEmbedding.join(',')}]`;
        const { rows } = await this.pool.query(
          `
          SELECT
            chunk_id, category, page_title, source_url, last_synced_at,
            academic_year, content, keywords, bullets, verified,
            1 - (embedding <=> $1::vector) AS cosine_similarity
          FROM rag_chunks
          WHERE embedding IS NOT NULL
          ORDER BY embedding <=> $1::vector ASC
          LIMIT $2
          `,
          [vecLiteral, topK]
        );

        if (rows.length > 0) {
          const results = rows.map((row: any) => ({
            chunk: {
              chunkId: row.chunk_id,
              category: row.category,
              pageTitle: row.page_title,
              sourceUrl: row.source_url,
              lastSyncedAt: new Date(row.last_synced_at).toISOString(),
              academicYear: row.academic_year,
              content: row.content,
              keywords: Array.isArray(row.keywords) ? row.keywords : [],
              bullets: Array.isArray(row.bullets) ? row.bullets : undefined,
              verified: Boolean(row.verified),
            } as RagDocumentChunk,
            score: Math.max(0, Number(row.cosine_similarity || 0)),
          }));
          return { backend: 'pgvector', results };
        }
      } catch (err: any) {
        console.warn('[PgVectorStore] Query failed, falling back to LocalVectorStore:', err?.message || err);
      }
    }

    return {
      backend: 'local_vector_store',
      results: this.localFallback.searchByVector(queryEmbedding, topK),
    };
  }

  hasLocalVectorFor(chunkId: string): boolean {
    return this.localFallback.hasVectorFor(chunkId);
  }

  getLocalVectorCount(): number {
    return this.localFallback.getVectorCount();
  }
}

export const sharedVectorStore = new PgVectorStore();
