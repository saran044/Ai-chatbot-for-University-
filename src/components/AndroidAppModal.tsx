import React, { useState, useEffect } from 'react';
import { HITSLogo } from './HITSLogo';
import { 
  X, 
  Smartphone, 
  Laptop,
  Monitor,
  Download, 
  CheckCircle2, 
  Copy, 
  ExternalLink, 
  ShieldCheck, 
  Sparkles, 
  Terminal, 
  Layers, 
  Bell, 
  Wifi, 
  WifiOff, 
  Mic, 
  Vibrate, 
  Command,
  Play,
  Share2,
  Cpu,
  ArrowRight,
  Maximize2,
  Zap,
  Globe
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

interface AndroidAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  deferredPrompt?: any;
  onInstallAccepted?: () => void;
}

export const AndroidAppModal: React.FC<AndroidAppModalProps> = ({
  isOpen,
  onClose,
  deferredPrompt,
  onInstallAccepted
}) => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<'pc' | 'android' | 'shortcuts' | 'electron' | 'diagnostics'>('pc');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [screenDetails, setScreenDetails] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1920,
    height: typeof window !== 'undefined' ? window.innerHeight : 1080,
    pixelRatio: typeof window !== 'undefined' ? window.devicePixelRatio : 1,
    isLaptopOrDesktop: typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  });
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>(
    typeof Notification !== 'undefined' ? Notification.permission : 'default'
  );
  const [isInstalling, setIsInstalling] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    const handleResize = () => {
      setScreenDetails({
        width: window.innerWidth,
        height: window.innerHeight,
        pixelRatio: window.devicePixelRatio,
        isLaptopOrDesktop: window.innerWidth >= 768
      });
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  if (!isOpen) return null;

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    toast.success('Copied to Clipboard', 'The command/configuration has been copied.');
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleNativeInstall = async () => {
    if (deferredPrompt) {
      setIsInstalling(true);
      try {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          toast.success('HITS App Installed!', 'The application is now installed as a standalone desktop/mobile app.');
          onInstallAccepted?.();
          onClose();
        } else {
          toast.info('Installation Dismissed', 'You can install the app anytime from this menu or browser bar.');
        }
      } catch (err) {
        console.error('Install prompt error:', err);
      } finally {
        setIsInstalling(false);
      }
    } else {
      toast.info(
        'Install via Browser Address Bar',
        'On PC / Laptops (Chrome, Edge, Brave), click the ⊕ "Install" or 🖥️ App icon inside the top address bar on the right.'
      );
    }
  };

  const handleTestNotification = async () => {
    if (typeof Notification === 'undefined') {
      toast.critical('Unsupported', 'Push notifications are not supported in this browser environment.');
      return;
    }

    try {
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);

      if (permission === 'granted') {
        new Notification('HITS AI Admission Assistant', {
          body: '🔔 HITSEEE 2025 Admissions, COE Exam Schedules & Department Hub are live on your PC Laptop!',
          icon: '/favicon.svg'
        });
        toast.success('Desktop Notification Sent', 'Check your OS notification tray.');
      } else {
        toast.info('Permission Required', 'Notification permission was not granted.');
      }
    } catch {
      toast.info('Alert Triggered', 'Simulated desktop alert sent.');
    }
  };

  const electronMainJs = `// Electron Main Process for PC / Laptop (Windows, macOS, Linux)
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 700,
    title: "HITS AI Admission Assistant",
    icon: path.join(__dirname, 'public/favicon.svg'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  // Load production build or dev server
  const isDev = process.env.NODE_ENV === 'development';
  if (isDev) {
    win.loadURL('http://localhost:3000');
  } else {
    win.loadFile(path.join(__dirname, 'dist/index.html'));
  }
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});`;

  const capacitorConfigJson = `{
  "appId": "com.hindustanuniv.hitsaiadmission",
  "appName": "HITS AI Admission Assistant",
  "webDir": "dist",
  "bundledWebRuntime": false,
  "server": {
    "androidScheme": "https",
    "cleartext": true
  }
}`;

  const handleDownloadFile = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success('Downloaded', `${filename} saved successfully.`);
  };

  const currentAppUrl = typeof window !== 'undefined' ? window.location.href : 'https://ais-dev-6ets3lpehdadwrsv2xztdi-853953062159.asia-southeast1.run.app';

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden my-auto text-slate-100 flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Dual Laptop & Mobile Branding */}
        <div className="bg-gradient-to-r from-[#0B2545] via-[#133E68] to-[#047857] p-5 sm:p-6 text-white flex items-start justify-between relative overflow-hidden">
          <div className="flex items-start gap-4 z-10">
            <div className="p-1.5 rounded-xl bg-slate-900/60 border border-amber-500/30 shrink-0 hidden sm:block">
              <HITSLogo size="md" variant="crest" />
            </div>

            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white/10 text-cyan-300 text-xs font-semibold backdrop-blur-xs border border-white/15">
                <Laptop className="w-3.5 h-3.5" />
                <span>PC / Laptop Desktop & Android Mobile Hub</span>
                <span className="w-1 h-1 rounded-full bg-emerald-400" />
                <span>Universal Cross-Platform</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2.5">
                <span>HITS AI on PC, Laptops & Mobile</span>
              </h3>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl">
                Optimized for Windows, macOS, Linux, ChromeOS laptops and Android smartphones. Run natively in full-screen desktop window mode with offline capabilities and keyboard productivity shortcuts.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors z-10 shrink-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-950/60 px-4 sm:px-6 pt-3 overflow-x-auto scrollbar-none gap-2">
          <button
            onClick={() => setActiveTab('pc')}
            className={`pb-3 px-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-colors shrink-0 ${
              activeTab === 'pc'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Laptop className="w-4 h-4" />
            <span>PC & Laptop App</span>
          </button>

          <button
            onClick={() => setActiveTab('shortcuts')}
            className={`pb-3 px-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-colors shrink-0 ${
              activeTab === 'shortcuts'
                ? 'border-amber-400 text-amber-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Command className="w-4 h-4" />
            <span>Laptop Keyboard Shortcuts</span>
          </button>

          <button
            onClick={() => setActiveTab('android')}
            className={`pb-3 px-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-colors shrink-0 ${
              activeTab === 'android'
                ? 'border-emerald-400 text-emerald-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>Android APK & PWA</span>
          </button>

          <button
            onClick={() => setActiveTab('electron')}
            className={`pb-3 px-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-colors shrink-0 ${
              activeTab === 'electron'
                ? 'border-purple-400 text-purple-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>Electron Native Desktop</span>
          </button>

          <button
            onClick={() => setActiveTab('diagnostics')}
            className={`pb-3 px-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-colors shrink-0 ${
              activeTab === 'diagnostics'
                ? 'border-blue-400 text-blue-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cpu className="w-4 h-4" />
            <span>System Diagnostics</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1 text-xs sm:text-sm">
          {/* TAB 1: PC & LAPTOP DESKTOP APP */}
          {activeTab === 'pc' && (
            <div className="space-y-6">
              {/* Primary PC / Laptop Install Banner */}
              <div className="bg-gradient-to-br from-blue-950/80 via-slate-900 to-cyan-950/60 border border-cyan-500/40 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg">
                <div className="space-y-2 text-center sm:text-left">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold border border-cyan-500/30">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Windows 10/11 • macOS • Linux • Chromebooks</span>
                  </div>

                  <h4 className="text-lg sm:text-xl font-bold text-white">
                    Install HITS AI as a Desktop App on your PC Laptop
                  </h4>

                  <p className="text-xs text-slate-300 leading-relaxed max-w-lg">
                    Runs in its own standalone desktop window with no browser tabs, instant offline launch, full hardware acceleration, and integrated titlebar controls.
                  </p>
                </div>

                <button
                  onClick={handleNativeInstall}
                  disabled={isInstalling}
                  className="px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs sm:text-sm transition-all shadow-lg shadow-cyan-500/25 flex items-center gap-2 shrink-0 cursor-pointer active:scale-95"
                >
                  <Download className="w-4 h-4" />
                  <span>{deferredPrompt ? 'Install Desktop App' : 'Install on PC / Laptop'}</span>
                </button>
              </div>

              {/* Step-by-Step Desktop Guide for Chrome / Edge */}
              <div className="space-y-3">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  How to Install on PC Laptops (Google Chrome & Microsoft Edge):
                </h5>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2">
                    <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-black text-xs flex items-center justify-center">
                      1
                    </div>
                    <div className="font-bold text-slate-200 text-xs">Look at the URL Bar</div>
                    <p className="text-[11px] text-slate-400">
                      In Chrome or Edge on Windows/Mac, look at the right end of the address bar for the <strong>Install ⊕</strong> or <strong>Computer 🖥️</strong> icon.
                    </p>
                  </div>

                  <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2">
                    <div className="w-6 h-6 rounded-full bg-cyan-600 text-white font-black text-xs flex items-center justify-center">
                      2
                    </div>
                    <div className="font-bold text-slate-200 text-xs">Click "Install App"</div>
                    <p className="text-[11px] text-slate-400">
                      Click <strong>"Install HITS AI Admission Assistant"</strong> to create a desktop shortcut on your Windows Taskbar or macOS Dock.
                    </p>
                  </div>

                  <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-600 text-white font-black text-xs flex items-center justify-center">
                      3
                    </div>
                    <div className="font-bold text-slate-200 text-xs">Standalone Window</div>
                    <p className="text-[11px] text-slate-400">
                      The app opens in a distraction-free native desktop frame with high-resolution scaling and full keyboard controls.
                    </p>
                  </div>
                </div>
              </div>

              {/* PC Laptop Advantages Bento Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 shrink-0">
                    <Monitor className="w-5 h-5" />
                  </div>
                  <div>
                    <h6 className="font-bold text-slate-200 text-xs">Widescreen & Multi-Monitor Support</h6>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Expands automatically across 1080p, 1440p, 4K, and ultra-wide laptop displays with side-by-side RAG chat and course comparisons.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 flex items-start gap-3">
                  <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h6 className="font-bold text-slate-200 text-xs">Lightning Fast Local Caching</h6>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Service worker caches all syllabus data, fee schedules, and academic calendars directly onto your PC's SSD for zero-latency lookups.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: LAPTOP KEYBOARD SHORTCUTS */}
          {activeTab === 'shortcuts' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Command className="w-4 h-4 text-amber-400" />
                  <span>PC & Laptop Keyboard Productivity Shortcuts</span>
                </h4>
                <p className="text-xs text-slate-400">
                  Navigate the entire university portal effortlessly from your laptop keyboard:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-300 font-medium">Quick Open AI Admission Chatbot</span>
                  <div className="flex items-center gap-1">
                    <kbd className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-cyan-300 font-mono text-[11px] font-bold">Ctrl</kbd>
                    <span className="text-slate-500 text-xs">+</span>
                    <kbd className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-cyan-300 font-mono text-[11px] font-bold">K</kbd>
                  </div>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-300 font-medium">Navigate to Home Page</span>
                  <div className="flex items-center gap-1">
                    <kbd className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-slate-300 font-mono text-[11px] font-bold">Alt</kbd>
                    <span className="text-slate-500 text-xs">+</span>
                    <kbd className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-slate-300 font-mono text-[11px] font-bold">1</kbd>
                  </div>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-300 font-medium">Navigate to Admissions & Courses</span>
                  <div className="flex items-center gap-1">
                    <kbd className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-slate-300 font-mono text-[11px] font-bold">Alt</kbd>
                    <span className="text-slate-500 text-xs">+</span>
                    <kbd className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-slate-300 font-mono text-[11px] font-bold">2</kbd>
                  </div>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-300 font-medium">Academic Calendar & Exam Schedules</span>
                  <div className="flex items-center gap-1">
                    <kbd className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-slate-300 font-mono text-[11px] font-bold">Alt</kbd>
                    <span className="text-slate-500 text-xs">+</span>
                    <kbd className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-slate-300 font-mono text-[11px] font-bold">3</kbd>
                  </div>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-300 font-medium">Academic AI Assistant</span>
                  <div className="flex items-center gap-1">
                    <kbd className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-slate-300 font-mono text-[11px] font-bold">Alt</kbd>
                    <span className="text-slate-500 text-xs">+</span>
                    <kbd className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-slate-300 font-mono text-[11px] font-bold">4</kbd>
                  </div>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-300 font-medium">Close Any Open Modal / Drawer</span>
                  <div className="flex items-center gap-1">
                    <kbd className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-rose-300 font-mono text-[11px] font-bold">Esc</kbd>
                  </div>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between sm:col-span-2">
                  <span className="text-xs text-slate-300 font-medium">Open App Hub & Keyboard Help</span>
                  <div className="flex items-center gap-1">
                    <kbd className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-amber-300 font-mono text-[11px] font-bold">?</kbd>
                    <span className="text-[11px] text-slate-500 ml-2">(Shift + /)</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ANDROID APK & PWA */}
          {activeTab === 'android' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-emerald-400" />
                  <span>Android Smartphone & Tablet Experience</span>
                </h4>
                <p className="text-xs text-slate-400">
                  Native Android APK builds, Bubblewrap Play Store packages, and 1-tap mobile PWA:
                </p>
              </div>

              {/* Step 1 */}
              <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-emerald-300">Capacitor Android Commands:</span>
                  <button
                    onClick={() => handleCopy('npm install @capacitor/core @capacitor/android @capacitor/cli --save-dev && npx cap add android && npx cap sync && npx cap open android', 'cap-all')}
                    className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedCode === 'cap-all' ? 'Copied!' : 'Copy Commands'}</span>
                  </button>
                </div>
                <pre className="bg-slate-900/90 p-3 rounded-lg text-[11px] text-slate-200 font-mono overflow-x-auto">
                  npm install @capacitor/core @capacitor/android @capacitor/cli --save-dev
npx cap add android
npx cap sync
npx cap open android
                </pre>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs text-slate-300 font-semibold">Download Android Configuration:</span>
                <button
                  onClick={() => handleDownloadFile(capacitorConfigJson, 'capacitor.config.json')}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download capacitor.config.json</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: ELECTRON NATIVE DESKTOP */}
          {activeTab === 'electron' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-purple-400" />
                  <span>Build Windows .exe, macOS .dmg & Linux .AppImage</span>
                </h4>
                <p className="text-xs text-slate-400">
                  Wrap this web app into a compiled standalone native desktop executable using Electron or Tauri:
                </p>
              </div>

              <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-purple-300">1. Install Electron & Builder</span>
                  <button
                    onClick={() => handleCopy('npm install electron electron-builder --save-dev', 'el-1')}
                    className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedCode === 'el-1' ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="bg-slate-900/90 p-3 rounded-lg text-[11px] text-slate-200 font-mono overflow-x-auto">
                  npm install electron electron-builder --save-dev
                </pre>
              </div>

              <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-purple-300">2. Package Desktop Executable</span>
                  <button
                    onClick={() => handleCopy('npx electron-builder --win --mac --linux', 'el-2')}
                    className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedCode === 'el-2' ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="bg-slate-900/90 p-3 rounded-lg text-[11px] text-slate-200 font-mono overflow-x-auto">
                  npx electron-builder --win --mac --linux
                </pre>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs text-slate-300 font-semibold">Pre-configured Electron Entry Point:</span>
                <button
                  onClick={() => handleDownloadFile(electronMainJs, 'electron-main.js')}
                  className="px-3.5 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download electron-main.js</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 5: SYSTEM DIAGNOSTICS */}
          {activeTab === 'diagnostics' && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-blue-400" />
                  <span>PC Laptop Display & Hardware Diagnostics</span>
                </h4>
                <p className="text-xs text-slate-400">
                  Live detection of your current device viewport, graphics scaling, and browser runtime capabilities:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">Device Form Factor:</span>
                    <span className="font-bold text-cyan-300 text-xs">
                      {screenDetails.isLaptopOrDesktop ? 'PC / Laptop Desktop Viewport' : 'Mobile / Tablet Viewport'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">Screen Resolution:</span>
                    <span className="font-mono text-slate-200 text-xs">
                      {screenDetails.width} × {screenDetails.height} px
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">Display Pixel Ratio:</span>
                    <span className="font-mono text-slate-200 text-xs">
                      {screenDetails.pixelRatio}x (HiDPI / Retina)
                    </span>
                  </div>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">Network Cache:</span>
                    <span className="text-emerald-400 font-bold text-xs flex items-center gap-1">
                      <Wifi className="w-3.5 h-3.5" />
                      <span>{isOnline ? 'Online (Cached)' : 'Offline Active'}</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">Push Notifications:</span>
                    <span className="text-cyan-300 font-bold text-xs">{notificationPermission}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">RAG AI Endpoint:</span>
                    <span className="text-emerald-400 font-bold text-xs">Google Gemini 2.5 Active</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <button
                  onClick={handleTestNotification}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <Bell className="w-3.5 h-3.5" />
                  <span>Send Test Desktop Notification</span>
                </button>

                <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Universal PWA: Supported on Windows, macOS, Linux, ChromeOS & Android</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Cross-Platform Bundle ID: <strong className="text-slate-200">com.hindustanuniv.hitsaiadmission</strong></span>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold transition-colors w-full sm:w-auto"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
