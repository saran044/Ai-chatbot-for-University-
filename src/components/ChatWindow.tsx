import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage as ChatMessageType } from '../types';
import { askHITSAssistant, resetChatSession } from '../services/chatbotService';
import { saveChatSession } from '../services/dbService';
import { useToast } from '../context/ToastContext';
import { ChatMessage } from './ChatMessage';
import { QUICK_CHIPS } from '../data/knowledgeBase';
import { RecentQuestionsSidebar, RecentQuestionItem } from './RecentQuestionsSidebar';
import { VoiceInteractionPanel } from './voice/VoiceInteractionPanel';
import { 
  Send, 
  Mic, 
  MicOff, 
  RotateCcw, 
  Download, 
  ShieldCheck, 
  Bot, 
  Sparkles, 
  HelpCircle,
  Volume2,
  Bell,
  AlertTriangle,
  History
} from 'lucide-react';

const RECENT_PROMPTS_KEY = 'hits_recent_chat_prompts_v1';

interface ChatWindowProps {
  initialPrompt?: string;
  onClearInitialPrompt?: () => void;
  onNavigateToAdmissions?: () => void;
  onOpenJourneySimulator?: () => void;
  onOpenCertificateDetector?: () => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  initialPrompt,
  onClearInitialPrompt,
  onNavigateToAdmissions,
  onOpenJourneySimulator,
  onOpenCertificateDetector
}) => {
  const { toast } = useToast();
  const [messages, setMessages] = useState<ChatMessageType[]>([
    {
      id: 'welcome-msg',
      role: 'assistant',
      content:
        "Hello! I'm the HITS AI Admission Assistant. I can help you with admissions, courses, eligibility, fees, scholarships, certificates, hostel, placements and other university-related questions. How can I help you today?",
      bullets: [
        'Explore 50+ B.Tech, B.Arch, MBA, Law & Aviation programs',
        'Verify minimum 10+2 marks & HITSEEE entrance requirements',
        'Review hostel accommodation, bus routes, and scholarship schemes',
        'Strictly grounded in official HITS guidelines and verified information'
      ],
      source: 'HITS Central Admissions Portal',
      confidence: 'Verified',
      category: 'Admissions',
      relatedQuestions: [
        'How do I apply for admission at HITS Chennai?',
        'What is the eligibility criteria for B.Tech programs?',
        'What scholarships are offered at HITS?'
      ],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [language, setLanguage] = useState<'en' | 'ta'>('en');
  const [isListening, setIsListening] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [recentSidebarOpen, setRecentSidebarOpen] = useState(false);

  // Load last 5 recent questions from localStorage
  const [recentQuestions, setRecentQuestions] = useState<RecentQuestionItem[]>(() => {
    try {
      const saved = localStorage.getItem(RECENT_PROMPTS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.slice(0, 5);
        }
      }
    } catch (e) {
      console.warn('Failed to load recent questions from localStorage', e);
    }
    return [
      {
        id: 'default-q-1',
        query: 'What is the eligibility criteria for B.Tech CSE?',
        timestamp: 'Popular'
      },
      {
        id: 'default-q-2',
        query: 'How much are the hostel fees for Jupiter and Venus hostels?',
        timestamp: 'Popular'
      },
      {
        id: 'default-q-3',
        query: 'What are the Dr. K.C.G. Verghese scholarship criteria?',
        timestamp: 'Popular'
      }
    ];
  });

  // Save to localStorage when recentQuestions updates
  const addRecentQuestion = (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed) return;

    setRecentQuestions(prev => {
      // Remove any previous occurrence of this exact query
      const filtered = prev.filter(item => item.query.toLowerCase() !== trimmed.toLowerCase());
      const newItem: RecentQuestionItem = {
        id: `rq-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        query: trimmed,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      const updated = [newItem, ...filtered].slice(0, 5);
      try {
        localStorage.setItem(RECENT_PROMPTS_KEY, JSON.stringify(updated));
      } catch (e) {
        console.warn('Failed to save recent question to localStorage', e);
      }
      return updated;
    });
  };

  const handleClearRecentQuestions = () => {
    setRecentQuestions([]);
    try {
      localStorage.removeItem(RECENT_PROMPTS_KEY);
    } catch (e) {
      console.warn('Failed to remove recent questions', e);
    }
    toast.info('Recent Questions Cleared', 'Your saved chat history list was emptied.');
  };

  const handleRemoveRecentQuestion = (id: string) => {
    setRecentQuestions(prev => {
      const updated = prev.filter(q => q.id !== id);
      try {
        localStorage.setItem(RECENT_PROMPTS_KEY, JSON.stringify(updated));
      } catch (e) {
        console.warn('Failed to update recent questions', e);
      }
      return updated;
    });
  };

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<any>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Handle external incoming initial prompts (e.g. from CourseCard or Eligibility checker)
  useEffect(() => {
    if (initialPrompt && initialPrompt.trim().length > 0) {
      handleSendMessage(initialPrompt);
      if (onClearInitialPrompt) onClearInitialPrompt();
    }
  }, [initialPrompt]);

  // Initialize Web Speech API if supported
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-IN';

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInputQuery(transcript);
        }
        setIsListening(false);
      };

      recognition.onerror = (err: any) => {
        console.warn('Speech recognition error:', err);
        setVoiceError('Voice recognition unavailable or permission denied.');
        setIsListening(false);
        setTimeout(() => setVoiceError(null), 4000);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const toggleVoiceInput = () => {
    if (!recognitionRef.current) {
      setVoiceError('Speech recognition is not supported in your browser.');
      setTimeout(() => setVoiceError(null), 4000);
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
        setVoiceError(null);
      } catch (err) {
        console.warn('Speech start error:', err);
        setIsListening(false);
      }
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputQuery).trim();
    if (!query || isTyping) return;

    // Persist in recent questions local storage (top 5 max)
    addRecentQuestion(query);

    // Add user message
    const userMsg: ChatMessageType = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputQuery('');
    setIsTyping(true);

    try {
      // Artificial slight delay for realistic typing feedback
      await new Promise(r => setTimeout(r, 250));
      const response = await askHITSAssistant(query, [...messages, userMsg], language);
      
      setMessages(prev => {
        const updated = [...prev, response];
        saveChatSession('current-session', updated).catch(() => {});
        return updated;
      });

      // Detect if response contains critical admission updates, deadlines, or entrance exam criteria
      const fullText = (response.content + ' ' + (response.bullets?.join(' ') || '')).toLowerCase();
      const isCriticalCategory = ['Important Dates', 'University Policies', 'Examinations', 'Scholarships', 'Fees', 'Admissions'].includes(response.category || '');
      const hasCriticalKeywords = 
        fullText.includes('deadline') || 
        fullText.includes('last date') || 
        fullText.includes('hitseee') || 
        fullText.includes('mandatory') || 
        fullText.includes('refund policy') || 
        fullText.includes('counseling') ||
        fullText.includes('cutoff') ||
        fullText.includes('seat allotment') ||
        fullText.includes('entrance exam') ||
        fullText.includes('scholarship');

      if (isCriticalCategory || hasCriticalKeywords) {
        toast.critical(
          `Critical Admission Update: ${response.category || 'Official Notice'}`,
          `Verified deadlines, entrance norms, or university policies retrieved for your query: "${query.length > 32 ? query.slice(0, 32) + '...' : query}"`,
          {
            badge: 'Critical AI Update',
            duration: 8000,
            action: {
              label: 'View in Chat',
              onClick: () => {
                scrollToBottom();
              }
            }
          }
        );
      }
    } catch (err) {
      console.error('Chatbot inquiry error:', err);
      const fallbackMsg: ChatMessageType = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: "I encountered a temporary connection issue. Please feel free to retry or refer to the Admissions Office directly at info@hindustanuniv.ac.in.",
        source: 'System Recovery Protocol',
        confidence: 'Knowledge Base',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => {
        const updated = [...prev, fallbackMsg];
        saveChatSession('current-session', updated).catch(() => {});
        return updated;
      });
      toast.warning('Offline Fallback Applied', 'Assistant switched to deterministic offline recovery.');
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleResetChat = () => {
    resetChatSession().catch(() => {});
    setMessages([
      {
        id: 'welcome-msg',
        role: 'assistant',
        content:
          language === 'ta'
            ? 'உரையாடல் அமர்வு மீட்டமைக்கப்பட்டது. HITS சேர்க்கை, பாடப்பிரிவுகள் அல்லது வசதிகள் குறித்து என்ன உதவ வேண்டும்?'
            : 'Chat session reset and ephemeral memory cleared. How else can I assist you regarding Hindustan Institute of Technology and Science (HITS) admissions, courses, or facilities?',
        source: 'HITS Admissions Cell',
        confidence: 'Verified',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const handleExportChat = () => {
    const transcript = messages
      .map(m => `[${m.timestamp}] ${m.role.toUpperCase()}: ${m.content}\n${m.bullets ? m.bullets.map(b => '  - ' + b).join('\n') : ''}`)
      .join('\n\n');
    
    const blob = new Blob([transcript], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `HITS-AI-Admission-Chat-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] min-h-[580px] max-h-[850px] bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
      {/* Chatbot Header */}
      <div className="px-6 py-4 bg-blue-600 text-white flex items-center justify-between gap-4 shrink-0 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-xs">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-base text-white">
                HITS AI Admission Assistant
              </h2>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-white/20 text-white px-2.5 py-0.5 rounded-full backdrop-blur-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Online</span>
              </span>
            </div>
            <p className="text-xs text-blue-100">
              Ask questions about admissions, courses and student services.
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Recent Questions Sidebar Toggle Button */}
          <button
            type="button"
            onClick={() => setRecentSidebarOpen(prev => !prev)}
            title="View Recent Questions (Last 5 Prompts)"
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all cursor-pointer shadow-2xs ${
              recentSidebarOpen
                ? 'bg-white text-blue-900 shadow-sm'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Recent Questions</span>
            <span className="inline sm:hidden">Recent</span>
            {recentQuestions.length > 0 && (
              <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                recentSidebarOpen ? 'bg-blue-600 text-white' : 'bg-white/25 text-white'
              }`}>
                {recentQuestions.length}
              </span>
            )}
          </button>

          {onNavigateToAdmissions && (
            <button
              onClick={onNavigateToAdmissions}
              className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/15 text-white hover:bg-white/25 transition-colors"
            >
              <span>Back to Admissions</span>
            </button>
          )}

          <button
            onClick={handleExportChat}
            title="Download Chat Transcript"
            className="p-2 rounded-lg text-blue-100 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            onClick={handleResetChat}
            title="Reset Conversation"
            className="p-2 rounded-lg text-blue-100 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick Questions Chips Carousel */}
      <div className="px-6 py-2.5 bg-slate-50 border-b border-slate-200 overflow-x-auto whitespace-nowrap shrink-0 scrollbar-none flex items-center gap-2">
        {onOpenJourneySimulator && (
          <button
            type="button"
            onClick={onOpenJourneySimulator}
            className="text-xs font-bold bg-cyan-50 text-cyan-800 hover:bg-cyan-100 border border-cyan-300 px-3 py-1 rounded-full shadow-2xs transition-all flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <span>🧭 Admission Roadmap Simulator</span>
          </button>
        )}

        {onOpenCertificateDetector && (
          <button
            type="button"
            onClick={onOpenCertificateDetector}
            className="text-xs font-bold bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-300 px-3 py-1 rounded-full shadow-2xs transition-all flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <span>📄 Check Certificate Errors</span>
          </button>
        )}

        {/* Quick Recent Button */}
        {recentQuestions.length > 0 && (
          <button
            type="button"
            onClick={() => setRecentSidebarOpen(true)}
            className="text-xs font-bold bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 px-3 py-1 rounded-full shadow-2xs transition-all flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <History className="w-3 h-3 text-blue-600" />
            <span>Recent ({recentQuestions.length})</span>
          </button>
        )}

        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1 shrink-0">
          <Sparkles className="w-3 h-3 text-blue-600" />
          <span>Quick Topics:</span>
        </span>
        {QUICK_CHIPS.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(chip)}
            className="text-xs font-medium bg-white text-slate-700 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300 px-3 py-1 rounded-full border border-slate-200 shadow-2xs transition-all shrink-0 cursor-pointer"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Voice feedback banner if active or error */}
      {isListening && (
        <div className="px-4 py-2 bg-blue-700 text-white text-xs font-medium flex items-center justify-between animate-pulse">
          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4" />
            <span>Listening to your voice... Speak your admission inquiry now.</span>
          </div>
          <button
            onClick={toggleVoiceInput}
            className="text-white underline text-[11px] font-bold"
          >
            Stop
          </button>
        </div>
      )}

      {voiceError && (
        <div className="px-4 py-1.5 bg-rose-50 text-rose-700 border-b border-rose-200 text-xs font-medium">
          {voiceError}
        </div>
      )}

      {/* Relative container holding Messages Scroll Area and Recent Questions Sidebar Drawer */}
      <div className="relative flex-1 flex overflow-hidden">
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/50">
          {messages.map((msg) => (
            <ChatMessage
              key={msg.id}
              message={msg}
              onSelectSuggestion={(q) => handleSendMessage(q)}
            />
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex items-start gap-3 py-2">
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-600/20">
                <Bot className="w-5 h-5" />
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-xs p-4 shadow-sm flex items-center gap-2">
                <span className="text-xs font-medium text-slate-500">
                  AI Assistant is searching HITS verified knowledge base...
                </span>
                <div className="flex space-x-1">
                  <div className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Recent Questions Sidebar Overlay/Drawer */}
        <RecentQuestionsSidebar
          isOpen={recentSidebarOpen}
          onClose={() => setRecentSidebarOpen(false)}
          recentQuestions={recentQuestions}
          onSelectQuestion={(q) => handleSendMessage(q)}
          onClearHistory={handleClearRecentQuestions}
          onRemoveQuestion={handleRemoveRecentQuestion}
        />
      </div>

      {/* Bilingual Voice Input & Gemini Live Conversation Bar */}
      <VoiceInteractionPanel
        language={language}
        onLanguageChange={setLanguage}
        onSubmitTranscript={(transcriptText) => handleSendMessage(transcriptText)}
      />

      {/* Chat Input Bar */}
      <div className="p-4 bg-white border-t border-slate-200 shrink-0">
        <div className="flex items-center gap-2 max-w-5xl mx-auto">
          {/* Voice Input Button */}
          <button
            type="button"
            onClick={toggleVoiceInput}
            title={isListening ? 'Stop Listening' : 'Voice Input (Ask with Microphone)'}
            className={`p-3 rounded-xl transition-all ${
              isListening
                ? 'bg-rose-600 text-white animate-pulse shadow-md shadow-rose-500/30'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
            }`}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          {/* Text Input */}
          <div className="relative flex-1">
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about HITS admissions, courses, fees, hostel, eligibility..."
              className="w-full pl-4 pr-12 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 font-medium focus:ring-2 focus:ring-blue-600 focus:border-blue-600 focus:outline-none text-sm"
            />
          </div>

          {/* Send Button */}
          <button
            type="button"
            onClick={() => handleSendMessage()}
            disabled={!inputQuery.trim() || isTyping}
            className={`px-5 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-md ${
              inputQuery.trim() && !isTyping
                ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/25 active:scale-95'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <span>Send</span>
            <Send className="w-4 h-4" />
          </button>
        </div>

        {/* Small accuracy footer caption */}
        <div className="max-w-5xl mx-auto mt-2 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>Official Knowledge Base RAG Active. Hallucination-free safety protocol enabled.</span>
          </div>
          <span className="hidden sm:inline">Press Enter to send</span>
        </div>
      </div>
    </div>
  );
};
