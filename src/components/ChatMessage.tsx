import React from 'react';
import { ChatMessage as ChatMessageType } from '../types';
import { Bot, User, ShieldCheck, Database, Sparkles } from 'lucide-react';
import { SourceCitations } from './citations/SourceCitations';

interface ChatMessageProps {
  message: ChatMessageType;
  onSelectSuggestion?: (prompt: string) => void;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, onSelectSuggestion }) => {
  const isUser = message.role === 'user';

  return (
    <div
      className={`flex items-start gap-3 sm:gap-4 py-2 ${
        isUser ? 'flex-row-reverse' : 'flex-row'
      }`}
    >
      {/* Avatar */}
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${
          isUser
            ? 'bg-slate-900 text-white'
            : 'bg-blue-600 text-white shadow-blue-600/20'
        }`}
      >
        {isUser ? <User className="w-4 h-4" /> : <Bot className="w-5 h-5" />}
      </div>

      {/* Message Content Container */}
      <div
        className={`max-w-[88%] sm:max-w-[80%] rounded-2xl p-4 sm:p-5 text-sm leading-relaxed ${
          isUser
            ? 'bg-blue-600 text-white rounded-tr-xs shadow-sm'
            : 'bg-slate-100 border border-slate-200 text-slate-800 rounded-tl-xs'
        }`}
      >
        {/* Assistant Header Metadata */}
        {!isUser && (
          <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-slate-200/80 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="font-bold text-xs text-slate-900">
                HITS AI Assistant
              </span>
              {message.category && (
                <span className="text-[10px] font-semibold bg-white text-slate-700 px-2 py-0.5 rounded-md border border-slate-200">
                  {message.category}
                </span>
              )}
            </div>

            {/* Confidence Badge */}
            {message.confidence && (
              <span
                className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  message.confidence === 'Verified'
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                    : message.confidence === 'Knowledge Base'
                    ? 'bg-blue-100 text-blue-800 border border-blue-200'
                    : 'bg-amber-100 text-amber-800 border border-amber-200'
                }`}
              >
                {message.confidence === 'Verified' ? (
                  <ShieldCheck className="w-3 h-3 text-emerald-700" />
                ) : (
                  <Database className="w-3 h-3 text-blue-700" />
                )}
                <span>{message.confidence}</span>
              </span>
            )}
          </div>
        )}

        {/* Text Body */}
        <div className="space-y-3 whitespace-pre-line text-xs sm:text-sm">
          <p className={isUser ? 'text-white' : 'text-slate-800 font-normal'}>
            {message.content}
          </p>

          {/* Structured Bullets */}
          {message.bullets && message.bullets.length > 0 && (
            <div className={`mt-3 p-3 rounded-xl border text-xs space-y-1.5 ${
              isUser ? 'bg-blue-700/80 border-blue-500 text-blue-50' : 'bg-white border-slate-200 text-slate-700'
            }`}>
              <div className={`font-bold text-[11px] uppercase tracking-wider mb-1 ${isUser ? 'text-blue-200' : 'text-slate-500'}`}>
                Key Points & Guidelines:
              </div>
              <ul className="space-y-1 pl-4 list-disc">
                {message.bullets.map((bullet, idx) => (
                  <li key={idx} className="leading-normal">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Source Citations & Timestamp */}
        {!isUser && (
          <div>
            <SourceCitations citations={message.citations} fallbackSource={message.source} />
            <div className="mt-1.5 flex justify-end text-[10px] text-slate-400">
              <span>{message.timestamp}</span>
            </div>
          </div>
        )}

        {/* Follow-up / Related questions suggestions */}
        {!isUser && message.relatedQuestions && message.relatedQuestions.length > 0 && onSelectSuggestion && (
          <div className="mt-3 pt-2.5 border-t border-slate-200/80">
            <div className="flex items-center gap-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
              <Sparkles className="w-3 h-3 text-blue-600" />
              <span>Suggested Follow-up Inquiries</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {message.relatedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelectSuggestion(q)}
                  className="text-left text-[11px] font-medium bg-white text-blue-700 hover:bg-blue-50 hover:text-blue-800 px-2.5 py-1 rounded-lg border border-slate-200 hover:border-blue-200 transition-colors shadow-2xs"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
