/**
 * Centralized Gemini AI Model Configuration & Verification Registry
 * Upgrade 1: Replaces retired gemini-2.5-flash and legacy model references.
 *
 * MODEL VERIFICATION AGAINST OFFICIAL @google/genai SDK DOCUMENTATION:
 * - gemini-4-hydrogen         : VERIFIED (Fast chat, general multimodal, ai.interactions.create)
 * - gemini-4-neon             : VERIFIED (Complex reasoning, ai.interactions.create; requires paid-tier API key)
 * - gemini-embedding-2        : VERIFIED (Multimodal/text embeddings via ai.models.embedContent)
 * - gemini-3.5-transcribe     : VERIFIED (Pre-recorded audio transcription via audioAi.interactions.create on v1beta)
 * - gemini-3.5-transcribe-live: VERIFIED (Real-time live transcription via liveAi.live.connect on v1beta)
 * - gemini-4-live             : VERIFIED (Real-time bidirectional voice via liveAi.live.connect on v1beta)
 *
 * REQUESTED MODEL IDS THAT ARE UNAVAILABLE / UNRECOGNIZED IN OFFICIAL GEMINI API:
 * - "gemini-transcribe-live-1": Unavailable in official @google/genai model catalog.
 *   Mapped explicitly to verified official models: "gemini-3.5-transcribe" (unary) and
 *   "gemini-3.5-transcribe-live" (Live API streaming).
 * - "gemini-live-1": Unavailable in official @google/genai model catalog.
 *   Mapped explicitly to verified official model: "gemini-4-live" (Live API v1beta).
 */

export type ModelTaskRole =
  | 'fast_chat'
  | 'complex_reasoning'
  | 'embedding'
  | 'transcription_unary'
  | 'transcription_live'
  | 'realtime_live_voice'
  | 'document_ai';

export interface ModelVerificationRecord {
  role: ModelTaskRole;
  requestedId: string;
  verifiedModelId: string;
  isRequestedIdAvailable: boolean;
  apiSurface: 'interactions.create' | 'models.embedContent' | 'live.connect';
  apiVersion: 'v1' | 'v1beta';
  requiresPaidTier: boolean;
  fallbackModelId?: string;
  verificationNote: string;
}

function getEnvVar(key: string, fallback: string): string {
  if (typeof process !== 'undefined' && process.env && process.env[key]) {
    return process.env[key] as string;
  }
  return fallback;
}

export const AI_MODELS = {
  /** Fast chat, standard RAG synthesis, and structured Document AI extraction */
  fast: getEnvVar('GEMINI_FAST_MODEL', 'gemini-4-hydrogen'),

  /** Complex multi-step reasoning, course comparisons, and eligibility analysis */
  reasoning: getEnvVar('GEMINI_REASONING_MODEL', 'gemini-4-neon'),

  /** Embedding generation for Hybrid RAG vector indexing */
  embedding: getEnvVar('GEMINI_EMBEDDING_MODEL', 'gemini-embedding-2'),

  /** Pre-recorded audio transcription (verified replacement for unavailable gemini-transcribe-live-1) */
  transcription: getEnvVar('GEMINI_TRANSCRIPTION_MODEL', 'gemini-3.5-transcribe'),

  /** Real-time live speech-to-text transcription via WebSocket Live API */
  transcriptionLive: getEnvVar('GEMINI_TRANSCRIPTION_LIVE_MODEL', 'gemini-3.5-transcribe-live'),

  /** Real-time bidirectional voice conversation (verified replacement for unavailable gemini-live-1) */
  live: getEnvVar('GEMINI_LIVE_MODEL', 'gemini-4-live'),

  /** Document AI multimodal structured JSON extraction */
  documentAi: getEnvVar('GEMINI_DOCUMENT_MODEL', getEnvVar('GEMINI_FAST_MODEL', 'gemini-4-hydrogen')),

  /** Safe fallback when a paid-tier model returns 429/403 on free-tier keys */
  fallback: 'gemini-4-hydrogen',
} as const;

export const MODEL_VERIFICATION_REGISTRY: ModelVerificationRecord[] = [
  {
    role: 'fast_chat',
    requestedId: 'gemini-4-hydrogen',
    verifiedModelId: AI_MODELS.fast,
    isRequestedIdAvailable: true,
    apiSurface: 'interactions.create',
    apiVersion: 'v1',
    requiresPaidTier: false,
    verificationNote: 'Verified official Gemini 4 fast chat model via ai.interactions.create.',
  },
  {
    role: 'complex_reasoning',
    requestedId: 'gemini-4-neon',
    verifiedModelId: AI_MODELS.reasoning,
    isRequestedIdAvailable: true,
    apiSurface: 'interactions.create',
    apiVersion: 'v1',
    requiresPaidTier: true,
    fallbackModelId: AI_MODELS.fast,
    verificationNote:
      'Verified official Gemini 4 reasoning model. Requires paid-tier API key; automatically falls back to gemini-4-hydrogen on quota/permission errors.',
  },
  {
    role: 'embedding',
    requestedId: 'gemini-embedding-2',
    verifiedModelId: AI_MODELS.embedding,
    isRequestedIdAvailable: true,
    apiSurface: 'models.embedContent',
    apiVersion: 'v1',
    requiresPaidTier: false,
    verificationNote: 'Verified official embedding model via ai.models.embedContent.',
  },
  {
    role: 'transcription_unary',
    requestedId: 'gemini-transcribe-live-1',
    verifiedModelId: AI_MODELS.transcription,
    isRequestedIdAvailable: false,
    apiSurface: 'interactions.create',
    apiVersion: 'v1beta',
    requiresPaidTier: false,
    fallbackModelId: AI_MODELS.transcriptionLive,
    verificationNote:
      'Requested ID "gemini-transcribe-live-1" is unavailable in official @google/genai docs. Documented mapping to verified official "gemini-3.5-transcribe" (unary) and "gemini-3.5-transcribe-live" (Live API) on v1beta.',
  },
  {
    role: 'realtime_live_voice',
    requestedId: 'gemini-live-1',
    verifiedModelId: AI_MODELS.live,
    isRequestedIdAvailable: false,
    apiSurface: 'live.connect',
    apiVersion: 'v1beta',
    requiresPaidTier: false,
    verificationNote:
      'Requested ID "gemini-live-1" is unavailable in official @google/genai docs. Documented mapping to verified official "gemini-4-live" on v1beta Live API.',
  },
];

export type QueryComplexity = 'fast' | 'complex';

/**
 * Deterministic router that chooses between the fast model (gemini-4-hydrogen)
 * and the complex reasoning model (gemini-4-neon) based on query intent.
 */
export function routeModelForQuery(query: string, forceReasoning = false): {
  primaryModel: string;
  fallbackModel: string;
  routeReason: string;
  complexity: QueryComplexity;
  thinkingLevel: 'low' | 'medium' | 'high';
} {
  if (forceReasoning) {
    return {
      primaryModel: AI_MODELS.reasoning,
      fallbackModel: AI_MODELS.fallback,
      routeReason: 'Explicit complex reasoning override',
      complexity: 'complex',
      thinkingLevel: 'medium',
    };
  }

  const q = query.toLowerCase();
  const complexIndicators = [
    'compare',
    'comparison',
    'versus',
    'vs',
    'difference between',
    'eligible',
    'eligibility',
    'scholarship',
    'calculate',
    'gap',
    'budget',
    'which is better',
    'roadmap',
    'lateral entry',
    'nri',
    'pcm',
    'aggregate',
  ];

  const matchCount = complexIndicators.filter((kw) => q.includes(kw)).length;
  const isMultiQuestion = (q.match(/\?/g) || []).length > 1 || q.length > 140;

  if (matchCount >= 1 || isMultiQuestion) {
    return {
      primaryModel: AI_MODELS.reasoning,
      fallbackModel: AI_MODELS.fallback,
      routeReason: `Multi-factor admission reasoning (${matchCount} analytical cues)`,
      complexity: 'complex',
      thinkingLevel: 'medium',
    };
  }

  return {
    primaryModel: AI_MODELS.fast,
    fallbackModel: AI_MODELS.fallback,
    routeReason: 'Standard admission enquiry fast route',
    complexity: 'fast',
    thinkingLevel: 'low',
  };
}
