import { HITS_KNOWLEDGE_BASE } from '../data/knowledgeBase';
import { ChatMessage, KnowledgeBaseItem } from '../types';
import { handleChatbotAdmissionDateQuery } from './admissionDatesService';

const CHAT_SESSION_STORAGE_KEY = 'hits_ephemeral_chat_session_id';

export function getActiveChatSessionId(): string {
  try {
    const existing = sessionStorage.getItem(CHAT_SESSION_STORAGE_KEY);
    if (existing) return existing;
    const generated = `hits-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem(CHAT_SESSION_STORAGE_KEY, generated);
    return generated;
  } catch {
    return `hits-${Date.now()}`;
  }
}

export async function resetChatSession(): Promise<void> {
  const sessionId = getActiveChatSessionId();
  try {
    await fetch('/api/chat/session/reset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId }),
    });
  } catch {
    // Non-fatal if offline
  }
  try {
    const fresh = `hits-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem(CHAT_SESSION_STORAGE_KEY, fresh);
  } catch {
    // ignore storage restriction
  }
}

interface SearchResult {
  item: KnowledgeBaseItem;
  score: number;
}

export function searchKnowledgeBase(query: string): SearchResult[] {
  const normalizedQuery = query.toLowerCase().trim();
  const queryTokens = normalizedQuery
    .replace(/[^\w\s]/gi, ' ')
    .split(/\s+/)
    .filter(t => t.length > 2);

  if (queryTokens.length === 0) return [];

  const results: SearchResult[] = [];

  for (const item of HITS_KNOWLEDGE_BASE) {
    let score = 0;
    const questionLower = item.question.toLowerCase();
    const answerLower = item.answer.toLowerCase();
    const categoryLower = item.category.toLowerCase();
    const keywordsLower = item.keywords.map(k => k.toLowerCase());

    // Exact question match
    if (questionLower === normalizedQuery) {
      score += 100;
    } else if (questionLower.includes(normalizedQuery)) {
      score += 60;
    }

    // Category match
    if (normalizedQuery.includes(categoryLower)) {
      score += 35;
    }

    // Keyword checks
    for (const kw of keywordsLower) {
      if (normalizedQuery.includes(kw)) {
        score += 25;
      }
      for (const token of queryTokens) {
        if (kw.includes(token) || token.includes(kw)) {
          score += 15;
        }
      }
    }

    // Token occurrences in question and answer
    for (const token of queryTokens) {
      if (questionLower.includes(token)) {
        score += 12;
      }
      if (answerLower.includes(token)) {
        score += 5;
      }
    }

    // Boost verified and flagship topics
    if (item.verified) {
      score += 5;
    }

    if (score > 12) {
      results.push({ item, score });
    }
  }

  return results.sort((a, b) => b.score - a.score);
}

export async function askHITSAssistant(
  userQuery: string,
  history: ChatMessage[] = [],
  language: 'en' | 'ta' = 'en'
): Promise<ChatMessage> {
  const trimmed = userQuery.trim();
  const dateResponse = handleChatbotAdmissionDateQuery(trimmed);
  const localMatches = searchKnowledgeBase(trimmed);
  const sessionId = getActiveChatSessionId();

  // If specific date/deadline inquiry matched authoritative date response
  if (dateResponse) {
    // If the deadline is expired or extended, return the verified date response directly to avoid LLM hallucination
    if (dateResponse.hasExpiredDeadline || dateResponse.hasActiveExtension || trimmed.toLowerCase().includes('last date') || trimmed.toLowerCase().includes('deadline')) {
      return {
        id: `msg-${Date.now()}`,
        role: 'assistant',
        content: dateResponse.content,
        bullets: dateResponse.bullets,
        source: dateResponse.source,
        confidence: dateResponse.confidence,
        category: 'Admission Deadlines & Dates',
        relatedQuestions: [
          'What are the entrance examination and counselling dates?',
          'How do I apply on the official HITS admission portal?',
          'What documents are required for counseling verification?'
        ],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
    }
  }

  // Attempt server-side RAG LLM call if available
  try {
    const contextItems = dateResponse ? [
      {
        question: 'Official HITS Admission Dates & Deadlines',
        answer: dateResponse.content,
        bullets: dateResponse.bullets,
        source: dateResponse.source,
        category: 'Admission Dates'
      },
      ...localMatches.slice(0, 2).map(m => ({
        question: m.item.question,
        answer: m.item.answer,
        bullets: m.item.bullets,
        source: m.item.source,
        category: m.item.category
      }))
    ] : localMatches.slice(0, 3).map(m => ({
      question: m.item.question,
      answer: m.item.answer,
      bullets: m.item.bullets,
      source: m.item.source,
      category: m.item.category
    }));

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({
        query: trimmed,
        sessionId,
        language,
        history: history.slice(-6).map(h => ({ role: h.role, content: h.content })),
        context: contextItems
      }),
    }).finally(() => clearTimeout(timeoutId));

    if (response.ok) {
      const data = await response.json();
      if (data && data.content) {
        return {
          id: `msg-${Date.now()}`,
          role: 'assistant',
          content: data.content,
          bullets: data.bullets || (localMatches[0]?.item.bullets),
          source: data.source || (localMatches[0]?.item.source) || 'HITS Official Information',
          citations: Array.isArray(data.citations) ? data.citations : undefined,
          language,
          confidence: data.confidence || (localMatches[0]?.item.verified ? 'Verified' : 'Knowledge Base'),
          category: data.category || (localMatches[0]?.item.category) || 'General',
          relatedQuestions: data.relatedQuestions || (localMatches[0]?.item.relatedQuestions) || [
            'What is the admission procedure at HITS?',
            'What are the hostel and campus facilities?',
            'How can I check my eligibility for courses?'
          ],
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
      }
    }
  } catch {
    // Gracefully proceed to deterministic local RAG matching if server is offline or no external key
  }

  // Fallback to High-Precision Local Knowledge Base RAG
  if (localMatches.length > 0) {
    const topMatch = localMatches[0].item;
    return {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      content: topMatch.answer,
      bullets: topMatch.bullets,
      source: topMatch.source,
      confidence: topMatch.verified ? 'Verified' : 'Knowledge Base',
      category: topMatch.category,
      relatedQuestions: topMatch.relatedQuestions || [
        'How do I apply for admission?',
        'What are the scholarship opportunities?',
        'What documents are required?'
      ],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  }

  // Strict AI Safety / Accuracy Rule: Unknown or unverified university data
  return {
    id: `msg-${Date.now()}`,
    role: 'assistant',
    content: "I couldn't find verified information for this question in the HITS knowledge base. To maintain strict accuracy, I do not estimate or invent admission facts. Please contact the relevant HITS department directly for the latest official information.",
    bullets: [
      'Central Admissions Helpline: 1800 425 44 38 (Toll Free)',
      'Direct Phone: +91 44 2747 4262 / 4395',
      'Official Admission Email: admission@hindustanuniv.ac.in',
      'Campus Address: Rajiv Gandhi Salai (OMR), Padur, Kelambakkam, Chennai - 603103'
    ],
    source: 'HITS Admissions Desk Safety Protocol',
    confidence: 'Verified',
    category: 'Contact Information',
    relatedQuestions: [
      'How do I apply for admission at HITS Chennai?',
      'What is the eligibility criteria for B.Tech programs?',
      'What scholarships are offered at HITS?'
    ],
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
}
