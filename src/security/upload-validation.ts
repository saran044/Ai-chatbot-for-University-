/**
 * File Upload Validation (MIME, Magic-Byte Signature, and Size Enforcement)
 * Upgrade 8: Prevents spoofing, oversized uploads, and unsupported file types.
 */

export interface UploadValidationResult {
  valid: boolean;
  sanitizedFileName: string;
  detectedMimeType: string;
  sizeBytes: number;
  error?: string;
}

const MAX_DOCUMENT_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_AUDIO_BYTES = 12 * 1024 * 1024; // 12 MB

const ALLOWED_DOCUMENT_MIMES = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
]);

const ALLOWED_AUDIO_MIMES = new Set([
  'audio/webm',
  'audio/wav',
  'audio/x-wav',
  'audio/ogg',
  'audio/mpeg',
  'audio/mp3',
  'audio/mp4',
]);

export function sanitizeUploadFilename(name: string): string {
  const base = (name || 'upload')
    .replace(/[/\\]/g, '_')
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .slice(0, 120);
  return base || 'upload.bin';
}

export function extractRawBase64AndMime(input: string, fallbackMime = 'image/jpeg'): {
  mimeType: string;
  rawBase64: string;
} {
  const match = input.match(/^data:([a-zA-Z0-9/+.-]+(?:;[a-zA-Z0-9=.-]+)*);base64,(.+)$/);
  if (match) {
    const cleanMime = match[1].split(';')[0].trim().toLowerCase();
    return { mimeType: cleanMime, rawBase64: match[2].trim() };
  }
  return { mimeType: fallbackMime.split(';')[0].trim().toLowerCase(), rawBase64: input.trim() };
}

function detectMagicBytes(buffer: Buffer): string | null {
  if (buffer.length < 4) return null;

  // PDF: %PDF-
  if (buffer[0] === 0x25 && buffer[1] === 0x50 && buffer[2] === 0x44 && buffer[3] === 0x46) {
    return 'application/pdf';
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) {
    return 'image/png';
  }
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'image/jpeg';
  }
  // WebP: RIFF....WEBP
  if (
    buffer.length >= 12 &&
    buffer.slice(0, 4).toString('ascii') === 'RIFF' &&
    buffer.slice(8, 12).toString('ascii') === 'WEBP'
  ) {
    return 'image/webp';
  }
  // WAV: RIFF....WAVE
  if (
    buffer.length >= 12 &&
    buffer.slice(0, 4).toString('ascii') === 'RIFF' &&
    buffer.slice(8, 12).toString('ascii') === 'WAVE'
  ) {
    return 'audio/wav';
  }
  // WebM / Matroska: 1A 45 DF A3
  if (buffer[0] === 0x1a && buffer[1] === 0x45 && buffer[2] === 0xdf && buffer[3] === 0xa3) {
    return 'audio/webm';
  }
  // OGG: OggS
  if (buffer.slice(0, 4).toString('ascii') === 'OggS') {
    return 'audio/ogg';
  }
  // MP3: ID3 or frame sync
  if (buffer.slice(0, 3).toString('ascii') === 'ID3' || (buffer[0] === 0xff && (buffer[1] & 0xe0) === 0xe0)) {
    return 'audio/mpeg';
  }

  return null;
}

export function validateDocumentUpload(
  base64Data: string,
  declaredMimeType?: string,
  fileName?: string
): UploadValidationResult {
  const sanitizedFileName = sanitizeUploadFilename(fileName || 'certificate');
  if (!base64Data || typeof base64Data !== 'string') {
    return {
      valid: false,
      sanitizedFileName,
      detectedMimeType: 'unknown',
      sizeBytes: 0,
      error: 'Document data payload is missing.',
    };
  }

  const { mimeType, rawBase64 } = extractRawBase64AndMime(base64Data, declaredMimeType || 'image/jpeg');
  if (!ALLOWED_DOCUMENT_MIMES.has(mimeType)) {
    return {
      valid: false,
      sanitizedFileName,
      detectedMimeType: mimeType,
      sizeBytes: 0,
      error: `Unsupported file MIME type "${mimeType}". Allowed: PDF, JPEG, PNG, WebP.`,
    };
  }

  let buffer: Buffer;
  try {
    buffer = Buffer.from(rawBase64, 'base64');
  } catch {
    return {
      valid: false,
      sanitizedFileName,
      detectedMimeType: mimeType,
      sizeBytes: 0,
      error: 'Malformed base64 document payload.',
    };
  }

  if (buffer.length === 0) {
    return {
      valid: false,
      sanitizedFileName,
      detectedMimeType: mimeType,
      sizeBytes: 0,
      error: 'Uploaded file is empty.',
    };
  }

  if (buffer.length > MAX_DOCUMENT_BYTES) {
    return {
      valid: false,
      sanitizedFileName,
      detectedMimeType: mimeType,
      sizeBytes: buffer.length,
      error: `File exceeds maximum allowed limit of 10 MB (${(buffer.length / (1024 * 1024)).toFixed(2)} MB).`,
    };
  }

  const magicMime = detectMagicBytes(buffer);
  if (!magicMime || !ALLOWED_DOCUMENT_MIMES.has(magicMime)) {
    return {
      valid: false,
      sanitizedFileName,
      detectedMimeType: magicMime || 'unrecognized',
      sizeBytes: buffer.length,
      error: 'File signature failed magic-byte verification for PDF, JPEG, PNG, or WebP.',
    };
  }

  return {
    valid: true,
    sanitizedFileName,
    detectedMimeType: magicMime,
    sizeBytes: buffer.length,
  };
}

export function validateAudioUpload(
  base64Audio: string,
  declaredMimeType?: string,
  fileName?: string
): UploadValidationResult {
  const sanitizedFileName = sanitizeUploadFilename(fileName || 'voice_query.webm');
  if (!base64Audio || typeof base64Audio !== 'string') {
    return {
      valid: false,
      sanitizedFileName,
      detectedMimeType: 'unknown',
      sizeBytes: 0,
      error: 'Audio payload is missing.',
    };
  }

  const { mimeType, rawBase64 } = extractRawBase64AndMime(base64Audio, declaredMimeType || 'audio/webm');
  if (!ALLOWED_AUDIO_MIMES.has(mimeType)) {
    return {
      valid: false,
      sanitizedFileName,
      detectedMimeType: mimeType,
      sizeBytes: 0,
      error: `Unsupported audio format "${mimeType}". Allowed: WebM, WAV, OGG, MP3, MP4.`,
    };
  }

  const buffer = Buffer.from(rawBase64, 'base64');
  if (buffer.length === 0 || buffer.length > MAX_AUDIO_BYTES) {
    return {
      valid: false,
      sanitizedFileName,
      detectedMimeType: mimeType,
      sizeBytes: buffer.length,
      error: buffer.length === 0 ? 'Audio recording is empty.' : 'Audio file exceeds 12 MB limit.',
    };
  }

  const magicMime = detectMagicBytes(buffer) || mimeType;
  return {
    valid: true,
    sanitizedFileName,
    detectedMimeType: magicMime,
    sizeBytes: buffer.length,
  };
}
