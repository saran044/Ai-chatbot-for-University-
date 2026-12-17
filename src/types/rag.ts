export interface RagDocumentChunk {
  chunkId: string;
  category: string;
  pageTitle: string;
  sourceUrl: string;
  lastSyncedAt: string;
  academicYear: string;
  content: string;
  keywords: string[];
  bullets?: string[];
  verified: boolean;
}

export interface RetrievedChunkScore {
  chunk: RagDocumentChunk;
  vectorScore: number;
  bm25Score: number;
  hybridScore: number;
  rerankScore: number;
  retrievalRank: number;
}

export interface SourceCitation {
  chunkId: string;
  category: string;
  pageTitle: string;
  lastSyncedAt: string;
  sourceUrl: string;
  relevanceScore?: number;
}

export interface TokenUsageRecord {
  model: string;
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  timestamp: string;
}

export interface RagQueryMetadata {
  modelUsed: string;
  fallbackUsed: boolean;
  routeReason: string;
  retrievalMode: 'hybrid_rerank' | 'vector_only' | 'keyword_only' | 'date_authority' | 'guardrail';
  candidatesConsidered: number;
  topKSelected: number;
  latencyMs: number;
  tokenUsage?: TokenUsageRecord;
  toolCallsExecuted: string[];
  language: 'en' | 'ta';
  vectorBackend: 'pgvector' | 'local_vector_store';
}
