/**
 * Subtle PWA Offline Status Bar & Install Banner (Upgrade 10)
 */

import React, { useState } from 'react';
import { WifiOff, Download, X } from 'lucide-react';
import { usePWAInstall } from '../pwa/usePWAInstall';

export const PWAInstallBanner: React.FC = () => {
  const { canInstall, isOnline, promptInstall } = usePWAInstall();
  const [dismissed, setDismissed] = useState(false);

  return (
    <>
      {!isOnline && (
        <div
          role="status"
          className="bg-amber-950/95 text-amber-100 border-b border-amber-600/50 px-4 py-2 text-xs flex items-center justify-center gap-2"
        >
          <WifiOff className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong>Offline Mode:</strong> Live Asia/Kolkata admission dates, Hybrid RAG, and fee updates require connectivity. Cached deadlines are not displayed as current.
          </span>
        </div>
      )}

      {canInstall && !dismissed && (
        <div className="bg-[#0B2545] border-b border-amber-500/30 text-slate-100 px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Download className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              Install <strong>HITS Admission AI</strong> on your device for quick launch and admission deadline reminders.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => promptInstall()}
              className="px-3 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-[11px] cursor-pointer"
            >
              Install App
            </button>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              className="p-1 text-slate-400 hover:text-white cursor-pointer"
              aria-label="Dismiss install banner"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
