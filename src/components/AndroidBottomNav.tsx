import React from 'react';
import { PageType } from '../types';
import { 
  Home, 
  GraduationCap, 
  Bot, 
  Calendar, 
  Smartphone,
  Sparkles
} from 'lucide-react';

interface AndroidBottomNavProps {
  currentPage: PageType;
  onNavigate: (page: PageType, hash?: string) => void;
  onOpenAndroidAppModal: () => void;
  hasInstallPrompt?: boolean;
}

export const AndroidBottomNav: React.FC<AndroidBottomNavProps> = ({
  currentPage,
  onNavigate,
  onOpenAndroidAppModal,
  hasInstallPrompt = false
}) => {
  const triggerHaptic = () => {
    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(12);
      } catch {
        // Ignore if vibration is not supported/allowed
      }
    }
  };

  const navItems = [
    {
      id: 'home',
      label: 'Home',
      icon: Home,
      action: () => {
        triggerHaptic();
        onNavigate('home');
      },
      isActive: currentPage === 'home'
    },
    {
      id: 'admissions',
      label: 'Admissions',
      icon: GraduationCap,
      action: () => {
        triggerHaptic();
        onNavigate('admissions');
      },
      isActive: currentPage === 'admissions'
    },
    {
      id: 'calendar',
      label: 'Calendar',
      icon: Calendar,
      action: () => {
        triggerHaptic();
        onNavigate('admissions', 'department-academic-calendar');
      },
      isActive: false
    },
    {
      id: 'assistant',
      label: 'AI Chat',
      icon: Bot,
      action: () => {
        triggerHaptic();
        onNavigate('assistant');
      },
      isActive: currentPage === 'assistant',
      highlight: true
    },
    {
      id: 'android',
      label: 'App Hub',
      icon: Smartphone,
      action: () => {
        triggerHaptic();
        onOpenAndroidAppModal();
      },
      isActive: false,
      badge: hasInstallPrompt ? 'Install' : 'APK'
    }
  ];

  return (
    <nav 
      aria-label="Android Mobile Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-lg border-t border-slate-800/80 px-2 py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] shadow-2xl transition-all"
    >
      <div className="grid grid-cols-5 items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={item.action}
              className={`relative flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all select-none active:scale-95 ${
                item.isActive 
                  ? 'text-cyan-400 font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {/* Material 3 Active Pill Indicator */}
              <div 
                className={`relative px-3.5 py-1 rounded-full flex items-center justify-center transition-all ${
                  item.isActive 
                    ? 'bg-cyan-500/20 text-cyan-300' 
                    : item.highlight
                    ? 'bg-blue-600/30 text-blue-300'
                    : 'text-slate-400'
                }`}
              >
                <Icon className={`w-5 h-5 ${item.highlight && !item.isActive ? 'text-cyan-400 animate-pulse' : ''}`} />

                {item.highlight && (
                  <span className="absolute -top-1 -right-1 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                  </span>
                )}

                {item.badge && (
                  <span className="absolute -top-1.5 -right-2 px-1 py-0.2 rounded-full bg-emerald-500 text-slate-950 font-black text-[9px] uppercase tracking-tighter">
                    {item.badge}
                  </span>
                )}
              </div>

              {/* Label */}
              <span className={`text-[10px] tracking-tight mt-0.5 whitespace-nowrap ${
                item.isActive ? 'text-cyan-400 font-bold' : 'text-slate-400 font-medium'
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
