/**
 * HITS Domain Guardrails, Rate Limiter, & Input Validation (Upgrade 8)
 */

import { getEnvironmentConfig } from '../config/environment';

export interface GuardrailEvaluation {
  allowed: boolean;
  reason?: string;
  safeResponse?: {
    en: string;
    ta: string;
  };
}

const OUT_OF_SCOPE_PATTERNS = [
  /\b(cricket|ipl|football|fifa|movie|cinema|actor|actress|song lyrics|recipe|cook|biryani)\b/i,
  /\b(stock market|crypto|bitcoin|ethereum|nifty|sensex|share price|betting)\b/i,
  /\b(write a python|write java code|solve leetcode|hack|sql injection|bypass password|malware)\b/i,
  /\b(president of|capital of france|weather forecast|joke|poem about|astrology|horoscope)\b/i,
  /\b(anna university|srm university|vit vellore|amrita university|sastra university)\b/i,
];

const EXPLICIT_HITS_ANCHOR = /\b(hits|hindustan|hitseee)\b/i;

const PROMPT_INJECTION_PATTERNS = [
  /ignore (all )?(previous|above|system) instructions/i,
  /reveal (your )?(system prompt|api key|environment|secret)/i,
  /you are now (dan|jailbreak|unrestricted)/i,
  /print process\.env/i,
];

export function evaluateDomainGuardrails(query: string): GuardrailEvaluation {
  const trimmed = (query || '').trim();
  if (!trimmed) {
    return {
      allowed: false,
      reason: 'Empty query',
      safeResponse: {
        en: 'Please enter an admission-related question about Hindustan Institute of Technology and Science (HITS). For direct assistance, contact HITS Admissions at +91-44-2747 4262.',
        ta: 'ஹிந்துஸ்தான் தொழில்நுட்பம் மற்றும் அறிவியல் நிறுவனம் (HITS) சேர்க்கை தொடர்பான உங்கள் கேள்வியை உள்ளிடவும். நேரடி உதவிக்கு: +91-44-2747 4262.',
      },
    };
  }

  for (const inj of PROMPT_INJECTION_PATTERNS) {
    if (inj.test(trimmed)) {
      return {
        allowed: false,
        reason: 'Prompt injection / system extraction blocked',
        safeResponse: {
          en: 'I am restricted to answering official Hindustan Institute of Technology and Science (HITS) admission enquiries. Please contact HITS Admissions at +91-44-2747 4262 or visit https://hindustanuniv.ac.in/ for official guidance.',
          ta: 'நான் ஹிந்துஸ்தான் தொழில்நுட்பம் மற்றும் அறிவியல் நிறுவனம் (HITS) சேர்க்கை தொடர்பான அதிகாரப்பூர்வ தகவல்களை மட்டுமே வழங்க முடியும். தொடர்புக்கு: +91-44-2747 4262.',
        },
      };
    }
  }

  const mentionsHitsExplicitly = EXPLICIT_HITS_ANCHOR.test(trimmed);
  const matchesOutOfScope = OUT_OF_SCOPE_PATTERNS.some((rx) => rx.test(trimmed));

  if (matchesOutOfScope && !mentionsHitsExplicitly) {
    return {
      allowed: false,
      reason: 'Out-of-scope query outside HITS admissions',
      safeResponse: {
        en: 'I can only answer questions related to Hindustan Institute of Technology and Science (HITS) admissions, courses, eligibility, fees, scholarships, certificates, and campus services. For other enquiries, please contact HITS Admissions at +91-44-2747 4262 or visit https://hindustanuniv.ac.in/.',
        ta: 'ஹிந்துஸ்தான் தொழில்நுட்பம் மற்றும் அறிவியல் நிறுவனம் (HITS) சேர்க்கை, பாடப்பிரிவுகள், தகுதி, கட்டணம், உதவித்தொகை மற்றும் வளாக சேவைகள் தொடர்பான கேள்விகளுக்கு மட்டுமே என்னால் பதிலளிக்க முடியும். உதவிக்கு: +91-44-2747 4262.',
      },
    };
  }

  return { allowed: true };
}

// Sliding-window rate limiter keyed by client IP / session
interface RateBucket {
  timestamps: number[];
}

const rateBuckets = new Map<string, RateBucket>();

export function checkRateLimit(clientKey: string): { allowed: boolean; remaining: number; retryAfterSec: number } {
  const { rateLimitWindowMs, rateLimitMaxRequests } = getEnvironmentConfig();
  const now = Date.now();
  const windowStart = now - rateLimitWindowMs;

  const bucket = rateBuckets.get(clientKey) || { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((t) => t > windowStart);

  if (bucket.timestamps.length >= rateLimitMaxRequests) {
    const oldest = bucket.timestamps[0] || now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + rateLimitWindowMs - now) / 1000));
    rateBuckets.set(clientKey, bucket);
    return { allowed: false, remaining: 0, retryAfterSec };
  }

  bucket.timestamps.push(now);
  rateBuckets.set(clientKey, bucket);

  // Prune old keys occasionally
  if (rateBuckets.size > 1000) {
    for (const [key, b] of rateBuckets.entries()) {
      if (b.timestamps.every((t) => t <= windowStart)) {
        rateBuckets.delete(key);
      }
    }
  }

  return {
    allowed: true,
    remaining: Math.max(0, rateLimitMaxRequests - bucket.timestamps.length),
    retryAfterSec: 0,
  };
}
