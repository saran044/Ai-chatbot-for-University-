import React, { useState } from 'react';
import { PageType } from '../types';
import { useToast } from '../context/ToastContext';
import { HITSLogo } from './HITSLogo';
import { LiveSyncStatusBar } from './LiveSyncStatusBar';
import { Bot, Menu, X, Sparkles, GraduationCap, ChevronRight, BookOpen, Layers, Share2, Bell, AlertTriangle, CheckCircle2, Calendar, Smartphone, Laptop, Compass, FileCheck, ShieldAlert } from 'lucide-react';

interface NavbarProps {
  currentPage: PageType;
  onNavigate: (page: PageType, hash?: string) => void;
  onOpenArchitecture?: () => void;
  onOpenShare?: () => void;
  onOpenAndroidAppModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  currentPage, 
  onNavigate, 
  onOpenArchitecture, 
  onOpenShare,
  onOpenAndroidAppModal 
}) => {
  const { toast } = useToast();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMenuOpen, setToastMenuOpen] = useState(false);

  const isGlassmorphic = currentPage === 'home';

  const handleNavClick = (page: PageType, hash?: string) => {
    onNavigate(page, hash);
    setMobileMenuOpen(false);
  };

  const handleSimulateApplicationSubmit = () => {
    toast.success(
      'Application Submitted Successfully!',
      'Inquiry for Candidate Saran Kumar (B.Tech - Artificial Intelligence and Data Science) has been recorded. Central Reference ID: #HITS-78492.',
      {
        badge: 'Firestore Synced',
        duration: 6000,
        action: {
          label: 'View Admissions',
          onClick: () => handleNavClick('admissions')
        }
      }
    );
    setToastMenuOpen(false);
  };

  const handleSimulateCriticalUpdate = () => {
    toast.critical(
      'Critical Admission Update: HITSEEE 2025 Phase 1 Deadline',
      'Important Notice: HITSEEE Phase 1 registration closing in 5 days. Mandatory online entrance exam slot booking is now live.',
      {
        badge: 'Critical AI Notice',
        duration: 8000,
        action: {
          label: 'Open AI Assistant',
          onClick: () => handleNavClick('assistant')
        }
      }
    );
    setToastMenuOpen(false);
  };


  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isGlassmorphic
          ? 'bg-slate-900/80 backdrop-blur-md border-b border-white/10 text-white'
          : 'bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-900 shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Brand Logo & College Title */}
          <div
            id="brand-logo"
            onClick={() => handleNavClick('home')}
            className="cursor-pointer group select-none py-1"
          >
            <HITSLogo 
              size="md" 
              variant="full" 
              theme={isGlassmorphic ? 'dark' : 'light'} 
            />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-6 text-sm font-medium">
            <button
              id="nav-link-home"
              onClick={() => handleNavClick('home')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                currentPage === 'home'
                  ? 'text-blue-400 font-bold'
                  : isGlassmorphic
                  ? 'text-slate-400 hover:text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Home
            </button>

            <button
              id="nav-link-admissions"
              onClick={() => handleNavClick('admissions')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                currentPage === 'admissions'
                  ? isGlassmorphic
                    ? 'text-blue-400 font-bold'
                    : 'text-blue-600 font-bold'
                  : isGlassmorphic
                  ? 'text-slate-400 hover:text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Admissions
            </button>

            <button
              id="nav-link-courses"
              onClick={() => handleNavClick('admissions', 'courses')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                isGlassmorphic
                  ? 'text-slate-400 hover:text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Courses
            </button>

            <button
              id="nav-link-placements"
              onClick={() => handleNavClick('admissions', 'placement-records-section')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                isGlassmorphic
                  ? 'text-slate-400 hover:text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Placements
            </button>

            <button
              id="nav-link-events"
              onClick={() => handleNavClick('admissions', 'admissions-event-calendar')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                isGlassmorphic
                  ? 'text-slate-400 hover:text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Events & Dates
            </button>

            <button
              id="nav-link-journey"
              onClick={() => handleNavClick('assistant', 'journey-simulator')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                isGlassmorphic
                  ? 'text-cyan-300 hover:text-white'
                  : 'text-cyan-700 hover:text-cyan-900'
              }`}
              title="Personalized Step-by-Step Admission Journey Simulator"
            >
              <Compass className="w-3.5 h-3.5 text-cyan-400" />
              <span>Roadmap</span>
            </button>

            <button
              id="nav-link-certificates"
              onClick={() => handleNavClick('assistant', 'certificate-detector')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                isGlassmorphic
                  ? 'text-emerald-300 hover:text-white'
                  : 'text-emerald-700 hover:text-emerald-900'
              }`}
              title="Upload certificates to detect scan blurriness and missing seals"
            >
              <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Doc Checker</span>
            </button>

            <button
              id="nav-link-assistant"
              onClick={() => handleNavClick('assistant')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                currentPage === 'assistant'
                  ? 'text-blue-400 font-bold'
                  : isGlassmorphic
                  ? 'text-slate-400 hover:text-white'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              <Bot className="w-4 h-4 text-blue-400" />
              AI Assistant
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {/* Notification Test Popover */}
            <div className="relative">
              <button
                id="btn-toast-test-menu"
                onClick={() => setToastMenuOpen(!toastMenuOpen)}
                title="Test Toast Notifications (Application Submitted / AI Critical Update)"
                className={`p-2 rounded-full transition-all relative ${
                  isGlassmorphic
                    ? 'bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                }`}
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              </button>

              {toastMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-slate-200 p-3 z-50 animate-in fade-in zoom-in-95 text-slate-900">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-2">
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <Bell className="w-3.5 h-3.5 text-blue-600" />
                      <span>Toast Notifications</span>
                    </span>
                    <span className="text-[10px] font-semibold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                      Live System
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <button
                      onClick={handleSimulateApplicationSubmit}
                      className="w-full text-left p-2 rounded-lg hover:bg-emerald-50 text-slate-800 transition-colors flex items-start gap-2.5 text-xs group"
                    >
                      <div className="w-6 h-6 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 group-hover:text-emerald-700">
                          Application Submitted Toast
                        </div>
                        <p className="text-[11px] text-slate-500 leading-tight">
                          Trigger registration success alert with Reference ID.
                        </p>
                      </div>
                    </button>

                    <button
                      onClick={handleSimulateCriticalUpdate}
                      className="w-full text-left p-2 rounded-lg hover:bg-amber-50 text-slate-800 transition-colors flex items-start gap-2.5 text-xs group"
                    >
                      <div className="w-6 h-6 rounded-md bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                        <AlertTriangle className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 group-hover:text-amber-800">
                          Critical AI Update Toast
                        </div>
                        <p className="text-[11px] text-slate-500 leading-tight">
                          Trigger high-priority deadline / HITSEEE notice.
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Real-time Official Website Live Sync Badge */}
            <div className="hidden lg:flex items-center">
              <LiveSyncStatusBar variant="compact" />
            </div>

            {/* Desktop / Laptop Quick AI Shortcut Badge */}
            <button
              onClick={() => onNavigate('assistant')}
              title="Quickly open AI Assistant (Ctrl + K)"
              className={`hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                isGlassmorphic
                  ? 'bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  : 'bg-cyan-50 hover:bg-cyan-100 text-cyan-800 border border-cyan-300'
              }`}
            >
              <Bot className="w-3.5 h-3.5 text-cyan-400" />
              <span>Ask AI</span>
              <kbd className="px-1.5 py-0.5 rounded bg-slate-900/80 border border-slate-700 text-[10px] font-mono text-cyan-300 font-bold ml-0.5">Ctrl K</kbd>
            </button>

            {onOpenAndroidAppModal && (
              <button
                id="btn-android-app-hub"
                onClick={onOpenAndroidAppModal}
                title="PC Laptop Desktop App & Mobile Hub (Press ?)"
                className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs ${
                  isGlassmorphic
                    ? 'bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 border border-cyan-500/40'
                    : 'bg-cyan-50 hover:bg-cyan-100 text-cyan-800 border border-cyan-300'
                }`}
              >
                <Laptop className="w-3.5 h-3.5 text-cyan-400" />
                <span>PC & Mobile App</span>
              </button>
            )}

            {onOpenShare && (
              <button
                id="btn-share-link"
                onClick={onOpenShare}
                title="Application Link & Backend Details"
                className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  isGlassmorphic
                    ? 'bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 border border-blue-400/20'
                    : 'bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200'
                }`}
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Link & Database</span>
              </button>
            )}

            <button
              id="btn-nav-primary"
              onClick={() => handleNavClick('assistant')}
              className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2 transform active:scale-95"
            >
              <span>Get Started</span>
              <Sparkles className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="btn-mobile-menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg ${
                isGlassmorphic ? 'text-slate-300 hover:bg-white/10' : 'text-slate-700 hover:bg-slate-100'
              }`}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer-menu"
          className={`md:hidden px-4 pt-2 pb-6 border-t ${
            isGlassmorphic
              ? 'bg-slate-950/95 backdrop-blur-2xl border-white/10 text-white'
              : 'bg-white border-slate-200 text-slate-900 shadow-xl'
          }`}
        >
          <div className="flex flex-col space-y-2 pt-2">
            <div className="px-3 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              3 Distinct Visual Styles
            </div>

            <button
              onClick={() => handleNavClick('home')}
              className={`w-full text-left px-3.5 py-3 rounded-lg text-sm font-medium flex items-center justify-between ${
                currentPage === 'home'
                  ? 'bg-cyan-500/20 text-cyan-300 font-semibold'
                  : 'hover:bg-slate-800/40 text-slate-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Page 1: Glassmorphic Landing</span>
              </div>
              <ChevronRight className="w-4 h-4 opacity-60" />
            </button>

            <button
              onClick={() => handleNavClick('admissions')}
              className={`w-full text-left px-3.5 py-3 rounded-lg text-sm font-medium flex items-center justify-between ${
                currentPage === 'admissions'
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'hover:bg-slate-100 text-slate-700'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-blue-600" />
                <span>Page 2: Minimal Academic Hub</span>
              </div>
              <ChevronRight className="w-4 h-4 opacity-60" />
            </button>

            <button
              onClick={() => handleNavClick('admissions', 'placement-records-section')}
              className={`w-full text-left px-3.5 py-3 rounded-lg text-sm font-medium flex items-center justify-between ${
                isGlassmorphic ? 'hover:bg-slate-800/40 text-slate-200' : 'hover:bg-slate-100 text-slate-700'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-4 h-4 text-emerald-500" />
                <span>5-Year Placement Records</span>
              </div>
              <ChevronRight className="w-4 h-4 opacity-60" />
            </button>

            <button
              onClick={() => handleNavClick('admissions', 'admissions-event-calendar')}
              className={`w-full text-left px-3.5 py-3 rounded-lg text-sm font-medium flex items-center justify-between ${
                isGlassmorphic ? 'hover:bg-slate-800/40 text-slate-200' : 'hover:bg-slate-100 text-slate-700'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-purple-500" />
                <span>Events, Dates & Webinars</span>
              </div>
              <ChevronRight className="w-4 h-4 opacity-60" />
            </button>

            <button
              onClick={() => handleNavClick('assistant', 'journey-simulator')}
              className={`w-full text-left px-3.5 py-3 rounded-lg text-sm font-medium flex items-center justify-between ${
                isGlassmorphic ? 'hover:bg-slate-800/40 text-cyan-300' : 'hover:bg-slate-100 text-cyan-800'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Compass className="w-4 h-4 text-cyan-400" />
                <span>Admission Journey Simulator</span>
              </div>
              <ChevronRight className="w-4 h-4 opacity-60" />
            </button>

            <button
              onClick={() => handleNavClick('assistant', 'certificate-detector')}
              className={`w-full text-left px-3.5 py-3 rounded-lg text-sm font-medium flex items-center justify-between ${
                isGlassmorphic ? 'hover:bg-slate-800/40 text-emerald-300' : 'hover:bg-slate-100 text-emerald-800'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <FileCheck className="w-4 h-4 text-emerald-400" />
                <span>Certificate Error Detector</span>
              </div>
              <ChevronRight className="w-4 h-4 opacity-60" />
            </button>

            <button
              onClick={() => handleNavClick('assistant')}
              className={`w-full text-left px-3.5 py-3 rounded-lg text-sm font-medium flex items-center justify-between ${
                currentPage === 'assistant'
                  ? 'bg-blue-700 text-white font-semibold'
                  : 'hover:bg-slate-100 text-slate-700'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Bot className="w-4 h-4 text-cyan-500" />
                <span>Page 3: Academic AI Chatbot</span>
              </div>
              <ChevronRight className="w-4 h-4 opacity-60" />
            </button>

            {onOpenAndroidAppModal && (
              <button
                onClick={() => {
                  onOpenAndroidAppModal();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3.5 py-2.5 mt-2 rounded-lg text-xs font-bold bg-cyan-600/20 text-cyan-300 border border-cyan-500/40 flex items-center gap-2"
              >
                <Laptop className="w-4 h-4 text-cyan-400" />
                <span>🖥️ 📱 PC Laptop & Mobile App Hub</span>
              </button>
            )}

            {onOpenShare && (
              <button
                onClick={() => {
                  onOpenShare();
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3.5 py-2.5 mt-2 rounded-lg text-xs font-semibold bg-blue-600/20 text-blue-300 border border-blue-500/30 flex items-center gap-2"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Generated Links & Database Details</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
