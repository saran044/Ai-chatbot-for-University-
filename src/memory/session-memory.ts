/**
 * Ephemeral Session-Based Multi-Turn Memory (Upgrade 5)
 * - Isolated per sessionId
 * - Retains last 6 turns + short running summary
 * - Redacts PII before storing in memory
 * - Automatic TTL expiry + explicit reset/delete endpoint
 * - Zero permanent database storage of personal student conversations
 */

import { getEnvironmentConfig } from '../config/environment';
import { redactPII } from '../security/pii-redaction';

export interface SessionTurn {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  category?: string;
}

export interface EphemeralSessionState {
  sessionId: string;
  turns: SessionTurn[];
  runningSummary: string;
  language: 'en' | 'ta';
  createdAt: number;
  lastActiveAt: number;
}

class EphemeralSessionStore {
  private sessions = new Map<string, EphemeralSessionState>();
  private cleanupTimer: ReturnType<typeof setInterval> | null = null;

  constructor() {
    this.cleanupTimer = setInterval(() => {
      this.pruneExpired();
    }, 5 * 60 * 1000);
    if (this.cleanupTimer.unref) {
      this.cleanupTimer.unref();
    }
  }

  private normalizeSessionId(sessionId?: string): string {
    const clean = (sessionId || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
    return clean || 'anonymous-session';
  }

  pruneExpired(): number {
    const { sessionTtlMs } = getEnvironmentConfig();
    const now = Date.now();
    let removed = 0;
    for (const [id, session] of this.sessions.entries()) {
      if (now - session.lastActiveAt > sessionTtlMs) {
        this.sessions.delete(id);
        removed++;
      }
    }
    return removed;
  }

  getOrCreate(sessionId: string, language: 'en' | 'ta' = 'en'): EphemeralSessionState {
    this.pruneExpired();
    const id = this.normalizeSessionId(sessionId);
    const existing = this.sessions.get(id);
    if (existing) {
      existing.lastActiveAt = Date.now();
      existing.language = language;
      return existing;
    }

    const created: EphemeralSessionState = {
      sessionId: id,
      turns: [],
      runningSummary: '',
      language,
      createdAt: Date.now(),
      lastActiveAt: Date.now(),
    };
    this.sessions.set(id, created);
    return created;
  }

  appendTurn(
    sessionId: string,
    role: 'user' | 'assistant',
    content: string,
    category?: string,
    language: 'en' | 'ta' = 'en'
  ): EphemeralSessionState {
    const { maxSessionTurns } = getEnvironmentConfig();
    const session = this.getOrCreate(sessionId, language);
    const safeContent = redactPII(content).slice(0, 1200);

    session.turns.push({
      role,
      content: safeContent,
      timestamp: new Date().toISOString(),
      category,
    });

    // Keep sliding window of last 6 turns (12 messages max) and roll older turns into runningSummary
    const maxMessages = maxSessionTurns * 2;
    if (session.turns.length > maxMessages) {
      const overflow = session.turns.splice(0, session.turns.length - maxMessages);
      const overflowNotes = overflow
        .filter((t) => t.role === 'user')
        .map((t) => `${t.category ? `[${t.category}] ` : ''}${t.content.slice(0, 110)}`)
        .join('; ');
      if (overflowNotes) {
        const combined = session.runningSummary ? `${session.runningSummary} | ${overflowNotes}` : overflowNotes;
        session.runningSummary = combined.slice(-500);
      }
    }

    session.lastActiveAt = Date.now();
    return session;
  }

  getConversationContext(sessionId: string): {
    recentTurns: SessionTurn[];
    runningSummary: string;
    turnCount: number;
  } {
    const session = this.getOrCreate(sessionId);
    return {
      recentTurns: [...session.turns],
      runningSummary: session.runningSummary,
      turnCount: Math.ceil(session.turns.length / 2),
    };
  }

  resetSession(sessionId: string): boolean {
    const id = this.normalizeSessionId(sessionId);
    return this.sessions.delete(id);
  }

  getActiveSessionCount(): number {
    this.pruneExpired();
    return this.sessions.size;
  }
}

export const ephemeralSessionMemory = new EphemeralSessionStore();
