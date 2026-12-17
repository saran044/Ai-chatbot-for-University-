/**
 * Automatic PII Redaction & Safe Logging Utility (Upgrade 8)
 * Redacts Indian phone numbers, 12-digit Aadhaar-style numbers, PAN/passport IDs,
 * email addresses, and raw base64 document payloads prior to telemetry/logging.
 */

const INDIAN_PHONE_REGEX = /(?:\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}\b/g;
const GENERIC_PHONE_REGEX = /\b(?:\+?\d{1,3}[\s-]?)?\(?\d{3,4}\)?[\s-]?\d{3,4}[\s-]?\d{4}\b/g;
const AADHAAR_REGEX = /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g;
const PAN_REGEX = /\b[A-Z]{5}\d{4}[A-Z]\b/g;
const EMAIL_REGEX = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
const BASE64_DATA_URI_REGEX = /data:[a-zA-Z0-9/+.-]+;base64,[A-Za-z0-9+/=]{32,}/g;
const LONG_BASE64_REGEX = /\b[A-Za-z0-9+/]{120,}={0,2}\b/g;
const APP_REF_REGEX = /\bHITS(?:202\d|APP|REF)[A-Z0-9-]{4,}\b/gi;

// Preserve HITS public contact numbers and official emails so official citations stay intact
const ALLOWED_PUBLIC_TOKENS = new Set([
  '+91-44-2747 4262',
  '1800 425 44 38',
  'admission@hindustanuniv.ac.in',
  'info@hindustanuniv.ac.in',
  'registrar@hindustanuniv.ac.in',
]);

export function redactPII(input: string): string {
  if (!input || typeof input !== 'string') return '';

  let sanitized = input;

  sanitized = sanitized.replace(BASE64_DATA_URI_REGEX, '[REDACTED_DOCUMENT_PAYLOAD]');
  sanitized = sanitized.replace(LONG_BASE64_REGEX, '[REDACTED_BINARY_STRING]');

  sanitized = sanitized.replace(EMAIL_REGEX, (match) => {
    return ALLOWED_PUBLIC_TOKENS.has(match.toLowerCase()) ? match : '[REDACTED_EMAIL]';
  });

  sanitized = sanitized.replace(AADHAAR_REGEX, (match) => {
    const digits = match.replace(/\D/g, '');
    return digits.length === 12 ? '[REDACTED_ID_12D]' : match;
  });

  sanitized = sanitized.replace(PAN_REGEX, '[REDACTED_GOV_ID]');
  sanitized = sanitized.replace(APP_REF_REGEX, '[REDACTED_APP_ID]');

  sanitized = sanitized.replace(INDIAN_PHONE_REGEX, (match) => {
    return ALLOWED_PUBLIC_TOKENS.has(match.trim()) ? match : '[REDACTED_PHONE]';
  });

  sanitized = sanitized.replace(GENERIC_PHONE_REGEX, (match) => {
    const normalized = match.trim();
    if (ALLOWED_PUBLIC_TOKENS.has(normalized)) return match;
    const digits = normalized.replace(/\D/g, '');
    if (digits.length >= 10) return '[REDACTED_PHONE]';
    return match;
  });

  return sanitized;
}

export function sanitizeObjectForLog(value: unknown, depth = 0): unknown {
  if (depth > 4) return '[TRUNCATED]';
  if (value === null || value === undefined) return value;
  if (typeof value === 'string') {
    const cleaned = redactPII(value);
    return cleaned.length > 300 ? `${cleaned.slice(0, 300)}...` : cleaned;
  }
  if (typeof value === 'number' || typeof value === 'boolean') return value;
  if (Array.isArray(value)) {
    return value.slice(0, 20).map((item) => sanitizeObjectForLog(item, depth + 1));
  }
  if (typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(obj)) {
      const lower = k.toLowerCase();
      if (
        lower.includes('base64') ||
        lower.includes('apikey') ||
        lower.includes('api_key') ||
        lower.includes('secret') ||
        lower.includes('password') ||
        lower.includes('token') ||
        lower === 'dob' ||
        lower === 'dateofbirth' ||
        lower === 'aadhaar' ||
        lower === 'phone' ||
        lower === 'email'
      ) {
        out[k] = '[REDACTED_SENSITIVE_FIELD]';
      } else {
        out[k] = sanitizeObjectForLog(v, depth + 1);
      }
    }
    return out;
  }
  return '[UNKNOWN]';
}
