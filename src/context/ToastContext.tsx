import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { ToastNotification, ToastType, ToastAction } from '../types';

export interface ToastOptions {
  description?: string;
  duration?: number;
  badge?: string;
  action?: ToastAction;
  source?: string;
}

interface ToastContextType {
  toasts: ToastNotification[];
  addToast: (toast: Omit<ToastNotification, 'id'>) => string;
  removeToast: (id: string) => void;
  clearToasts: () => void;
  toast: {
    success: (title: string, description?: string, options?: Omit<ToastOptions, 'description'>) => string;
    critical: (title: string, description?: string, options?: Omit<ToastOptions, 'description'>) => string;
    warning: (title: string, description?: string, options?: Omit<ToastOptions, 'description'>) => string;
    info: (title: string, description?: string, options?: Omit<ToastOptions, 'description'>) => string;
    error: (title: string, description?: string, options?: Omit<ToastOptions, 'description'>) => string;
  };
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

// Web Audio API chime generator for pleasant haptic auditory feedback
function playToastAudio(type: ToastType) {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'critical' || type === 'warning') {
      // Urgent distinct tone: 520Hz -> 780Hz
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(780, now + 0.12);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === 'success') {
      // Pleasant upward two-tone chord
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.15); // E5
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
    } else {
      // Subtle gentle click/pop
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.18);
    }
  } catch {
    // Gracefully ignore audio blockers / autoplay policies
  }
}

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const idCounterRef = useRef(0);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const clearToasts = useCallback(() => {
    setToasts([]);
  }, []);

  const addToast = useCallback((toastData: Omit<ToastNotification, 'id'>) => {
    idCounterRef.current += 1;
    const id = `toast-${Date.now()}-${idCounterRef.current}`;
    
    // Critical updates get slightly longer duration (8s) by default, standard get 5s
    const defaultDuration = toastData.type === 'critical' || toastData.type === 'warning' ? 8000 : 5000;
    const duration = toastData.duration !== undefined ? toastData.duration : defaultDuration;

    const newToast: ToastNotification = {
      ...toastData,
      id,
      duration,
      timestamp: toastData.timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Trigger subtle sound cue
    playToastAudio(toastData.type);

    setToasts(prev => {
      // Limit to max 4 stacked toasts to avoid viewport clutter
      const filtered = prev.slice(-3);
      return [...filtered, newToast];
    });

    return id;
  }, []);

  const toast = {
    success: useCallback((title: string, description?: string, options?: Omit<ToastOptions, 'description'>) => {
      return addToast({
        title,
        description,
        type: 'success',
        badge: options?.badge || 'Success',
        duration: options?.duration,
        action: options?.action,
        source: options?.source
      });
    }, [addToast]),

    critical: useCallback((title: string, description?: string, options?: Omit<ToastOptions, 'description'>) => {
      return addToast({
        title,
        description,
        type: 'critical',
        badge: options?.badge || 'Critical Update',
        duration: options?.duration || 8000,
        action: options?.action,
        source: options?.source || 'Official Academic Notice'
      });
    }, [addToast]),

    warning: useCallback((title: string, description?: string, options?: Omit<ToastOptions, 'description'>) => {
      return addToast({
        title,
        description,
        type: 'warning',
        badge: options?.badge || 'Important Alert',
        duration: options?.duration || 7000,
        action: options?.action,
        source: options?.source
      });
    }, [addToast]),

    info: useCallback((title: string, description?: string, options?: Omit<ToastOptions, 'description'>) => {
      return addToast({
        title,
        description,
        type: 'info',
        badge: options?.badge || 'Information',
        duration: options?.duration,
        action: options?.action,
        source: options?.source
      });
    }, [addToast]),

    error: useCallback((title: string, description?: string, options?: Omit<ToastOptions, 'description'>) => {
      return addToast({
        title,
        description,
        type: 'error',
        badge: options?.badge || 'System Error',
        duration: options?.duration || 6000,
        action: options?.action,
        source: options?.source
      });
    }, [addToast])
  };

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast, clearToasts, toast }}>
      {children}
    </ToastContext.Provider>
  );
};

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
