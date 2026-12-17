/**
 * Server & Application Environment Configuration
 * Never hardcode API keys or credentials; read strictly from process.env.
 */

export interface AppEnvironmentConfig {
  port: number;
  nodeEnv: string;
  geminiApiKeyConfigured: boolean;
  databaseUrl?: string;
  vectorDatabaseUrl?: string;
  hitsAdmissionsPhone: string;
  hitsAdmissionsEmail: string;
  hitsOfficialSiteUrl: string;
  hitsAdmissionPortalUrl: string;
  sessionTtlMs: number;
  maxSessionTurns: number;
  rateLimitWindowMs: number;
  rateLimitMaxRequests: number;
}

export function getEnvironmentConfig(): AppEnvironmentConfig {
  return {
    port: Number(process.env.PORT || 3000),
    nodeEnv: process.env.NODE_ENV || 'development',
    geminiApiKeyConfigured: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 0),
    databaseUrl: process.env.DATABASE_URL || undefined,
    vectorDatabaseUrl: process.env.VECTOR_DATABASE_URL || process.env.DATABASE_URL || undefined,
    hitsAdmissionsPhone: process.env.HITS_ADMISSIONS_PHONE || '+91-44-2747 4262',
    hitsAdmissionsEmail: process.env.HITS_ADMISSIONS_EMAIL || 'admission@hindustanuniv.ac.in',
    hitsOfficialSiteUrl: 'https://hindustanuniv.ac.in/',
    hitsAdmissionPortalUrl: 'https://apply.hindustanuniv.ac.in/',
    sessionTtlMs: Number(process.env.SESSION_TTL_MS || 30 * 60 * 1000), // 30 minutes ephemeral memory
    maxSessionTurns: 6,
    rateLimitWindowMs: 60 * 1000, // 1 minute
    rateLimitMaxRequests: Number(process.env.RATE_LIMIT_MAX_RPM || 60),
  };
}
