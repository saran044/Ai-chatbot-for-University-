-- Migration 002: Verify directory category metadata & retention policy notes
-- Note: Student conversation memory is strictly ephemeral (in-memory TTL only, never persisted to SQL)
-- and uploaded certificates are processed in temporary memory and purged immediately upon request.

ALTER TABLE rag_chunks
  ADD COLUMN IF NOT EXISTS ingestion_version TEXT NOT NULL DEFAULT 'v2.0-hybrid-rag';

CREATE INDEX IF NOT EXISTS idx_rag_chunks_verified
  ON rag_chunks (verified);
