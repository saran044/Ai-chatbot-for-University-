import React from 'react';
import { X, Database, Cpu, ArrowRight, Layers, FileText, Sparkles, CheckCircle2, ShieldCheck, ExternalLink } from 'lucide-react';

interface RAGArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RAGArchitectureModal: React.FC<RAGArchitectureModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const pipelineSteps = [
    { step: '01', title: 'Official HITS Ingestion', desc: 'Collect verified records from hindustanuniv.ac.in and apply.hindustanuniv.ac.in across 20 categories.' },
    { step: '02', title: 'Metadata Chunking', desc: 'Split policies & course guides into chunks tagged with category, page title, source URL, and sync time.' },
    { step: '03', title: 'Gemini Embedding-2', desc: 'Generate 768-D embeddings using official gemini-embedding-2 (with query/document task tuning).' },
    { step: '04', title: 'PostgreSQL pgvector', desc: 'Store & query normalized vector embeddings via pgvector cosine distance (<=>) with local cache resilience.' },
    { step: '05', title: 'Hybrid Retrieval & Rerank', desc: 'Fuse vector similarity + Okapi BM25 scores -> Top 8 candidates -> Multi-signal Reranker -> Top 4 chunks.' },
    { step: '06', title: 'Agentic Function Calling', desc: 'Gemini 4 Hydrogen/Neon invokes deterministic tools: get_fee, check_eligibility, compare_courses, get_dates.' },
    { step: '07', title: 'Ephemeral Memory & Guardrails', desc: 'TTL-isolated 6-turn session context, PII redaction, and HITS-only non-hallucination safety checks.' },
    { step: '08', title: 'Tappable Citations & Voice', desc: 'Deliver grounded English/Tamil answers with verified source chips plus Gemini Live real-time voice.' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                RAG-Ready System Architecture
              </h2>
              <p className="text-xs text-blue-700 font-semibold">
                HITS AI Admission Assistant Pipeline
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="py-6 space-y-6 text-sm text-slate-700">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <p className="text-xs text-slate-600 leading-relaxed">
              This system implements a production-grade <strong>Retrieval-Augmented Generation (RAG)</strong> pattern. The frontend queries a local high-precision semantic matcher and/or connects to a backend vector pipeline with Gemini LLM. It guarantees strict university fact safety by refusing to hallucinate unverified admission details.
            </p>
          </div>

          {/* Pipeline Visual Steps */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              End-to-End Information Flow
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {pipelineSteps.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/30 transition-all flex items-start gap-3"
                >
                  <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-800 font-black text-xs flex items-center justify-center shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="font-bold text-xs text-slate-900">{item.title}</h4>
                    <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Integration Guide Snippet */}
          <div className="bg-slate-900 text-slate-200 p-4 rounded-xl font-mono text-xs space-y-2">
            <div className="text-amber-400 font-bold text-[11px]">
              // How to connect external Vector DB + LLM backend:
            </div>
            <div className="text-slate-400">
              1. Update `/src/data/knowledgeBase.ts` with new official PDFs<br/>
              2. POST `/api/chat` sends `query` + retrieved context chunks to `@google/genai`<br/>
              3. Set `GEMINI_API_KEY` in environment for dynamic LLM reasoning
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Project Ready for CSE Viva & Deployment</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-bold bg-blue-700 text-white hover:bg-blue-800"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
};
