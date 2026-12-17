/**
 * Agentic Tool 4: get_dates(exam)
 * Enforces Asia/Kolkata authoritative date verification and automatic expiry filtering.
 * Expired dates are NEVER returned as active/upcoming.
 */

import {
  INITIAL_OFFICIAL_ADMISSION_DATES,
  OfficialAdmissionDateRecord,
} from '../../data/officialAdmissionDatesData';

type DatesProviderFn = () => OfficialAdmissionDateRecord[];
let liveDatesProvider: DatesProviderFn = () => INITIAL_OFFICIAL_ADMISSION_DATES;

export function registerAdmissionDatesProvider(provider: DatesProviderFn): void {
  liveDatesProvider = provider;
}

export function getISTNow(): Date {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const parts = formatter.formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value || '00';
  return new Date(`${get('year')}-${get('month')}-${get('day')}T${get('hour')}:${get('minute')}:${get('second')}+05:30`);
}

function isPastInIST(deadlineIso: string): boolean {
  const d = new Date(deadlineIso);
  if (Number.isNaN(d.getTime())) return false;
  return getISTNow().getTime() >= d.getTime();
}

export function executeGetDatesTool(args: { exam?: string; academicYear?: string }): {
  ok: boolean;
  data?: {
    timeZone: 'Asia/Kolkata';
    evaluatedAtIST: string;
    activeDates: Array<{
      id: string;
      program: string;
      academicYear: string;
      dateType: string;
      displayDate: string;
      status: string;
      officialSourceUrl: string;
      lastVerifiedTimestamp: string;
      isExtensionConfirmed: boolean;
      extensionNotificationRef?: string;
    }>;
    expiredOrClosedCount: number;
    expiredNotice?: string;
    verificationFallbackMessage?: string;
  };
  error?: string;
} {
  const records = liveDatesProvider();
  const istNow = getISTNow().toISOString();
  const examFilter = (args.exam || '').trim().toLowerCase();
  const targetYear = args.academicYear || '2026-2027';

  const matchingYear = records.filter((r) => r.academicYear === targetYear);
  const filtered = examFilter
    ? matchingYear.filter(
        (r) =>
          r.program.toLowerCase().includes(examFilter) ||
          r.dateType.toLowerCase().includes(examFilter) ||
          r.notes.toLowerCase().includes(examFilter)
      )
    : matchingYear;

  const candidateSet = filtered.length > 0 ? filtered : matchingYear;

  const active = candidateSet.filter(
    (r) => (r.status === 'Open' || r.status === 'Upcoming') && !isPastInIST(r.deadlineDate)
  );
  const expiredOrClosed = candidateSet.filter(
    (r) => r.status === 'Closed' || isPastInIST(r.deadlineDate)
  );

  if (active.length === 0 && expiredOrClosed.length > 0) {
    return {
      ok: true,
      data: {
        timeZone: 'Asia/Kolkata',
        evaluatedAtIST: istNow,
        activeDates: [],
        expiredOrClosedCount: expiredOrClosed.length,
        expiredNotice:
          'The published deadline(s) for this cycle have passed as of current Asia/Kolkata time. Please check the official HITS admission portal at https://apply.hindustanuniv.ac.in/ for any new notification.',
      },
    };
  }

  if (active.length === 0) {
    return {
      ok: true,
      data: {
        timeZone: 'Asia/Kolkata',
        evaluatedAtIST: istNow,
        activeDates: [],
        expiredOrClosedCount: 0,
        verificationFallbackMessage:
          'Admission date could not be verified from the currently available official HITS sources. Please check the official admission portal for the latest notification.',
      },
    };
  }

  return {
    ok: true,
    data: {
      timeZone: 'Asia/Kolkata',
      evaluatedAtIST: istNow,
      activeDates: active.map((d) => ({
        id: d.id,
        program: d.program,
        academicYear: d.academicYear,
        dateType: d.dateType,
        displayDate: d.displayDate,
        status: d.status,
        officialSourceUrl: d.officialSourceUrl,
        lastVerifiedTimestamp: d.lastVerifiedTimestamp,
        isExtensionConfirmed: d.isExtensionConfirmed,
        extensionNotificationRef: d.extensionNotificationRef,
      })),
      expiredOrClosedCount: expiredOrClosed.length,
    },
  };
}
