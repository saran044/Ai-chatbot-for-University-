import React, { useState, useEffect } from 'react';
import { PageType } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Admissions } from './pages/Admissions';
import { Assistant } from './pages/Assistant';
import { RAGArchitectureModal } from './components/RAGArchitectureModal';
import { ShareAndIntegrationModal } from './components/ShareAndIntegrationModal';
import { AndroidBottomNav } from './components/AndroidBottomNav';
import { AndroidAppModal } from './components/AndroidAppModal';
import { ToastProvider } from './context/ToastContext';
import { ToastContainer } from './components/ToastContainer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { initGlobalLiveAutoSync } from './services/liveDataSyncService';
import { PWAInstallBanner } from './components/PWAInstallBanner';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [initialPrompt, setInitialPrompt] = useState<string>('');
  const [architectureOpen, setArchitectureOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [androidAppOpen, setAndroidAppOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  // Initialize Real-time Auto-Sync with Hindustan University Official Feeds
  useEffect(() => {
    const cleanupSync = initGlobalLiveAutoSync(45);
    return () => {
      cleanupSync?.();
    };
  }, []);

  // PC / Laptop Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if typing in an input/textarea (except Ctrl+K or Esc)
      const target = e.target as HTMLElement;
      const isInput = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        handleNavigate('assistant');
      } else if (e.key === 'Escape') {
        setArchitectureOpen(false);
        setShareOpen(false);
        setAndroidAppOpen(false);
      } else if (!isInput && e.altKey) {
        if (e.key === '1') {
          e.preventDefault();
          handleNavigate('home');
        } else if (e.key === '2') {
          e.preventDefault();
          handleNavigate('admissions');
        } else if (e.key === '3') {
          e.preventDefault();
          handleNavigate('admissions', 'department-academic-calendar');
        } else if (e.key === '4') {
          e.preventDefault();
          handleNavigate('assistant');
        }
      } else if (!isInput && e.key === '?') {
        e.preventDefault();
        setAndroidAppOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Capture Android / PC PWA beforeinstallprompt event
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  // Sync with browser hash if user uses back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'admissions' || hash === 'courses') {
        setCurrentPage('admissions');
        if (hash === 'courses') {
          setTimeout(() => {
            document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }
      } else if (
        hash === 'assistant' || 
        hash === 'chatbot' || 
        hash.includes('journey') || 
        hash.includes('simulator') || 
        hash.includes('certificate') || 
        hash.includes('detector')
      ) {
        setCurrentPage('assistant');
      } else if (hash.includes('knowledge') || hash.includes('contradiction')) {
        setCurrentPage('admissions');
        setTimeout(() => {
          document.getElementById('knowledge-quality-monitor')?.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      } else {
        setCurrentPage('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageType, hash?: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    if (hash) {
      window.location.hash = hash;
      setTimeout(() => {
        const el = document.getElementById(hash);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      window.location.hash = page === 'home' ? '' : page;
    }
  };

  const handleAskPrompt = (prompt: string) => {
    setInitialPrompt(prompt);
    handleNavigate('assistant');
  };

  return (
    <ErrorBoundary>
      <ToastProvider>
        <div className="min-h-screen flex flex-col bg-slate-950 font-sans selection:bg-cyan-400 selection:text-slate-950 pb-16 md:pb-0">
          {/* Floating Interactive Toast Container */}
          <ToastContainer />

          {/* PWA Offline Notice & Install Banner */}
          <PWAInstallBanner />

          {/* Universal Top Navigation */}
          <Navbar
            currentPage={currentPage}
            onNavigate={handleNavigate}
            onOpenArchitecture={() => setArchitectureOpen(true)}
            onOpenShare={() => setShareOpen(true)}
            onOpenAndroidAppModal={() => setAndroidAppOpen(true)}
          />

          {/* Page Routing */}
          <main className="flex-1">
            {currentPage === 'home' && (
              <Home
                onNavigate={handleNavigate}
                onAskPrompt={handleAskPrompt}
              />
            )}

            {currentPage === 'admissions' && (
              <Admissions
                onNavigate={handleNavigate}
                onAskPrompt={handleAskPrompt}
              />
            )}

            {currentPage === 'assistant' && (
              <Assistant
                onNavigate={handleNavigate}
                initialPrompt={initialPrompt}
                onClearInitialPrompt={() => setInitialPrompt('')}
                onOpenArchitecture={() => setArchitectureOpen(true)}
              />
            )}
          </main>

          {/* Universal Bottom Footer */}
          <Footer
            currentPage={currentPage}
            onNavigate={handleNavigate}
            onOpenArchitecture={() => setArchitectureOpen(true)}
            onOpenAndroidAppModal={() => setAndroidAppOpen(true)}
          />

          {/* Android Mobile Material 3 Bottom Navigation Bar */}
          <AndroidBottomNav
            currentPage={currentPage}
            onNavigate={handleNavigate}
            onOpenAndroidAppModal={() => setAndroidAppOpen(true)}
            hasInstallPrompt={!!deferredPrompt}
          />

          {/* RAG Architecture Inspector Drawer / Modal */}
          <RAGArchitectureModal
            isOpen={architectureOpen}
            onClose={() => setArchitectureOpen(false)}
          />

          {/* Share, Public Links & Backend Database Modal */}
          <ShareAndIntegrationModal
            isOpen={shareOpen}
            onClose={() => setShareOpen(false)}
          />

          {/* Android App & APK Export Hub Modal */}
          <AndroidAppModal
            isOpen={androidAppOpen}
            onClose={() => setAndroidAppOpen(false)}
            deferredPrompt={deferredPrompt}
            onInstallAccepted={() => setDeferredPrompt(null)}
          />
        </div>
      </ToastProvider>
    </ErrorBoundary>
  );
}


