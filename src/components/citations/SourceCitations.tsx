/**
 * Source Citations Component (Upgrade 3)
 * Renders tappable mobile-visible chips on every admission response:
 *   [Category | Page Title | Last synced: <date/time>]
 * Opens the verified official HITS URL in a safe external tab (`rel="noopener noreferrer"`).
 */

import React from 'react';
import { ExternalLink, BookOpen } from 'lucide-react';
import { SourceCitation } from '../../types/rag';

interface SourceCitationsProps {
  citations?: SourceCitation[];
  fallbackSource?: string;
}

function formatSyncDate(isoOrDate: string): string {
  if (!isoOrDate) return 'Official Bulletin';
  const d = new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return isoOrDate;
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function sanitizeOfficialUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (
      parsed.protocol === 'https:' &&
      (parsed.hostname === 'hindustanuniv.ac.in' || parsed.hostname.endsWith('.hindustanuniv.ac.in'))
    ) {
      return parsed.toString();
    }
  } catch {
    // ignore malformed URL
  }
  return 'https://hindustanuniv.ac.in/';
}

export const SourceCitations: React.FC<SourceCitationsProps> = ({ citations, fallbackSource }) => {
  const list: SourceCitation[] =
    citations && citations.length > 0
      ? citations
      : fallbackSource
      ? [
          {
            chunkId: 'default-source',
            category: 'Official Source',
            pageTitle: fallbackSource,
            lastSyncedAt: new Date().toISOString(),
            sourceUrl: 'https://hindustanuniv.ac.in/',
          },
        ]
      : [];

  if (list.length === 0) return null;

  return (
    <div className="mt-3 pt-2.5 border-t border-slate-200/80 space-y-1.5">
      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
        <BookOpen className="w-3 h-3 text-blue-600" />
        <span>Verified Official HITS Sources ({list.length})</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {list.map((cite, idx) => {
          const safeHref = sanitizeOfficialUrl(cite.sourceUrl);
          return (
            <a
              key={`${cite.chunkId}-${idx}`}
              href={safeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-[11px] text-slate-700 hover:text-blue-900 transition-colors shadow-2xs max-w-full"
              title={`Open verified source: ${safeHref}`}
            >
              <span className="font-bold text-[#002147] shrink-0">{cite.category}</span>
              <span className="text-slate-300">|</span>
              <span className="truncate max-w-[190px] sm:max-w-[260px] font-medium">{cite.pageTitle}</span>
              <span className="text-slate-300 hidden sm:inline">|</span>
              <span className="text-[10px] text-slate-500 hidden sm:inline shrink-0">
                Last synced: {formatSyncDate(cite.lastSyncedAt)}
              </span>
              <ExternalLink className="w-3 h-3 text-blue-600 shrink-0" />
            </a>
          );
        })}
      </div>
    </div>
  );
};
