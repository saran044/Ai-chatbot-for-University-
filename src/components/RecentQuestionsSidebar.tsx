import React from 'react';
import { 
  History, 
  Trash2, 
  MessageSquare, 
  ArrowRight, 
  Clock, 
  X, 
  Sparkles,
  ChevronRight
} from 'lucide-react';

export interface RecentQuestionItem {
  id: string;
  query: string;
  timestamp: string;
}

interface RecentQuestionsSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  recentQuestions: RecentQuestionItem[];
  onSelectQuestion: (query: string) => void;
  onClearHistory: () => void;
  onRemoveQuestion?: (id: string) => void;
}

export const RecentQuestionsSidebar: React.FC<RecentQuestionsSidebarProps> = ({
  isOpen,
  onClose,
  recentQuestions,
  onSelectQuestion,
  onClearHistory,
  onRemoveQuestion
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-xs sm:absolute sm:inset-y-0 sm:right-0 sm:left-auto sm:w-80 sm:bg-transparent sm:backdrop-blur-none animate-in fade-in duration-200">
      <div 
        className="w-full max-w-xs sm:w-80 h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-200"
        role="dialog"
        aria-label="Recent Chat Questions"
      >
        {/* Header */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/60">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-400">
              <History className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <span>Recent Questions</span>
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-blue-600 text-white">
                  {recentQuestions.length}/5
                </span>
              </h3>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                Persisted in local storage
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title="Close recent questions"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {recentQuestions.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400 dark:text-slate-500">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3 text-slate-400">
                <MessageSquare className="w-6 h-6" />
              </div>
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">No recent questions yet</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 max-w-[200px]">
                Your last 5 asked queries will appear here automatically for quick re-asking.
              </p>
            </div>
          ) : (
            <>
              <div className="px-1 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                <span>Last 5 Queries</span>
                <span className="text-[10px] lowercase text-slate-400 font-normal">tap to re-ask</span>
              </div>

              {recentQuestions.map((item, index) => (
                <div
                  key={item.id || index}
                  className="group relative flex items-center justify-between p-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-800/80 hover:bg-blue-50/70 dark:hover:bg-blue-950/40 hover:border-blue-300 dark:hover:border-blue-700/60 transition-all cursor-pointer shadow-2xs text-left"
                  onClick={() => {
                    onSelectQuestion(item.query);
                    onClose();
                  }}
                >
                  <div className="flex items-start gap-2.5 min-w-0 pr-2">
                    <span className="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-800 dark:text-slate-200 line-clamp-2 group-hover:text-blue-700 dark:group-hover:text-blue-300 leading-snug">
                        {item.query}
                      </p>
                      <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-1">
                        <Clock className="w-2.5 h-2.5" />
                        <span>{item.timestamp}</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    {onRemoveQuestion && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemoveQuestion(item.id);
                        }}
                        className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-rose-500 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"
                        title="Delete this query"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Footer */}
        {recentQuestions.length > 0 && (
          <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex items-center justify-between text-xs">
            <span className="text-[11px] text-slate-400 font-medium">
              Auto-saved locally
            </span>
            <button
              onClick={onClearHistory}
              className="text-[11px] font-semibold text-rose-600 hover:text-rose-700 dark:text-rose-400 flex items-center gap-1 hover:underline cursor-pointer"
            >
              <Trash2 className="w-3 h-3" />
              <span>Clear History</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
