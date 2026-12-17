/**
 * Local Admission Deadline Reminder Notifications Service (Upgrade 10)
 *
 * Uses Browser Notification API + localStorage persistence + active-tab timers.
 * Note on browser capability: Local scheduled browser notifications fire while the app/browser
 * tab or Service Worker remains active; background delivery when the device/browser is closed
 * requires a server-side Web Push VAPID service, which is transparently disclosed in the UI.
 */

export interface AdmissionDeadlineReminder {
  id: string;
  title: string;
  targetIso: string; // ISO date/time string
  notes?: string;
  createdAt: string;
  triggered: boolean;
}

const REMINDERS_STORAGE_KEY = 'hits_admission_deadline_reminders_v1';
const activeTimers = new Map<string, ReturnType<typeof setTimeout>>();

export function loadDeadlineReminders(): AdmissionDeadlineReminder[] {
  try {
    const raw = localStorage.getItem(REMINDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveDeadlineReminders(reminders: AdmissionDeadlineReminder[]): void {
  try {
    localStorage.setItem(REMINDERS_STORAGE_KEY, JSON.stringify(reminders));
  } catch {
    // ignore storage errors
  }
}

export async function requestBrowserNotificationPermission(): Promise<NotificationPermission | 'unsupported'> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  if (Notification.permission === 'granted') return 'granted';
  return await Notification.requestPermission();
}

export function triggerReminderNotification(reminder: AdmissionDeadlineReminder): void {
  if (typeof window === 'undefined' || !('Notification' in window)) return;
  if (Notification.permission !== 'granted') return;

  const title = `HITS Admission Reminder: ${reminder.title}`;
  const body = reminder.notes || `Scheduled reminder for ${new Date(reminder.targetIso).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST.`;

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready
      .then((reg) => {
        reg.showNotification(title, {
          body,
          icon: '/icon-192.png',
          badge: '/icon-192.png',
        });
      })
      .catch(() => {
        new Notification(title, { body, icon: '/icon-192.png' });
      });
  } else {
    new Notification(title, { body, icon: '/icon-192.png' });
  }
}

export function scheduleDeadlineReminder(params: {
  title: string;
  targetIso: string;
  notes?: string;
}): AdmissionDeadlineReminder {
  const reminder: AdmissionDeadlineReminder = {
    id: `rem-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: params.title.trim(),
    targetIso: params.targetIso,
    notes: params.notes?.trim(),
    createdAt: new Date().toISOString(),
    triggered: false,
  };

  const list = [reminder, ...loadDeadlineReminders()].slice(0, 25);
  saveDeadlineReminders(list);
  armReminderTimer(reminder);
  return reminder;
}

export function deleteDeadlineReminder(id: string): AdmissionDeadlineReminder[] {
  const timer = activeTimers.get(id);
  if (timer) {
    clearTimeout(timer);
    activeTimers.delete(id);
  }
  const next = loadDeadlineReminders().filter((r) => r.id !== id);
  saveDeadlineReminders(next);
  return next;
}

export function armReminderTimer(reminder: AdmissionDeadlineReminder): void {
  if (reminder.triggered) return;
  const targetMs = new Date(reminder.targetIso).getTime();
  if (Number.isNaN(targetMs)) return;

  const delayMs = targetMs - Date.now();
  // Browser setTimeout supports up to ~24.8 days (2^31 - 1 ms)
  if (delayMs > 0 && delayMs <= 2147483000) {
    const existing = activeTimers.get(reminder.id);
    if (existing) clearTimeout(existing);

    const timer = setTimeout(() => {
      triggerReminderNotification(reminder);
      const updated = loadDeadlineReminders().map((r) =>
        r.id === reminder.id ? { ...r, triggered: true } : r
      );
      saveDeadlineReminders(updated);
      activeTimers.delete(reminder.id);
    }, delayMs);

    activeTimers.set(reminder.id, timer);
  }
}

export function initializeSavedDeadlineReminders(): void {
  const list = loadDeadlineReminders();
  for (const r of list) {
    armReminderTimer(r);
  }
}
