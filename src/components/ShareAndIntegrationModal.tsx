import React, { useState } from 'react';
import { 
  Share2, 
  Copy, 
  Check, 
  ExternalLink, 
  Database, 
  Sparkles, 
  KeyRound, 
  ShieldCheck, 
  X, 
  Globe,
  CheckCircle2,
  Server
} from 'lucide-react';
import firebaseConfig from '../../firebase-applet-config.json';

interface ShareAndIntegrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShareAndIntegrationModal: React.FC<ShareAndIntegrationModalProps> = ({ isOpen, onClose }) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);
  const [copiedProjectId, setCopiedProjectId] = useState(false);

  if (!isOpen) return null;

  const currentOrigin = typeof window !== 'undefined' && window.location.origin ? window.location.origin : 'https://ais-dev-6ets3lpehdadwrsv2xztdi-853953062159.asia-southeast1.run.app';
  const sharedUrl = "https://ais-pre-6ets3lpehdadwrsv2xztdi-853953062159.asia-southeast1.run.app";
  const [copiedDevLink, setCopiedDevLink] = useState(false);

  const handleCopy = (text: string, setCopied: (v: boolean) => void) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/30 border border-blue-400/30 flex items-center justify-center text-blue-400">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Share Application & Backend Integration</h3>
              <p className="text-xs text-slate-400">Public access links, Cloud Firestore backend & API credentials</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Section 1: Generated Public & Dev Links */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 flex items-center gap-1.5">
                <Globe className="w-4 h-4" />
                <span>Generated Application Links</span>
              </span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                Live & Deployed
              </span>
            </div>

            {/* Link 1: Active Primary Dev Instance */}
            <div className="p-3.5 bg-blue-50/50 border border-blue-200/80 rounded-xl flex items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold text-blue-900 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Primary Active Instance (Working Now)</span>
                </div>
                <div className="text-xs font-mono text-slate-900 truncate mt-0.5">{currentOrigin}</div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => handleCopy(currentOrigin, setCopiedDevLink)}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-colors flex items-center gap-1.5 shadow-xs"
                >
                  {copiedDevLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedDevLink ? 'Copied!' : 'Copy'}</span>
                </button>
                <a
                  href={currentOrigin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-blue-100 transition-colors"
                  title="Open in new tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Link 2: Shared Deployment Instance */}
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold text-slate-600">Shared Production URL</div>
                <div className="text-xs font-mono text-slate-700 truncate mt-0.5">{sharedUrl}</div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => handleCopy(sharedUrl, setCopiedLink)}
                  className="px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold text-xs transition-colors flex items-center gap-1.5 shadow-xs"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? 'Copied!' : 'Copy'}</span>
                </button>
                <a
                  href={sharedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors"
                  title="Open in new tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Section 2: Backend Cloud Database (Firestore) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 flex items-center gap-1.5">
                <Database className="w-4 h-4" />
                <span>Backend Cloud Database (Firestore)</span>
              </span>
              <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-blue-600" />
                Connected
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                <span className="text-[11px] text-slate-500 font-medium">Firebase Project ID</span>
                <div className="font-mono font-bold text-slate-900 flex items-center justify-between">
                  <span>{firebaseConfig.projectId}</span>
                  <button
                    onClick={() => handleCopy(firebaseConfig.projectId, setCopiedProjectId)}
                    className="text-blue-600 hover:text-blue-800"
                    title="Copy Project ID"
                  >
                    {copiedProjectId ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                <span className="text-[11px] text-slate-500 font-medium">Firestore Database ID</span>
                <div className="font-mono font-bold text-slate-900 truncate" title={firebaseConfig.firestoreDatabaseId}>
                  {firebaseConfig.firestoreDatabaseId || '(default)'}
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: API Key & Server Status */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
              <KeyRound className="w-4 h-4" />
              <span>API Key & Backend Architecture</span>
            </span>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900">Server-Side Gemini AI & Firestore Proxy</span>
                  <p className="text-slate-600 text-[11px] mt-0.5">
                    API keys (Gemini API & Firebase Auth) are securely retained server-side inside Cloud Run environment variables.
                  </p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center font-bold shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              </div>

              <div className="p-2.5 bg-white border border-slate-200 rounded-lg flex items-center justify-between font-mono text-[11px]">
                <div className="flex items-center gap-2">
                  <Server className="w-3.5 h-3.5 text-blue-600" />
                  <span className="text-slate-600">Client Web API Key:</span>
                  <span className="font-semibold text-slate-800">{firebaseConfig.apiKey.substring(0, 14)}...</span>
                </div>
                <button
                  onClick={() => handleCopy(firebaseConfig.apiKey, setCopiedKey)}
                  className="text-blue-600 hover:text-blue-800 font-sans font-bold text-[11px]"
                >
                  {copiedKey ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
