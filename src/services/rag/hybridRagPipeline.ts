/**
 * End-to-End Hybrid RAG + Agentic Function Calling Pipeline (Upgrades 2, 3, 4, 5, 7, 8)
 *
 * 10-Step Workflow:
 *  1. Receive user query + validate via domain guardrails & PII redaction.
 *  2. Generate query embedding via `gemini-embedding-2`.
 *  3. Vector similarity retrieval (pgvector / LocalVectorStore).
 *  4. BM25 keyword retrieval across all 20 HITS categories.
 *  5. Combine vector & BM25 scores.
 *  6. Retrieve Top 8 candidate chunks.
 *  7. Rerank the 8 candidates.
 *  8. Select Top 4 relevant chunks.
 *  9. Send Top 4 grounded chunks + ephemeral session memory + 4 agentic tools to Gemini (`gemini-4-hydrogen` / `gemini-4-neon`).
 * 10. Generate grounded answer with tappable citations `[Category | Page Title | Last synced]` or safe fallback (`+91-44-2747 4262`).
 */

import { AI_MODELS, routeModelForQuery } from '../../config/ai-models';
import { getEnvironmentConfig } from '../../config/environment';
import { evaluateDomainGuardrails } from '../../security/guardrails';
import { redactPII } from '../../security/pii-redaction';
import { ephemeralSessionMemory } from '../../memory/session-memory';
import { RagQueryMetadata, RetrievedChunkScore, SourceCitation, TokenUsageRecord } from '../../types/rag';
import { generateEmbedding } from '../embeddings/embeddingService';
import { extractTextFromInteraction, isGeminiConfigured, isModelInCooldown, runInteractionWithFallback } from '../gemini/geminiClient';
import { combineAndRerankCandidates, RetrievalMode } from '../reranking/reranker';
import { HITS_AGENT_TOOL_DECLARATIONS, invokeRegisteredTool } from '../tools/toolRegistry';
import { executeGetDatesTool } from '../tools/get-dates';
import { ensureKnowledgeIndexReady, getBm25Index, getKnowledgeChunks } from './ingestKnowledgeBase';
import { sharedVectorStore, VectorBackendType } from '../../vector-store/pgvectorStore';

export interface HybridRagRequest {
  query: string;
  sessionId?: string;
  language?: 'en' | 'ta';
  mode?: RetrievalMode;
  forceReasoning?: boolean;
  skipMemory?: boolean;
  skipTools?: boolean;
  retrievalOnly?: boolean;
  precomputedQueryEmbedding?: number[];
}

export interface HybridRagResponse {
  answer: string;
  bullets: string[];
  category: string;
  confidence: 'Verified' | 'Knowledge Base';
  fallbackUsed: boolean;
  insufficientContext: boolean;
  citations: SourceCitation[];
  retrievedChunks: RetrievedChunkScore[];
  candidateChunkIds: string[];
  selectedChunkIds: string[];
  relatedQuestions: string[];
  metadata: RagQueryMetadata;
}

const ADMISSIONS_FALLBACK_EN =
  'I could not find verified information for this specific enquiry in the available official HITS sources. Please contact the HITS Admissions Office directly at +91-44-2747 4262 or visit https://apply.hindustanuniv.ac.in/ for authoritative guidance.';

const ADMISSIONS_FALLBACK_TA =
  'கிடைக்கக்கூடிய அதிகாரப்பூர்வ HITS ஆதாரங்களில் இந்தக் கேள்விக்கான சரிபார்க்கப்பட்ட தகவலைக் கண்டறிய முடியவில்லை. துல்லியமான தகவலுக்கு HITS சேர்க்கை அலுவலகத்தை +91-44-2747 4262 என்ற எண்ணில் தொடர்பு கொள்ளவும் அல்லது https://apply.hindustanuniv.ac.in/ இணையதளத்தைப் பார்க்கவும்.';

export async function runHybridRagQuery(req: HybridRagRequest): Promise<HybridRagResponse> {
  const startTime = Date.now();
  const language: 'en' | 'ta' = req.language === 'ta' ? 'ta' : 'en';
  const mode: RetrievalMode = req.mode || 'hybrid_rerank';
  const sessionId = req.sessionId || `anon-${Date.now()}`;
  const cleanQuery = redactPII((req.query || '').trim());

  // 1. Domain Guardrail Validation
  const guardrail = evaluateDomainGuardrails(cleanQuery);
  if (!guardrail.allowed) {
    const refusalText =
      language === 'ta'
        ? guardrail.safeResponse?.ta || ADMISSIONS_FALLBACK_TA
        : guardrail.safeResponse?.en || ADMISSIONS_FALLBACK_EN;

    return {
      answer: refusalText,
      bullets: [
        'Scope: Hindustan Institute of Technology and Science (HITS) Official Admissions Only',
        'Admissions Helpline: +91-44-2747 4262 | https://hindustanuniv.ac.in/',
      ],
      category: 'Guardrail Policy',
      confidence: 'Verified',
      fallbackUsed: true,
      insufficientContext: true,
      citations: [
        {
          chunkId: 'policy-hits-admissions',
          category: 'Contact Information',
          pageTitle: 'HITS Official Admissions Helpline & Portal',
          lastSyncedAt: new Date().toISOString(),
          sourceUrl: 'https://hindustanuniv.ac.in/',
        },
      ],
      retrievedChunks: [],
      candidateChunkIds: [],
      selectedChunkIds: [],
      relatedQuestions: [
        'What are the B.Tech eligibility criteria at HITS?',
        'What scholarships are offered under Dr. K.C.G. Verghese Merit Scheme?',
        'When is the last date to apply for HITSEEE?',
      ],
      metadata: {
        modelUsed: 'guardrail-policy-engine',
        fallbackUsed: true,
        routeReason: guardrail.reason || 'Out-of-scope guardrail triggered',
        retrievalMode: 'guardrail',
        candidatesConsidered: 0,
        topKSelected: 0,
        latencyMs: Date.now() - startTime,
        toolCallsExecuted: [],
        language,
        vectorBackend: 'local_vector_store',
      },
    };
  }

  // Ensure Knowledge Base + Embeddings Index are ready (skip embedding work on keyword_only)
  let vectorBackend: VectorBackendType = await sharedVectorStore.getBackendType();
  if (mode !== 'keyword_only') {
    const indexStatus = await ensureKnowledgeIndexReady(false);
    vectorBackend = indexStatus.backend;
  }
  const allChunks = getKnowledgeChunks();
  const bm25 = getBm25Index();

  // 2 & 3. Query embedding -> Vector retrieval (skip if keyword_only ablation)
  let vectorHits: Array<{ chunk: (typeof allChunks)[number]; score: number }> = [];

  if (mode !== 'keyword_only' && (req.precomputedQueryEmbedding || isGeminiConfigured())) {
    const queryEmbedding = req.precomputedQueryEmbedding || (await generateEmbedding(cleanQuery, 'RETRIEVAL_QUERY', undefined, 0));
    if (queryEmbedding) {
      const vecSearch = await sharedVectorStore.searchByVector(queryEmbedding, 12);
      vectorBackend = vecSearch.backend;
      vectorHits = vecSearch.results;
    }
  }

  // 4. BM25 keyword retrieval (skip if vector_only ablation)
  const bm25Hits = mode !== 'vector_only' ? bm25.search(cleanQuery, 14) : [];

  // 5, 6, 7, 8. Combine scores -> Top 8 -> Rerank -> Top 4
  const { topCandidates8, topSelected4 } = combineAndRerankCandidates(
    cleanQuery,
    allChunks,
    vectorHits,
    bm25Hits,
    {
      mode,
      candidateLimit: 8,
      finalLimit: 4,
    }
  );

  // Determine if retrieved evidence is meaningful
  const topRelevance = topSelected4[0]?.rerankScore || 0;
  const minThreshold = mode === 'vector_only' ? 0.25 : 0.14;
  const hasRelevantContext = topSelected4.length > 0 && topRelevance >= minThreshold;

  const citations: SourceCitation[] = topSelected4.map((item) => ({
    chunkId: item.chunk.chunkId,
    category: item.chunk.category,
    pageTitle: item.chunk.pageTitle,
    lastSyncedAt: item.chunk.lastSyncedAt,
    sourceUrl: item.chunk.sourceUrl,
    relevanceScore: item.rerankScore,
  }));

  if (req.retrievalOnly) {
    return {
      answer: topSelected4.map((c) => c.chunk.content).join('\n\n'),
      bullets: topSelected4[0]?.chunk.bullets || [],
      category: topSelected4[0]?.chunk.category || 'General',
      confidence: hasRelevantContext ? 'Verified' : 'Knowledge Base',
      fallbackUsed: !hasRelevantContext,
      insufficientContext: !hasRelevantContext,
      citations,
      retrievedChunks: topSelected4,
      candidateChunkIds: topCandidates8.map((c) => c.chunk.chunkId),
      selectedChunkIds: topSelected4.map((c) => c.chunk.chunkId),
      relatedQuestions: [],
      metadata: {
        modelUsed: 'retrieval-only',
        fallbackUsed: false,
        routeReason: 'Evaluation retrieval pass',
        retrievalMode: mode,
        candidatesConsidered: topCandidates8.length,
        topKSelected: topSelected4.length,
        latencyMs: Date.now() - startTime,
        toolCallsExecuted: [],
        language,
        vectorBackend,
      },
    };
  }

  // Check if query asks about admission dates / deadlines to ensure authoritative IST status is always injected
  const isDateQuery = /\b(last date|deadline|when|exam date|counselling|counseling|opening date|closing date|hitseee date|commencement|தேதி|கடைசி)\b/i.test(
    cleanQuery
  );
  const liveDatesSnapshot = isDateQuery ? executeGetDatesTool({}) : null;

  // Ephemeral session memory (last 6 turns + summary)
  const memContext = !req.skipMemory ? ephemeralSessionMemory.getConversationContext(sessionId) : null;
  const routing = routeModelForQuery(cleanQuery, req.forceReasoning);
  const envCfg = getEnvironmentConfig();
  const toolCallsExecuted: string[] = [];
  let tokenUsage: TokenUsageRecord | undefined;
  let modelUsed = routing.primaryModel;
  let modelFallbackTriggered = false;
  let answerText = '';

  const contextBlock = topSelected4
    .map(
      (item, idx) =>
        `[Context #${idx + 1} | ID: ${item.chunk.chunkId} | Category: ${item.chunk.category} | Title: ${item.chunk.pageTitle} | Source: ${item.chunk.sourceUrl} | Last Synced: ${item.chunk.lastSyncedAt}]\n${item.chunk.content}`
    )
    .join('\n\n');

  const datesAuthorityNote = liveDatesSnapshot?.data
    ? `\n\nAUTHORITATIVE ASIA/KOLKATA DATE STATUS (Evaluated ${liveDatesSnapshot.data.evaluatedAtIST}):\n${JSON.stringify(
        liveDatesSnapshot.data,
        null,
        2
      )}`
    : '';

  const languageDirective =
    language === 'ta'
      ? 'Respond clearly in natural Tamil (தமிழ்) while keeping official English course codes, URLs, and phone numbers accurate.'
      : 'Respond clearly in English.';

  const systemInstruction = `You are the Official Intelligent Admission Enquiry System for Hindustan Institute of Technology and Science (HITS), Padur, Chennai, Tamil Nadu, India.

STRICT GROUNDING & SAFETY RULES:
1. Answer ONLY using the retrieved HITS context and validated tool outputs below.
2. NEVER invent fees, cutoff percentages, scholarship waivers, dates, deadlines, or university policies.
3. DEADLINE RULES (Asia/Kolkata):
   - Return only currently active, verified deadlines from get_dates or authoritative IST context.
   - If a deadline has passed, state clearly that it has passed and direct the applicant to https://apply.hindustanuniv.ac.in/.
   - Never reuse a previous academic year's deadline for the current cycle.
   - If no date can be verified, reply exactly: "Admission date could not be verified from the currently available official HITS sources. Please check the official admission portal for the latest notification."
4. INSUFFICIENT CONTEXT: If the retrieved context and tools do not contain sufficient verified information to answer accurately, clearly state that official information is unavailable and advise contacting the HITS Admissions Office at ${envCfg.hitsAdmissionsPhone} or visiting ${envCfg.hitsAdmissionPortalUrl}.
5. Never expose or predict calibrated confidence percentages.
6. ${languageDirective}

RETRIEVED TOP-4 HITS CONTEXT CHUNKS:
${contextBlock || 'No matching chunks retrieved.'}${datesAuthorityNote}`;

  const historyLines: string[] = [];
  if (memContext?.runningSummary) {
    historyLines.push(`Session Summary: ${memContext.runningSummary}`);
  }
  if (memContext && memContext.recentTurns.length > 0) {
    for (const turn of memContext.recentTurns.slice(-8)) {
      historyLines.push(`${turn.role === 'user' ? 'Student' : 'Assistant'}: ${turn.content}`);
    }
  }

  const userPrompt =
    historyLines.length > 0
      ? `Prior Conversation Context:\n${historyLines.join('\n')}\n\nCurrent Student Question: ${cleanQuery}`
      : cleanQuery;

  // 9 & 10. Generate Grounded Answer with Agentic Tool Loop via Gemini Interactions API
  const allCandidateModelsBlocked =
    isModelInCooldown(routing.primaryModel) && isModelInCooldown(routing.fallbackModel);

  if (isGeminiConfigured() && !allCandidateModelsBlocked && (hasRelevantContext || isDateQuery)) {
    try {
      const tools = req.skipTools ? undefined : HITS_AGENT_TOOL_DECLARATIONS;
      let interactionResult = await runInteractionWithFallback({
        primaryModel: routing.primaryModel,
        fallbackModel: routing.fallbackModel,
        systemInstruction,
        input: userPrompt,
        thinkingLevel: routing.thinkingLevel,
        tools,
      });

      modelUsed = interactionResult.modelUsed;
      modelFallbackTriggered = interactionResult.fallbackUsed;
      tokenUsage = interactionResult.tokenUsage;

      // Agentic tool-calling loop (up to 3 tool rounds)
      const turns: any[] = [{ role: 'user', content: userPrompt }];
      let currentInteraction = interactionResult.interaction;

      for (let round = 0; round < 3; round++) {
        const outputs = Array.isArray(currentInteraction?.outputs) ? currentInteraction.outputs : [];
        const functionCalls = outputs.filter((o: any) => o?.type === 'function_call');
        if (functionCalls.length === 0) {
          break;
        }

        const functionResultContents: any[] = [];
        for (const call of functionCalls) {
          const toolName = String(call.name || '');
          const callId = String(call.id || `${toolName}-${round}`);
          const toolArgs = (call.arguments && typeof call.arguments === 'object' ? call.arguments : {}) as Record<
            string,
            unknown
          >;

          const executed = invokeRegisteredTool(toolName, toolArgs);
          toolCallsExecuted.push(toolName);

          functionResultContents.push({
            type: 'function_result',
            call_id: callId,
            name: toolName,
            is_error: !executed.ok,
            result: JSON.stringify(executed.result),
          });
        }

        turns.push({ role: 'model', content: outputs });
        turns.push({ role: 'user', content: functionResultContents });

        const nextStep = await runInteractionWithFallback({
          primaryModel: modelUsed,
          fallbackModel: routing.fallbackModel,
          systemInstruction,
          input: turns,
          thinkingLevel: routing.thinkingLevel,
          tools,
        });

        currentInteraction = nextStep.interaction;
        modelFallbackTriggered = modelFallbackTriggered || nextStep.fallbackUsed;
        if (tokenUsage && nextStep.tokenUsage) {
          tokenUsage = {
            model: nextStep.modelUsed,
            inputTokens: tokenUsage.inputTokens + nextStep.tokenUsage.inputTokens,
            outputTokens: tokenUsage.outputTokens + nextStep.tokenUsage.outputTokens,
            totalTokens: tokenUsage.totalTokens + nextStep.tokenUsage.totalTokens,
            timestamp: nextStep.tokenUsage.timestamp,
          };
        }
      }

      answerText = extractTextFromInteraction(currentInteraction);
    } catch (err: any) {
      console.warn('[HybridRAG] Gemini synthesis fallback engaged:', err?.message || err);
      modelFallbackTriggered = true;
    }
  }

  // Deterministic grounded fallback if Gemini is offline/unavailable or context insufficient
  let insufficientContext = !hasRelevantContext && !isDateQuery;
  if (!answerText) {
    if (!hasRelevantContext && !isDateQuery) {
      insufficientContext = true;
      answerText = language === 'ta' ? ADMISSIONS_FALLBACK_TA : ADMISSIONS_FALLBACK_EN;
      modelUsed = 'grounded-fallback';
    } else if (isDateQuery && liveDatesSnapshot?.data) {
      const d = liveDatesSnapshot.data;
      if (d.activeDates.length > 0) {
        const list = d.activeDates
          .slice(0, 4)
          .map((item) => `• ${item.program} (${item.dateType}): ${item.displayDate} [${item.status}] — Source: ${item.officialSourceUrl}`)
          .join('\n');
        answerText =
          language === 'ta'
            ? `HITS அதிகாரப்பூர்வ சேர்க்கை தேதிகள் (Asia/Kolkata):\n${list}`
            : `Verified active HITS admission schedule (evaluated in Asia/Kolkata):\n${list}`;
      } else {
        answerText =
          d.expiredNotice ||
          d.verificationFallbackMessage ||
          (language === 'ta' ? ADMISSIONS_FALLBACK_TA : ADMISSIONS_FALLBACK_EN);
      }
      modelUsed = 'date-authority-engine';
    } else if (topSelected4[0]) {
      answerText = topSelected4[0].chunk.content;
      modelUsed = 'bm25-vector-grounded-fallback';
      modelFallbackTriggered = true;
    } else {
      insufficientContext = true;
      answerText = language === 'ta' ? ADMISSIONS_FALLBACK_TA : ADMISSIONS_FALLBACK_EN;
      modelUsed = 'grounded-fallback';
    }
  }

  // Store turn in ephemeral session memory (only when enabled)
  if (!req.skipMemory) {
    ephemeralSessionMemory.appendTurn(sessionId, 'user', cleanQuery, topSelected4[0]?.chunk.category, language);
    ephemeralSessionMemory.appendTurn(sessionId, 'assistant', answerText, topSelected4[0]?.chunk.category, language);
  }

  const primaryCategory = topSelected4[0]?.chunk.category || 'Admissions';
  const bullets = topSelected4[0]?.chunk.bullets || [];

  return {
    answer: answerText,
    bullets,
    category: primaryCategory,
    confidence: insufficientContext ? 'Knowledge Base' : 'Verified',
    fallbackUsed: modelFallbackTriggered || insufficientContext,
    insufficientContext,
    citations: insufficientContext
      ? [
          {
            chunkId: 'hits-admissions-office',
            category: 'Contact Information',
            pageTitle: 'HITS Admissions Office Official Helpline',
            lastSyncedAt: new Date().toISOString(),
            sourceUrl: 'https://apply.hindustanuniv.ac.in/',
          },
        ]
      : citations,
    retrievedChunks: topSelected4,
    candidateChunkIds: topCandidates8.map((c) => c.chunk.chunkId),
    selectedChunkIds: topSelected4.map((c) => c.chunk.chunkId),
    relatedQuestions: [
      'What is the eligibility criteria for B.Tech programs?',
      'How do I calculate tuition + hostel cost?',
      'When is the next HITSEEE exam date?',
    ],
    metadata: {
      modelUsed,
      fallbackUsed: modelFallbackTriggered,
      routeReason: routing.routeReason,
      retrievalMode: mode,
      candidatesConsidered: topCandidates8.length,
      topKSelected: topSelected4.length,
      latencyMs: Date.now() - startTime,
      tokenUsage,
      toolCallsExecuted,
      language,
      vectorBackend,
    },
  };
}
