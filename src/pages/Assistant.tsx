import React, { useState, useEffect } from 'react';
import { PageType } from '../types';
import { ChatWindow } from '../components/ChatWindow';
import { AdmissionJourneySimulator } from '../components/AdmissionJourneySimulator';
import { SmartCertificateDetector } from '../components/SmartCertificateDetector';
import { 
  GraduationCap, 
  ArrowLeft, 
  Sparkles, 
  ShieldCheck, 
  BookOpen, 
  HelpCircle,
  ExternalLink,
  Layers,
  Compass,
  FileCheck,
  Bot
} from 'lucide-react';

interface AssistantProps {
  onNavigate: (page: PageType, hash?: string) => void;
  initialPrompt?: string;
  onClearInitialPrompt?: () => void;
  onOpenArchitecture?: () => void;
}

export type AssistantTab = 'chat' | 'journey' | 'certificates';

export const Assistant: React.FC<AssistantProps> = ({
  onNavigate,
  initialPrompt,
  onClearInitialPrompt,
  onOpenArchitecture
}) => {
  const [activeTab, setActiveTab] = useState<AssistantTab>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.toLowerCase();
      if (hash.includes('journey') || hash.includes('simulator') || hash.includes('roadmap')) {
        return 'journey';
      }
      if (hash.includes('certificate') || hash.includes('detector') || hash.includes('document')) {
        return 'certificates';
      }
    }
    return 'chat';
  });

  // Listen for hash navigation changes
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash.includes('journey') || hash.includes('simulator') || hash.includes('roadmap')) {
        setActiveTab('journey');
      } else if (hash.includes('certificate') || hash.includes('detector') || hash.includes('document')) {
        setActiveTab('certificates');
      } else if (hash.includes('chat') || hash.includes('assistant')) {
        setActiveTab('chat');
      }
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleTabChange = (tab: AssistantTab) => {
    setActiveTab(tab);
    if (tab === 'journey') {
      window.location.hash = 'journey-simulator';
    } else if (tab === 'certificates') {
      window.location.hash = 'certificate-detector';
    } else {
      window.location.hash = 'assistant';
    }
  };

  const handleAskAIWithPrompt = (prompt: string) => {
    setActiveTab('chat');
    window.location.hash = 'assistant';
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900 pb-12">
      {/* Top Academic Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('admissions')}
              className="font-semibold text-blue-700 hover:text-blue-900 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Admissions Hub</span>
            </button>
            <span className="text-slate-300">/</span>
            <span className="text-slate-600 font-medium hidden sm:inline">
              Official HITS AI Admissions Portal
            </span>
          </div>

          {/* Feature 1 & 2 Tab Switcher Pills */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => handleTabChange('chat')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'chat'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Bot className="w-3.5 h-3.5" />
              <span>AI Chat Assistant</span>
            </button>

            <button
              type="button"
              onClick={() => handleTabChange('journey')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'journey'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Compass className="w-3.5 h-3.5 text-cyan-400" />
              <span>Admission Journey Simulator</span>
            </button>

            <button
              type="button"
              onClick={() => handleTabChange('certificates')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'certificates'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Certificate Error Detector</span>
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-[11px]">Strict Fact Safety Guard</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activeTab === 'chat' && (
          <>
            <ChatWindow
              initialPrompt={initialPrompt}
              onClearInitialPrompt={onClearInitialPrompt}
              onNavigateToAdmissions={() => onNavigate('admissions')}
              onOpenJourneySimulator={() => handleTabChange('journey')}
              onOpenCertificateDetector={() => handleTabChange('certificates')}
            />

            {/* Informational Guidance Cards below the chat window */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div 
                onClick={() => handleTabChange('journey')}
                className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs hover:border-blue-300 hover:shadow-xs transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-cyan-600" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      Admission Journey Simulator
                    </h4>
                  </div>
                  <span className="text-[10px] font-bold text-blue-600 group-hover:translate-x-0.5 transition-transform">
                    Launch →
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Plan your admission step-by-step with entrance cutoffs, merit scholarships, verified deadlines, and fee breakdowns.
                </p>
              </div>

              <div 
                onClick={() => handleTabChange('certificates')}
                className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs hover:border-emerald-300 hover:shadow-xs transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-emerald-600" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      Certificate Error Detector
                    </h4>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600 group-hover:translate-x-0.5 transition-transform">
                    Inspect →
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Upload PDF or images of marks sheets and ID proof to detect scan blurriness, missing seals, and cross-check name/DOB spelling.
                </p>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                <div className="flex items-center gap-2 mb-1.5">
                  <HelpCircle className="w-4 h-4 text-amber-600" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                    Human Admissions Desk
                  </h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Need personalized admissions counseling? Reach the Admissions Desk at 1800 425 44 38 or info@hindustanuniv.ac.in.
                </p>
              </div>
            </div>
          </>
        )}

        {activeTab === 'journey' && (
          <AdmissionJourneySimulator
            onAskAI={handleAskAIWithPrompt}
            onNavigateToCourses={() => onNavigate('admissions', 'courses')}
          />
        )}

        {activeTab === 'certificates' && (
          <SmartCertificateDetector
            onAskAI={handleAskAIWithPrompt}
            onNavigateToAdmissions={() => onNavigate('admissions')}
          />
        )}
      </div>
    </div>
  );
};

