import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

import { initializeSavedDeadlineReminders } from './services/notifications/deadlineReminderService';

// Register Service Worker for Installable PWA and Offline Support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then((registration) => {
        console.log('HITS AI ServiceWorker registered successfully:', registration.scope);
      })
      .catch((error) => {
        console.warn('ServiceWorker registration skipped or failed:', error);
      });
  });
}

if (typeof window !== 'undefined') {
  initializeSavedDeadlineReminders();
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

