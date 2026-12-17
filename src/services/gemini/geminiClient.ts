/**
 * Server-Side Gemini SDK Client Wrapper (Upgrade 1)
 *
 * Uses @google/genai v2.17.1 with:
 * - Standard `ai` client (Interactions API + Embeddings)
 * - Dedicated `audioAi` (`v1beta`) for `gemini-3.5-transcribe`
 * - Dedicated `liveAi` (`v1beta`) for `gemini-4-live` and `gemini-3.5-transcribe-live`
 * - Automatic model fallback (gemini-4-neon -> gemini-4-hydrogen) on 429/403/503
 * - Retry backoff & token usage tracking
 */

import { GoogleGenAI } from '@google/genai';
import { AI_MODELS } from '../../config/ai-models';
import { TokenUsageRecord } from '../../types/rag';

let standardClient: GoogleGenAI | null = null;
let v1BetaClient: GoogleGenAI | null = null;

function requireApiKey(): string | null {
  const key = process.env.GEMINI_API_KEY;
  return key && key.trim().length > 0 ? key.trim() : null;
}

export function isGeminiConfigured(): boolean {
  return requireApiKey() !== null;
}

export function getStandardAiClient(): GoogleGenAI | null {
  const apiKey = requireApiKey();
  if (!apiKey) return null;
  if (!standardClient) {
    standardClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        timeout: 12000,
        retryOptions: {
          attempts: 1,
        },
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return standardClient;
}

export function getAudioAndLiveAiClient(): GoogleGenAI | null {
  const apiKey = requireApiKey();
  if (!apiKey) return null;
  if (!v1BetaClient) {
    v1BetaClient = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        timeout: 15000,
        retryOptions: {
          attempts: 1,
        },
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return v1BetaClient;
}

const cumulativeTokenUsage = {
  totalCalls: 0,
  inputTokens: 0,
  outputTokens: 0,
  totalTokens: 0,
  byModel: {} as Record<string, { calls: number; inputTokens: number; outputTokens: number; totalTokens: number }>,
};

export function recordTokenUsage(model: string, usage: any): TokenUsageRecord {
  const inputTokens = Number(usage?.total_input_tokens ?? usage?.input_tokens ?? 0);
  const outputTokens = Number(usage?.total_output_tokens ?? usage?.output_tokens ?? 0);
  const totalTokens = Number(usage?.total_tokens ?? inputTokens + outputTokens);

  cumulativeTokenUsage.totalCalls += 1;
  cumulativeTokenUsage.inputTokens += inputTokens;
  cumulativeTokenUsage.outputTokens += outputTokens;
  cumulativeTokenUsage.totalTokens += totalTokens;

  if (!cumulativeTokenUsage.byModel[model]) {
    cumulativeTokenUsage.byModel[model] = { calls: 0, inputTokens: 0, outputTokens: 0, totalTokens: 0 };
  }
  cumulativeTokenUsage.byModel[model].calls += 1;
  cumulativeTokenUsage.byModel[model].inputTokens += inputTokens;
  cumulativeTokenUsage.byModel[model].outputTokens += outputTokens;
  cumulativeTokenUsage.byModel[model].totalTokens += totalTokens;

  return {
    model,
    inputTokens,
    outputTokens,
    totalTokens,
    timestamp: new Date().toISOString(),
  };
}

export function getTokenUsageSnapshot() {
  return {
    ...cumulativeTokenUsage,
    byModel: { ...cumulativeTokenUsage.byModel },
  };
}

export interface InteractionCallOptions {
  primaryModel?: string;
  fallbackModel?: string;
  systemInstruction: string;
  input: any;
  thinkingLevel?: 'low' | 'medium' | 'high';
  tools?: any[];
  responseFormat?: any;
  maxAttemptsPerModel?: number;
}

export interface InteractionCallResult {
  interaction: any;
  text: string;
  modelUsed: string;
  fallbackUsed: boolean;
  tokenUsage: TokenUsageRecord;
}

const modelCooldownUntil = new Map<string, number>();

export function isRateLimitOrQuotaError(err: any): boolean {
  const status = err?.status || err?.code || err?.error?.code;
  const msg = String(err?.message || err || '').toLowerCase();
  return (
    status === 429 ||
    msg.includes('429') ||
    msg.includes('resource_exhausted') ||
    msg.includes('rate limit') ||
    msg.includes('quota')
  );
}

export function isModelInCooldown(model: string): boolean {
  const until = modelCooldownUntil.get(model);
  if (!until) return false;
  if (Date.now() >= until) {
    modelCooldownUntil.delete(model);
    return false;
  }
  return true;
}

export function markModelCooldown(model: string, err: any): number {
  const msg = String(err?.message || err || '');
  let cooldownMs = 60_000;
  if (/per day|daily|limit:\s*20|\d+h\d+m/i.test(msg)) {
    // Cap in-process cooldown at 5 minutes so recovery is automatic when quota resets or key is updated
    cooldownMs = 5 * 60_000;
  } else {
    const match = msg.match(/retry in\s+(\d+(?:\.\d+)?)s/i) || msg.match(/retryDelay["':\s]+(\d+)s/i);
    if (match && match[1]) {
      cooldownMs = Math.min(Math.max(Math.ceil(Number(match[1])) * 1000, 15_000), 120_000);
    }
  }
  modelCooldownUntil.set(model, Date.now() + cooldownMs);
  return cooldownMs;
}

export function formatFriendlyGeminiError(err: any, fallbackMessage: string): string {
  if (isRateLimitOrQuotaError(err)) {
    return 'Gemini API free-tier quota limit reached (429). Please retry shortly or use the offline-safe grounded text fallback.';
  }
  const msg = String(err?.message || '');
  if (!msg || msg.startsWith('{') || msg.includes('"error":')) {
    return fallbackMessage;
  }
  return msg.slice(0, 220);
}

function isRetryableTransientStatus(err: any): boolean {
  if (isRateLimitOrQuotaError(err)) return false; // Never sleep/retry 429 on live interactive requests
  const status = err?.status || err?.code || err?.error?.code;
  return status === 503 || status === 500 || status === 504;
}

function isFallbackEligible(err: any): boolean {
  const status = err?.status || err?.code || err?.error?.code;
  const msg = String(err?.message || '').toLowerCase();
  return (
    isRateLimitOrQuotaError(err) ||
    status === 403 ||
    status === 404 ||
    status === 503 ||
    msg.includes('paid') ||
    msg.includes('permission') ||
    msg.includes('not found')
  );
}

export function extractTextFromInteraction(interaction: any): string {
  if (!interaction) return '';
  if (typeof interaction.output_text === 'string' && interaction.output_text.trim().length > 0) {
    return interaction.output_text.trim();
  }
  const outputs = Array.isArray(interaction.outputs) ? interaction.outputs : [];
  const textParts = outputs
    .filter((o: any) => o?.type === 'text' && typeof o.text === 'string')
    .map((o: any) => o.text);
  return textParts.join('\n').trim();
}

export async function runInteractionWithFallback(
  options: InteractionCallOptions
): Promise<InteractionCallResult> {
  const ai = getStandardAiClient();
  if (!ai) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }

  const primary = options.primaryModel || AI_MODELS.fast;
  const fallback = options.fallbackModel || AI_MODELS.fallback;
  const candidateModels = primary === fallback ? [primary] : [primary, fallback];
  const maxAttempts = options.maxAttemptsPerModel ?? 2;

  let lastError: unknown = null;

  for (let idx = 0; idx < candidateModels.length; idx++) {
    const model = candidateModels[idx];
    if (isModelInCooldown(model)) {
      lastError = new Error(`429 Cooldown active for ${model}`);
      continue;
    }

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      try {
        if (attempt > 0) {
          await new Promise((resolve) => setTimeout(resolve, 250 * attempt));
        }

        const params: any = {
          model,
          input: options.input,
          system_instruction: options.systemInstruction,
          generation_config: {
            thinking_level: options.thinkingLevel || 'low',
          },
          store: false,
        };

        if (options.tools && options.tools.length > 0) {
          params.tools = options.tools;
        }
        if (options.responseFormat) {
          params.response_format = options.responseFormat;
        }

        const interaction = await ai.interactions.create(params, {
          maxRetries: 0,
          timeout: 10000,
        } as any);
        const tokenUsage = recordTokenUsage(model, interaction.usage);
        const text = extractTextFromInteraction(interaction);

        return {
          interaction,
          text,
          modelUsed: model,
          fallbackUsed: idx > 0,
          tokenUsage,
        };
      } catch (err: any) {
        lastError = err;
        if (isRateLimitOrQuotaError(err)) {
          markModelCooldown(model, err);
        }
        if (isRetryableTransientStatus(err) && attempt + 1 < maxAttempts) {
          continue;
        }
        if (isFallbackEligible(err) && idx + 1 < candidateModels.length) {
          break; // advance immediately to fallback model
        }
        throw err;
      }
    }
  }

  throw lastError instanceof Error ? lastError : new Error('Gemini interaction failed across all configured models.');
}
