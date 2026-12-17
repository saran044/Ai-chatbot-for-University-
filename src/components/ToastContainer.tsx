import React, { useEffect, useState, useRef } from 'react';
import { useToast } from '../context/ToastContext';
import { ToastNotification } from '../types';
import { AnimatePresence, motion } from 'motion/react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  Info, 
  AlertCircle, 
  X, 
  Sparkles, 
  ArrowRight, 
  Bot, 
  ShieldAlert,
  Clock
} from 'lucide-react';

interface ToastItemProps {
  toast: ToastNotification;
  onDismiss: (id: string) => void;
}

const ToastItem: React.FC<ToastItemProps> = ({ toast, onDismiss }) => {
  const [progress, setProgress] = useState(100);
  const [isPaused, setIsPaused] = useState(false);
  const totalDuration = toast.duration || 5000;
  const startTimeRef = useRef(Date.now());
  const remainingTimeRef = useRef(totalDuration);

  useEffect(() => {
    if (isPaused) return;

    const interval = 50;
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const remaining = Math.max(0, remainingTimeRef.current - elapsed);
      const pct = (remaining / totalDuration) * 100;
      
      setProgress(pct);

      if (remaining <= 0) {
        clearInterval(timer);
        onDismiss(toast.id);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [isPaused, toast.id, totalDuration, onDismiss]);

  const handleMouseEnter = () => {
    setIsPaused(true);
    remainingTimeRef.current = (progress / 100) * totalDuration;
  };

  const handleMouseLeave = () => {
    startTimeRef.current = Date.now();
    setIsPaused(false);
  };

  // Color mappings
  const typeStyles = {
    success: {
      bg: 'bg-white border-emerald-200 text-slate-900 shadow-xl shadow-emerald-950/10',
      iconContainer: 'bg-emerald-100 text-emerald-700',
      icon: CheckCircle2,
      badge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      progressBar: 'bg-emerald-500',
      accentDot: 'bg-emerald-500'
    },
    critical: {
      bg: 'bg-slate-950 border-amber-500/80 text-white shadow-2xl shadow-amber-950/30 ring-1 ring-amber-400/30',
      iconContainer: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
      icon: AlertTriangle,
      badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      progressBar: 'bg-amber-400',
      accentDot: 'bg-amber-400'
    },
    warning: {
      bg: 'bg-white border-amber-300 text-slate-900 shadow-xl shadow-amber-950/10',
      iconContainer: 'bg-amber-100 text-amber-800',
      icon: AlertCircle,
      badge: 'bg-amber-50 text-amber-800 border-amber-200',
      progressBar: 'bg-amber-500',
      accentDot: 'bg-amber-500'
    },
    info: {
      bg: 'bg-white border-blue-200 text-slate-900 shadow-xl shadow-blue-950/10',
      iconContainer: 'bg-blue-100 text-blue-700',
      icon: Bot,
      badge: 'bg-blue-50 text-blue-800 border-blue-200',
      progressBar: 'bg-blue-600',
      accentDot: 'bg-blue-600'
    },
    error: {
      bg: 'bg-white border-rose-200 text-slate-900 shadow-xl shadow-rose-950/10',
      iconContainer: 'bg-rose-100 text-rose-700',
      icon: ShieldAlert,
      badge: 'bg-rose-50 text-rose-800 border-rose-200',
      progressBar: 'bg-rose-600',
      accentDot: 'bg-rose-600'
    }
  };

  const style = typeStyles[toast.type] || typeStyles.info;
  const IconComponent = style.icon;
  const isDarkToast = toast.type === 'critical';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full sm:w-96 rounded-xl border p-4 overflow-hidden transition-all duration-200 ${style.bg}`}
      role="alert"
      aria-live="assertive"
    >
      <div className="flex items-start gap-3">
        {/* Type Icon */}
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${style.iconContainer}`}>
          <IconComponent className="w-5 h-5" />
        </div>

        {/* Content Area */}
        <div className="flex-1 min-w-0 pr-4">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${style.badge} flex items-center gap-1`}>
              <span className={`w-1.5 h-1.5 rounded-full ${style.accentDot} ${toast.type === 'critical' ? 'animate-ping' : ''}`} />
              <span>{toast.badge || toast.type}</span>
            </span>
            {toast.timestamp && (
              <span className={`text-[11px] font-medium flex items-center gap-1 ${isDarkToast ? 'text-slate-400' : 'text-slate-400'}`}>
                <Clock className="w-3 h-3" />
                <span>{toast.timestamp}</span>
              </span>
            )}
          </div>

          <h4 className={`text-sm font-bold leading-tight ${isDarkToast ? 'text-white' : 'text-slate-900'}`}>
            {toast.title}
          </h4>

          {toast.description && (
            <p className={`text-xs mt-1 leading-relaxed ${isDarkToast ? 'text-slate-300' : 'text-slate-600'}`}>
              {toast.description}
            </p>
          )}

          {/* Action Button */}
          {toast.action && (
            <div className="mt-3">
              <button
                type="button"
                onClick={() => {
                  toast.action?.onClick();
                  onDismiss(toast.id);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-xs ${
                  isDarkToast
                    ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-black'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                <span>{toast.action.label}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Dismiss Button */}
        <button
          type="button"
          onClick={() => onDismiss(toast.id)}
          className={`p-1 rounded-md transition-colors ${
            isDarkToast
              ? 'text-slate-400 hover:text-white hover:bg-white/10'
              : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
          }`}
          aria-label="Close notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Countdown Progress Bar at Bottom */}
      <div className={`absolute bottom-0 left-0 right-0 h-1 bg-black/10 overflow-hidden ${isDarkToast ? 'bg-white/10' : ''}`}>
        <div
          className={`h-full transition-all ease-linear ${style.progressBar}`}
          style={{ width: `${progress}%`, transitionDuration: '50ms' }}
        />
      </div>
    </motion.div>
  );
};

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      id="toast-notifications-container"
      className="fixed top-20 right-4 sm:right-6 z-[100] flex flex-col gap-2.5 max-w-[calc(100vw-2rem)] pointer-events-auto"
      aria-label="Notifications"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map(toast => (
          <ToastItem key={toast.id} toast={toast} onDismiss={removeToast} />
        ))}
      </AnimatePresence>
    </div>
  );
};
