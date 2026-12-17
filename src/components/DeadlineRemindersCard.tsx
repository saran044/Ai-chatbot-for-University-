/**
 * Local Deadline Reminder Notification Scheduler UI (Upgrade 10)
 * Lets applicants pick an official deadline or custom date/time (IST),
 * grant Notification permission, test/preview local notifications, and manage reminders.
 */

import React, { useEffect, useState } from 'react';
import { Bell, CalendarClock, Plus, Trash2, Info, CheckCircle2 } from 'lucide-react';
import {
  AdmissionDeadlineReminder,
  deleteDeadlineReminder,
  initializeSavedDeadlineReminders,
  loadDeadlineReminders,
  requestBrowserNotificationPermission,
  scheduleDeadlineReminder,
  triggerReminderNotification,
} from '../services/notifications/deadlineReminderService';

export const DeadlineRemindersCard: React.FC = () => {
  const [reminders, setReminders] = useState<AdmissionDeadlineReminder[]>(() => loadDeadlineReminders());
  const [permission, setPermission] = useState<NotificationPermission | 'unsupported'>(() =>
    typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'unsupported'
  );
  const [title, setTitle] = useState('HITSEEE 2026 Application Deadline Check');
  const [dateTimeLocal, setDateTimeLocal] = useState(() => {
    const d = new Date(Date.now() + 24 * 60 * 60 * 1000);
    return d.toISOString().slice(0, 16);
  });
  const [notes, setNotes] = useState('Check apply.hindustanuniv.ac.in before closing time (IST).');
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    initializeSavedDeadlineReminders();
  }, []);

  const handleRequestPermission = async () => {
    const status = await requestBrowserNotificationPermission();
    setPermission(status);
    if (status === 'granted') {
      setFeedback('Browser notifications enabled for admission reminders.');
    } else if (status === 'denied') {
      setFeedback('Notification permission denied in browser settings. Reminders remain saved locally in your list.');
    }
  };

  const handleAddReminder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !dateTimeLocal) return;

    if (permission === 'default') {
      const nextPerm = await requestBrowserNotificationPermission();
      setPermission(nextPerm);
    }

    const iso = new Date(dateTimeLocal).toISOString();
    scheduleDeadlineReminder({ title, targetIso: iso, notes });
    setReminders(loadDeadlineReminders());
    setFeedback('Admission reminder saved and scheduled locally.');
  };

  const handleTestPreview = async () => {
    let currentPerm = permission;
    if (currentPerm === 'default') {
      currentPerm = await requestBrowserNotificationPermission();
      setPermission(currentPerm);
    }
    if (currentPerm === 'granted') {
      triggerReminderNotification({
        id: 'preview',
        title: title || 'HITS Admission Reminder',
        targetIso: new Date().toISOString(),
        notes: 'Sample notification from HITS Intelligent Admission Enquiry System.',
        createdAt: new Date().toISOString(),
        triggered: true,
      });
      setFeedback('Test notification sent.');
    } else {
      setFeedback('Enable browser notifications above to preview a desktop/mobile alert.');
    }
  };

  const handleDelete = (id: string) => {
    setReminders(deleteDeadlineReminder(id));
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#0B2545] text-amber-400 flex items-center justify-center">
            <Bell className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-900">Local Admission Deadline Reminders</h3>
            <p className="text-[11px] text-slate-500">
              Schedule browser reminders for HITS application, exam, and counseling dates
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {permission === 'granted' ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Notifications Allowed</span>
            </span>
          ) : (
            <button
              type="button"
              onClick={handleRequestPermission}
              disabled={permission === 'unsupported'}
              className="px-3 py-1.5 rounded-lg bg-[#0B2545] text-white text-[11px] font-bold hover:bg-slate-800 cursor-pointer disabled:opacity-50"
            >
              Allow Notifications
            </button>
          )}
        </div>
      </div>

      <form onSubmit={handleAddReminder} className="grid grid-cols-1 md:grid-cols-12 gap-3 text-xs">
        <div className="md:col-span-5">
          <label className="block text-[11px] font-bold text-slate-700 mb-1">Reminder Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 bg-white"
            placeholder="e.g., HITSEEE Application Closing Date"
          />
        </div>
        <div className="md:col-span-4">
          <label className="block text-[11px] font-bold text-slate-700 mb-1">Date &amp; Time</label>
          <input
            type="datetime-local"
            value={dateTimeLocal}
            onChange={(e) => setDateTimeLocal(e.target.value)}
            required
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 bg-white"
          />
        </div>
        <div className="md:col-span-3 flex items-end gap-2">
          <button
            type="submit"
            className="flex-1 px-3 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Schedule</span>
          </button>
          <button
            type="button"
            onClick={handleTestPreview}
            className="px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold cursor-pointer"
          >
            Test
          </button>
        </div>
      </form>

      {feedback && <p className="text-[11px] text-blue-800 font-medium">{feedback}</p>}

      {reminders.length > 0 && (
        <div className="space-y-2 pt-1">
          {reminders.map((rem) => (
            <div
              key={rem.id}
              className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
            >
              <div className="flex items-center gap-2 min-w-0">
                <CalendarClock className="w-4 h-4 text-blue-700 shrink-0" />
                <div className="truncate">
                  <div className="font-bold text-slate-900 truncate">{rem.title}</div>
                  <div className="text-[11px] text-slate-500">
                    {new Date(rem.targetIso).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(rem.id)}
                className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg cursor-pointer"
                aria-label="Remove reminder"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-start gap-2 text-[11px] text-slate-500 bg-slate-50 border border-slate-200 rounded-lg p-2.5">
        <Info className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
        <span>
          <strong>Browser Capability Notice:</strong> Local scheduled notifications trigger while the app or browser session remains active. Background delivery when the browser/device is completely closed requires a Web Push VAPID server.
        </span>
      </div>
    </div>
  );
};
