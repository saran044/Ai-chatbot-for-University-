/**
 * Okapi BM25 Keyword Retriever (Upgrade 2)
 * Performs tokenized lexical retrieval with IDF weighting across all HITS knowledge chunks.
 */

import { RagDocumentChunk } from '../../types/rag';

const STOP_WORDS = new Set([
  'the', 'is', 'at', 'which', 'on', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'for', 'with',
  'what', 'how', 'when', 'where', 'who', 'can', 'i', 'do', 'does', 'are', 'be', 'my', 'me',
  'about', 'please', 'tell', 'give', 'there', 'any', 'from', 'this', 'that', 'it', 'if',
]);

export function tokenizeForBm25(text: string): string[] {
  return (text || '')
    .toLowerCase()
    .replace(/[^a-z0-9.\u0b80-\u0bff]+/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^\.+|\.+$/g, ''))
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

export interface Bm25Hit {
  chunk: RagDocumentChunk;
  rawScore: number;
  normalizedScore: number;
}

export class Bm25Retriever {
  private chunks: RagDocumentChunk[] = [];
  private docTokens: string[][] = [];
  private docTermFreqs: Array<Map<string, number>> = [];
  private docLengths: number[] = [];
  private avgDocLength = 1;
  private idf = new Map<string, number>();

  private readonly k1 = 1.5;
  private readonly b = 0.75;

  constructor(chunks: RagDocumentChunk[]) {
    this.index(chunks);
  }

  index(chunks: RagDocumentChunk[]): void {
    this.chunks = chunks;
    this.docTokens = [];
    this.docTermFreqs = [];
    this.docLengths = [];
    this.idf.clear();

    const docFreq = new Map<string, number>();
    let totalLen = 0;

    for (const chunk of chunks) {
      const combinedText = `${chunk.category} ${chunk.pageTitle} ${chunk.keywords.join(' ')} ${chunk.content}`;
      const tokens = tokenizeForBm25(combinedText);
      const tf = new Map<string, number>();
      const seen = new Set<string>();

      for (const token of tokens) {
        tf.set(token, (tf.get(token) || 0) + 1);
        if (!seen.has(token)) {
          seen.add(token);
          docFreq.set(token, (docFreq.get(token) || 0) + 1);
        }
      }

      this.docTokens.push(tokens);
      this.docTermFreqs.push(tf);
      this.docLengths.push(tokens.length);
      totalLen += tokens.length;
    }

    const N = Math.max(1, chunks.length);
    this.avgDocLength = totalLen / N || 1;

    for (const [term, df] of docFreq.entries()) {
      const score = Math.log(1 + (N - df + 0.5) / (df + 0.5));
      this.idf.set(term, score);
    }
  }

  search(query: string, topK = 16): Bm25Hit[] {
    const queryTokens = tokenizeForBm25(query);
    if (queryTokens.length === 0 || this.chunks.length === 0) {
      return [];
    }

    const hits: Bm25Hit[] = [];

    for (let i = 0; i < this.chunks.length; i++) {
      const tfMap = this.docTermFreqs[i];
      const dl = this.docLengths[i];
      let score = 0;

      for (const qt of queryTokens) {
        const tf = tfMap.get(qt) || 0;
        if (tf === 0) continue;
        const termIdf = this.idf.get(qt) || 0;
        const denom = tf + this.k1 * (1 - this.b + this.b * (dl / this.avgDocLength));
        score += termIdf * ((tf * (this.k1 + 1)) / denom);
      }

      // Bonus for exact phrase presence in pageTitle or keywords
      const qLower = query.toLowerCase();
      const chunk = this.chunks[i];
      if (chunk.keywords.some((kw) => kw.length > 2 && qLower.includes(kw.toLowerCase()))) {
        score += 1.25;
      }

      if (score > 0) {
        hits.push({
          chunk,
          rawScore: score,
          normalizedScore: score,
        });
      }
    }

    hits.sort((a, b) => b.rawScore - a.rawScore);
    const maxScore = hits[0]?.rawScore || 1;
    return hits.slice(0, topK).map((h) => ({
      ...h,
      normalizedScore: maxScore > 0 ? h.rawScore / maxScore : 0,
    }));
  }
}
