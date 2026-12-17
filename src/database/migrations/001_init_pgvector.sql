-- Migration 001: Initialize PostgreSQL + pgvector for HITS Hybrid RAG & Tool Telemetry
-- Run on any PostgreSQL 15+ server with pgvector extension installed.

CREATE EXTENSION IF NOT EXISTS vector;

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
);

-- Cosine distance HNSW index for fast approximate nearest-neighbor retrieval
CREATE INDEX IF NOT EXISTS idx_rag_chunks_embedding_cosine
  ON rag_chunks USING hnsw (embedding vector_cosine_ops);

CREATE INDEX IF NOT EXISTS idx_rag_chunks_category
  ON rag_chunks (category);

-- PII-redacted tool invocation audit log
CREATE TABLE IF NOT EXISTS tool_call_logs (
  id TEXT PRIMARY KEY,
  tool_name TEXT NOT NULL,
  called_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  status TEXT NOT NULL,
  latency_ms INTEGER NOT NULL,
  sanitized_arguments JSONB NOT NULL DEFAULT '{}'::jsonb,
  error_message TEXT
);

CREATE INDEX IF NOT EXISTS idx_tool_call_logs_called_at
  ON tool_call_logs (called_at DESC);

-- Verified HITS Admission Dates Registry (Asia/Kolkata authoritative tracking)
CREATE TABLE IF NOT EXISTS admission_dates_registry (
  id TEXT PRIMARY KEY,
  program TEXT NOT NULL,
  academic_year TEXT NOT NULL,
  date_type TEXT NOT NULL,
  deadline_iso TIMESTAMPTZ NOT NULL,
  display_date TEXT NOT NULL,
  time_zone TEXT NOT NULL DEFAULT 'Asia/Kolkata',
  status TEXT NOT NULL,
  official_source_url TEXT NOT NULL,
  official_source_title TEXT NOT NULL,
  last_verified_at TIMESTAMPTZ NOT NULL,
  is_extension_confirmed BOOLEAN NOT NULL DEFAULT FALSE,
  extension_notification_ref TEXT,
  superseded_by_notification_id TEXT,
  notes TEXT
);
