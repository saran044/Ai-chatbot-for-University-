import { 
  OfficialAdmissionDateRecord, 
  AdmissionDateType, 
  AdmissionDateStatus, 
  INITIAL_OFFICIAL_ADMISSION_DATES,
  AdmissionDateAuditEntry
} from '../data/officialAdmissionDatesData';

const STORAGE_KEY = 'hits_official_admission_dates_v1';

/**
 * Standard unverified notice mandated by official HITS accuracy guidelines
 */
export const UNVERIFIED_SOURCE_NOTICE = 
  "Admission date could not be verified from the currently available official HITS sources. Please check the official admission portal for the latest notification.";

export const OFFICIAL_ADMISSION_PORTAL_URL = "https://apply.hindustanuniv.ac.in/";
export const OFFICIAL_MAIN_WEBSITE_URL = "https://hindustanuniv.ac.in/";

/**
 * Retrieves the current timestamp formatted in Asia/Kolkata (IST) time zone
 */
export function getAsiaKolkataNow(): Date {
  const now = new Date();
  // Format to Asia/Kolkata ISO-comparable string
  const istFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  const parts = istFormatter.formatToParts(now);
  const findPart = (type: string) => parts.find(p => p.type === type)?.value || '00';
  
  const year = findPart('year');
  const month = findPart('month');
  const day = findPart('day');
  const hour = findPart('hour');
  const minute = findPart('minute');
  const second = findPart('second');

  return new Date(`${year}-${month}-${day}T${hour}:${minute}:${second}+05:30`);
}

/**
 * Checks if a given ISO deadline has passed strictly in Asia/Kolkata time zone
 */
export function isDeadlineExpiredInIST(deadlineIso: string): boolean {
  try {
    const deadlineDate = new Date(deadlineIso);
    if (isNaN(deadlineDate.getTime())) return false;
    
    const nowIST = getAsiaKolkataNow();
    return nowIST.getTime() >= deadlineDate.getTime();
  } catch {
    return false;
  }
}

/**
 * Formats an ISO string to a human-readable Asia/Kolkata (IST) timestamp
 */
export function formatISTDateTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return isoString;
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(date) + ' IST';
  } catch {
    return isoString;
  }
}

/**
 * Loads admission date records from local storage or defaults to official initial set
 */
export function loadAdmissionDateRecords(): OfficialAdmissionDateRecord[] {
  if (typeof window === 'undefined') return INITIAL_OFFICIAL_ADMISSION_DATES;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveAdmissionDateRecords(INITIAL_OFFICIAL_ADMISSION_DATES);
      return INITIAL_OFFICIAL_ADMISSION_DATES;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return INITIAL_OFFICIAL_ADMISSION_DATES;
  } catch {
    return INITIAL_OFFICIAL_ADMISSION_DATES;
  }
}

/**
 * Saves admission date records to persistent storage
 */
export function saveAdmissionDateRecords(records: OfficialAdmissionDateRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch (e) {
    console.error('Failed to save admission date records to localStorage:', e);
  }
}

/**
 * Evaluates all admission dates against current Asia/Kolkata time,
 * automatically expires passed deadlines, and updates their status.
 */
export function runAutomaticExpiryCheck(records?: OfficialAdmissionDateRecord[]): {
  updatedRecords: OfficialAdmissionDateRecord[];
  expiredCount: number;
} {
  const currentRecords = records || loadAdmissionDateRecords();
  let expiredCount = 0;

  const evaluated = currentRecords.map((item) => {
    // If already closed or superseded, keep status
    if (item.status === 'Closed' || item.status === 'Superseded') {
      return item;
    }

    const hasExpired = isDeadlineExpiredInIST(item.deadlineDate);

    if (hasExpired) {
      expiredCount++;
      const updatedItem: OfficialAdmissionDateRecord = {
        ...item,
        status: 'Closed',
        notes: `Application/event period closed automatically on ${formatISTDateTime(item.deadlineDate)}. No unconfirmed extension assumed.`,
        auditLog: [
          ...(item.auditLog || []),
          {
            timestamp: getAsiaKolkataNow().toISOString(),
            reviewer: 'Automated IST Expiry Monitor',
            action: 'Auto-Expired & Marked Closed',
            note: `Deadline passed current Asia/Kolkata time. Removed from active listings without automatic extension.`,
            sourceUrl: item.officialSourceUrl
          }
        ]
      };
      return updatedItem;
    }

    return item;
  });

  if (expiredCount > 0 && typeof window !== 'undefined') {
    saveAdmissionDateRecords(evaluated);
  }

  return { updatedRecords: evaluated, expiredCount };
}

/**
 * Retrieves ONLY active, unexpired, officially verified admission dates for a specific academic year.
 * Expired, superseded, and unverified dates are strictly omitted.
 */
export function getActiveVerifiedAdmissionDates(options?: {
  academicYear?: string;
  program?: string;
  dateType?: AdmissionDateType;
}): OfficialAdmissionDateRecord[] {
  const { updatedRecords } = runAutomaticExpiryCheck();
  const currentAcademicYear = options?.academicYear || '2026-2027';

  return updatedRecords.filter((record) => {
    // Strict academic year match (prevent reusing previous year deadlines)
    if (record.academicYear !== currentAcademicYear) {
      return false;
    }

    // Must be in an active status
    if (record.status !== 'Open' && record.status !== 'Upcoming') {
      return false;
    }

    // Must strictly not be expired
    if (isDeadlineExpiredInIST(record.deadlineDate)) {
      return false;
    }

    // Filter by program if specified
    if (options?.program && !record.program.toLowerCase().includes(options.program.toLowerCase())) {
      return false;
    }

    // Filter by dateType if specified
    if (options?.dateType && record.dateType !== options.dateType) {
      return false;
    }

    return true;
  });
}

/**
 * Retrieves the historical and audit archive of expired, closed, superseded, and flagged dates.
 * These records are strictly never displayed as active opportunities to students.
 */
export function getHistoricalAdmissionDatesArchive(): OfficialAdmissionDateRecord[] {
  const { updatedRecords } = runAutomaticExpiryCheck();
  return updatedRecords.filter(
    (record) => record.status === 'Closed' || record.status === 'Superseded' || record.status === 'Needs Verification'
  );
}

/**
 * 5-POINT VERIFICATION CHECKLIST (Requirement 4)
 * Confirms whether a deadline can be safely displayed to prospective students.
 */
export interface DeadlineVerificationResult {
  isConfirmed: boolean;
  canDisplay: boolean;
  status: AdmissionDateStatus;
  checklist: {
    officialSourceConfirmed: boolean;
    academicYearAndProgramMatch: boolean;
    notSupersededByNewerNotice: boolean;
    deadlineNotExpired: boolean;
    sourceMetadataPresent: boolean;
  };
  sourceUrl: string;
  lastVerifiedDate: string;
  displayMessage: string;
  record?: OfficialAdmissionDateRecord;
}

export function verifyDeadlineBeforeDisplay(
  record: OfficialAdmissionDateRecord,
  targetAcademicYear = '2026-2027'
): DeadlineVerificationResult {
  const officialSourceConfirmed = 
    record.officialSourceUrl.startsWith('https://hindustanuniv.ac.in') || 
    record.officialSourceUrl.startsWith('https://apply.hindustanuniv.ac.in');
  
  const academicYearAndProgramMatch = 
    record.academicYear === targetAcademicYear && record.program.trim().length > 0;
  
  const notSupersededByNewerNotice = 
    record.status !== 'Superseded' && !record.supersededByNotificationId;
  
  const deadlineNotExpired = 
    !isDeadlineExpiredInIST(record.deadlineDate) && record.status !== 'Closed';
  
  const sourceMetadataPresent = 
    !!record.officialSourceUrl && !!record.lastVerifiedTimestamp;

  const isConfirmed = 
    officialSourceConfirmed && 
    academicYearAndProgramMatch && 
    notSupersededByNewerNotice && 
    deadlineNotExpired && 
    sourceMetadataPresent &&
    record.status !== 'Needs Verification';

  let displayMessage = '';
  if (!isConfirmed) {
    if (!officialSourceConfirmed || record.status === 'Needs Verification') {
      displayMessage = UNVERIFIED_SOURCE_NOTICE;
    } else if (!deadlineNotExpired) {
      displayMessage = `The published deadline for ${record.program} (${record.dateType}) expired on ${formatISTDateTime(record.deadlineDate)}. Application period is closed.`;
    } else if (!notSupersededByNewerNotice) {
      displayMessage = `This admission notice has been superseded by a newer official university circular.`;
    } else if (!academicYearAndProgramMatch) {
      displayMessage = `This deadline belongs to academic year ${record.academicYear} and cannot be used for ${targetAcademicYear}.`;
    }
  } else {
    displayMessage = `${record.program} - ${record.dateType}: ${record.displayDate}`;
  }

  return {
    isConfirmed,
    canDisplay: isConfirmed,
    status: record.status,
    checklist: {
      officialSourceConfirmed,
      academicYearAndProgramMatch,
      notSupersededByNewerNotice,
      deadlineNotExpired,
      sourceMetadataPresent
    },
    sourceUrl: record.officialSourceUrl,
    lastVerifiedDate: record.lastVerifiedTimestamp,
    displayMessage,
    record
  };
}

/**
 * CHATBOT RESPONSE RULES FOR ADMISSION DATES (Requirement 6)
 * Generates verified, compliant responses for deadline and key-date inquiries.
 */
export interface ChatbotDateQueryResponse {
  content: string;
  bullets: string[];
  source: string;
  confidence: 'Verified' | 'Knowledge Base';
  officialPortalUrl: string;
  hasExpiredDeadline: boolean;
  hasActiveExtension: boolean;
  activeDeadlinesCount: number;
}

export function handleChatbotAdmissionDateQuery(
  userQuery: string,
  academicYear = '2026-2027'
): ChatbotDateQueryResponse | null {
  const q = userQuery.toLowerCase().trim();
  
  // Detect date/deadline intent
  const isDateInquiry = 
    q.includes('last date') ||
    q.includes('deadline') ||
    q.includes('closing date') ||
    q.includes('when is the last date to apply') ||
    q.includes('application open') ||
    q.includes('is admission still open') ||
    q.includes('exam date') ||
    q.includes('counselling date') ||
    q.includes('counseling date') ||
    q.includes('important dates') ||
    q.includes('key dates');

  if (!isDateInquiry) return null;

  const { updatedRecords } = runAutomaticExpiryCheck();

  // Find relevant program filter from query if specific
  let programFilter = '';
  if (q.includes('b.tech') || q.includes('btech') || q.includes('hitseee') || q.includes('engineering') || q.includes('b.arch')) {
    programFilter = 'HITSEEE';
  } else if (q.includes('mba') || q.includes('management') || q.includes('hits-cat')) {
    programFilter = 'School of Management';
  } else if (q.includes('law') || q.includes('llb') || q.includes('ll.b')) {
    programFilter = 'School of Law';
  } else if (q.includes('phd') || q.includes('research') || q.includes('doctoral')) {
    programFilter = 'Ph.D';
  }

  // Active records for current academic year
  const activeRecords = updatedRecords.filter(r => {
    if (r.academicYear !== academicYear) return false;
    if (r.status !== 'Open' && r.status !== 'Upcoming') return false;
    if (isDeadlineExpiredInIST(r.deadlineDate)) return false;
    if (programFilter && !r.program.toLowerCase().includes(programFilter.toLowerCase())) return false;
    return true;
  });

  // Closed/expired records for current academic year
  const closedRecords = updatedRecords.filter(r => {
    if (r.academicYear !== academicYear) return false;
    if (r.status === 'Closed' || isDeadlineExpiredInIST(r.deadlineDate)) {
      if (programFilter && !r.program.toLowerCase().includes(programFilter.toLowerCase())) return false;
      return true;
    }
    return false;
  });

  // Check for confirmed official extension
  const extendedRecords = activeRecords.filter(r => r.isExtensionConfirmed);

  // CASE 1: Extended deadline confirmed by official notice
  if (extendedRecords.length > 0) {
    const ext = extendedRecords[0];
    return {
      content: `The official application deadline for ${ext.program} has been officially extended to ${ext.displayDate}.`,
      bullets: [
        `Program: ${ext.program} (${ext.academicYear})`,
        `Revised Closing Deadline: ${ext.displayDate}`,
        `Official Notification: ${ext.extensionNotificationRef || 'HITS Official Extension Circular'}`,
        `Time Zone: Asia/Kolkata (IST)`,
        `Official Portal: ${ext.officialSourceUrl}`,
        `Last Verified: ${formatISTDateTime(ext.lastVerifiedTimestamp)}`
      ],
      source: ext.officialSourceTitle || 'HITS Official Admissions Notice',
      confidence: 'Verified',
      officialPortalUrl: ext.officialSourceUrl,
      hasExpiredDeadline: false,
      hasActiveExtension: true,
      activeDeadlinesCount: activeRecords.length
    };
  }

  // CASE 2: Active unexpired verified deadline exists
  if (activeRecords.length > 0) {
    const activeApp = activeRecords.find(r => r.dateType === 'Application Closing Date') || activeRecords[0];
    
    // Group other key dates (e.g. entrance exam or counselling)
    const otherDates = activeRecords
      .filter(r => r.id !== activeApp.id)
      .map(r => `${r.dateType}: ${r.displayDate}`);

    return {
      content: `The active verified deadline to apply for ${activeApp.program} for academic year ${academicYear} is ${activeApp.displayDate}.`,
      bullets: [
        `Program: ${activeApp.program}`,
        `Application Closing Date: ${activeApp.displayDate}`,
        ...(otherDates.length > 0 ? [`Subsequent Events: ${otherDates.join(' | ')}`] : []),
        `Official Portal: ${activeApp.officialSourceUrl}`,
        `Time Zone: Asia/Kolkata (IST)`,
        `Last Verified from Official Sources: ${formatISTDateTime(activeApp.lastVerifiedTimestamp)}`
      ],
      source: activeApp.officialSourceTitle || 'HITS Official Admissions Portal',
      confidence: 'Verified',
      officialPortalUrl: activeApp.officialSourceUrl,
      hasExpiredDeadline: false,
      hasActiveExtension: false,
      activeDeadlinesCount: activeRecords.length
    };
  }

  // CASE 3: Deadline has expired with NO extension confirmed
  if (closedRecords.length > 0) {
    const closedApp = closedRecords.find(r => r.dateType === 'Application Closing Date') || closedRecords[0];
    
    // Check if an upcoming counselling date is still valid for registered candidates! (Requirement 3 & Test Case 8)
    const upcomingCounselling = updatedRecords.find(
      r => r.academicYear === academicYear &&
           r.program === closedApp.program &&
           r.dateType === 'Counselling Date' &&
           !isDeadlineExpiredInIST(r.deadlineDate)
    );

    const counsellingNote = upcomingCounselling
      ? `Upcoming Counselling for Registered Candidates: ${upcomingCounselling.displayDate} (Active)`
      : null;

    return {
      content: `The published application deadline for ${closedApp.program} (${closedApp.displayDate}) has passed, and this application window is officially closed. Applications cannot be accepted without a new official extension notification.`,
      bullets: [
        `Program: ${closedApp.program} (${closedApp.academicYear})`,
        `Status: Application Window Closed (No Extension Confirmed)`,
        `Published Deadline Passed: ${closedApp.displayDate}`,
        ...(counsellingNote ? [counsellingNote] : []),
        `Official Portal: Please check ${OFFICIAL_ADMISSION_PORTAL_URL} for any future admission cycle announcements.`,
        `Last Verified: ${formatISTDateTime(closedApp.lastVerifiedTimestamp)}`
      ],
      source: 'HITS Admissions Portal Official Closure Protocol',
      confidence: 'Verified',
      officialPortalUrl: OFFICIAL_ADMISSION_PORTAL_URL,
      hasExpiredDeadline: true,
      hasActiveExtension: false,
      activeDeadlinesCount: 0
    };
  }

  // CASE 4: Date could not be verified from official HITS sources
  return {
    content: UNVERIFIED_SOURCE_NOTICE,
    bullets: [
      `Official Admissions Portal: ${OFFICIAL_ADMISSION_PORTAL_URL}`,
      `Main Website: ${OFFICIAL_MAIN_WEBSITE_URL}`,
      `Central Admissions Helpline: 1800 425 44 38 (Toll Free)`,
      `Note: To ensure strict factual accuracy, HITS Assistant does not invent, estimate, or assume unverified admission deadlines.`
    ],
    source: 'HITS Information Quality Safety Policy',
    confidence: 'Knowledge Base',
    officialPortalUrl: OFFICIAL_ADMISSION_PORTAL_URL,
    hasExpiredDeadline: false,
    hasActiveExtension: false,
    activeDeadlinesCount: 0
  };
}

/**
 * ADMIN CONTROLS: Confirm an official deadline extension
 */
export function adminConfirmExtension(
  id: string,
  newDeadlineIso: string,
  newDisplayDate: string,
  extensionNotificationRef: string,
  reviewerName: string,
  note: string
): OfficialAdmissionDateRecord[] {
  const records = loadAdmissionDateRecords();
  const updated = records.map((r) => {
    if (r.id === id) {
      const audit: AdmissionDateAuditEntry = {
        timestamp: getAsiaKolkataNow().toISOString(),
        reviewer: reviewerName || 'Authorized HITS Administrator',
        action: 'Official Extension Confirmed',
        note: `Extended to ${newDisplayDate}. Official Notification: ${extensionNotificationRef}. Note: ${note}`,
        sourceUrl: r.officialSourceUrl
      };

      return {
        ...r,
        deadlineDate: newDeadlineIso,
        displayDate: newDisplayDate,
        isExtensionConfirmed: true,
        extensionNotificationRef,
        status: (isDeadlineExpiredInIST(newDeadlineIso) ? 'Closed' : 'Open') as AdmissionDateStatus,
        lastVerifiedTimestamp: getAsiaKolkataNow().toISOString(),
        notes: `Officially extended under circular: ${extensionNotificationRef}. ${note}`,
        auditLog: [...(r.auditLog || []), audit]
      };
    }
    return r;
  });

  saveAdmissionDateRecords(updated);
  return updated;
}

/**
 * ADMIN CONTROLS: Mark an outdated or conflicting deadline as superseded
 */
export function adminMarkSuperseded(
  id: string,
  supersededByNotificationId: string,
  reviewerName: string,
  note: string
): OfficialAdmissionDateRecord[] {
  const records = loadAdmissionDateRecords();
  const updated = records.map((r) => {
    if (r.id === id) {
      const audit: AdmissionDateAuditEntry = {
        timestamp: getAsiaKolkataNow().toISOString(),
        reviewer: reviewerName || 'Authorized HITS Administrator',
        action: 'Marked Superseded',
        note: `Superseded by notice ID: ${supersededByNotificationId}. Note: ${note}`,
        sourceUrl: r.officialSourceUrl
      };

      return {
        ...r,
        status: 'Superseded' as AdmissionDateStatus,
        supersededByNotificationId,
        lastVerifiedTimestamp: getAsiaKolkataNow().toISOString(),
        notes: `Superseded by newer official notification (${supersededByNotificationId}). ${note}`,
        auditLog: [...(r.auditLog || []), audit]
      };
    }
    return r;
  });

  saveAdmissionDateRecords(updated);
  return updated;
}

/**
 * ADMIN CONTROLS: Re-verify an active admission date against official website
 */
export function adminReverifyDate(
  id: string,
  reviewerName: string,
  note: string
): OfficialAdmissionDateRecord[] {
  const records = loadAdmissionDateRecords();
  const updated = records.map((r) => {
    if (r.id === id) {
      const isExpired = isDeadlineExpiredInIST(r.deadlineDate);
      const audit: AdmissionDateAuditEntry = {
        timestamp: getAsiaKolkataNow().toISOString(),
        reviewer: reviewerName || 'Authorized HITS Administrator',
        action: 'Official Source Re-verified',
        note: `Verified on ${r.officialSourceUrl}. ${note}`,
        sourceUrl: r.officialSourceUrl
      };

      return {
        ...r,
        status: isExpired ? 'Closed' : ('Open' as AdmissionDateStatus),
        lastVerifiedTimestamp: getAsiaKolkataNow().toISOString(),
        auditLog: [...(r.auditLog || []), audit]
      };
    }
    return r;
  });

  saveAdmissionDateRecords(updated);
  return updated;
}

/**
 * Reset admission dates to the canonical initial seed
 */
export function resetAdmissionDatesToDefault(): OfficialAdmissionDateRecord[] {
  saveAdmissionDateRecords(INITIAL_OFFICIAL_ADMISSION_DATES);
  return INITIAL_OFFICIAL_ADMISSION_DATES;
}

/**
 * Automated Verification Suite for the 8 Requirements specified by the User:
 */
export interface AdmissionDateTestCaseResult {
  testCaseNumber: number;
  title: string;
  expectedBehavior: string;
  actualStatus: string;
  passed: boolean;
  explanation: string;
  sourceUrl: string;
  dateType: string;
}

export function runAllAdmissionDateTestCases(): AdmissionDateTestCaseResult[] {
  const records = loadAdmissionDateRecords();
  const results: AdmissionDateTestCaseResult[] = [];

  // 1. Future officially verified application deadline
  const tc1 = records.find(r => r.id === 'hitseee-2027-phase1-close');
  const tc1Expired = tc1 ? isDeadlineExpiredInIST(tc1.deadlineDate) : true;
  results.push({
    testCaseNumber: 1,
    title: 'Future, Officially Verified Application Deadline',
    expectedBehavior: 'Active, displayed as Open with verified source link and IST countdown.',
    actualStatus: tc1 && !tc1Expired ? `Verified Open (${tc1.displayDate})` : 'Failed / Expired',
    passed: !!tc1 && !tc1Expired && tc1.status === 'Open',
    explanation: 'HITSEEE application deadline is in the future, verified against apply.hindustanuniv.ac.in.',
    sourceUrl: tc1?.officialSourceUrl || '',
    dateType: 'Application Closing Date'
  });

  // 2. Application deadline that passed today
  const tc2 = records.find(r => r.id === 'phd-fellowship-winter-today');
  const tc2Expired = tc2 ? isDeadlineExpiredInIST(tc2.deadlineDate) : false;
  results.push({
    testCaseNumber: 2,
    title: 'Application Deadline That Passed Today (Asia/Kolkata)',
    expectedBehavior: 'Immediately transitioned to Closed upon cutoff. Omitted from active listings.',
    actualStatus: tc2Expired || tc2?.status === 'Closed' ? 'Closed (Immediate IST Expiry)' : 'Still Active',
    passed: tc2Expired || tc2?.status === 'Closed',
    explanation: 'Ph.D winter application deadline reached 6:00 PM IST cutoff today and is automatically closed.',
    sourceUrl: tc2?.officialSourceUrl || '',
    dateType: 'Application Closing Date'
  });

  // 3. Expired deadline with NO extension
  const tc3 = records.find(r => r.id === 'mba-hitscat-app-closed');
  results.push({
    testCaseNumber: 3,
    title: 'Expired Deadline With No Extension',
    expectedBehavior: 'Marked Closed, no automatic extension assumed, omitted from active upcoming cards.',
    actualStatus: tc3?.status === 'Closed' && !tc3.isExtensionConfirmed ? 'Closed (Archived in Historical Registry)' : 'Incorrectly Open',
    passed: tc3?.status === 'Closed' && !tc3?.isExtensionConfirmed,
    explanation: 'MBA application deadline expired on Oct 05 without extension circular; application period marked Closed.',
    sourceUrl: tc3?.officialSourceUrl || '',
    dateType: 'Application Closing Date'
  });

  // 4. Expired deadline with an Officially Confirmed Extension
  const tc4 = records.find(r => r.id === 'law-ba-llb-extended');
  results.push({
    testCaseNumber: 4,
    title: 'Expired Deadline With Officially Confirmed Extension',
    expectedBehavior: 'Displays revised deadline and explicitly cites official extension notification.',
    actualStatus: tc4?.isExtensionConfirmed && tc4.status === 'Open' ? `Open with Extension (${tc4.extensionNotificationRef})` : 'Not Extended',
    passed: !!tc4?.isExtensionConfirmed && tc4?.status === 'Open' && !!tc4?.extensionNotificationRef,
    explanation: 'School of Law application date extended to Oct 31, citing official notification HITS/SOL/2026/EXT-02.',
    sourceUrl: tc4?.officialSourceUrl || '',
    dateType: 'Application Closing Date'
  });

  // 5. Outdated brochure conflicting with newer official notification
  const tc5 = records.find(r => r.id === 'hitseee-outdated-brochure-date');
  results.push({
    testCaseNumber: 5,
    title: 'Outdated Brochure Conflicting with Newer Official Notification',
    expectedBehavior: 'Outdated brochure marked Superseded; newer active portal date prevails.',
    actualStatus: tc5?.status === 'Superseded' ? `Superseded by ${tc5.supersededByNotificationId}` : 'Conflicted',
    passed: tc5?.status === 'Superseded',
    explanation: 'Draft brochure date quarantined as Superseded; live portal date on apply.hindustanuniv.ac.in is used.',
    sourceUrl: tc5?.officialSourceUrl || '',
    dateType: 'Application Closing Date'
  });

  // 6. Deadline from the previous academic year
  const tc6 = records.find(r => r.id === 'hitseee-2025-previous-year-date');
  const activeCurrentYearDates = getActiveVerifiedAdmissionDates({ academicYear: '2026-2027' });
  const previousYearLeaked = activeCurrentYearDates.some(r => r.academicYear === '2025-2026');
  results.push({
    testCaseNumber: 6,
    title: 'Deadline From Previous Academic Year (2025-2026)',
    expectedBehavior: 'Blocked from current academic year queries, preserved strictly in archive.',
    actualStatus: tc6?.academicYear === '2025-2026' && !previousYearLeaked ? 'Archived (Isolated from 2026-27)' : 'Leaked to Current Year',
    passed: tc6?.academicYear === '2025-2026' && !previousYearLeaked,
    explanation: 'Previous 2025-26 cohort deadline isolated in archive; never reused for 2026-27 student inquiries.',
    sourceUrl: tc6?.officialSourceUrl || '',
    dateType: 'Application Closing Date'
  });

  // 7. Unavailable official website / unverified source
  const tc7 = records.find(r => r.id === 'sports-scholarship-unverified');
  const tc7Verification = tc7 ? verifyDeadlineBeforeDisplay(tc7) : null;
  results.push({
    testCaseNumber: 7,
    title: 'Unavailable Official Website / Unverified Source',
    expectedBehavior: 'Withheld from confirmed display. Displays standard official warning notice.',
    actualStatus: tc7?.status === 'Needs Verification' && !tc7Verification?.canDisplay ? 'Flagged & Withheld with Standard Warning' : 'Incorrectly Confirmed',
    passed: tc7?.status === 'Needs Verification' && !tc7Verification?.canDisplay,
    explanation: `Displays required notice: "${UNVERIFIED_SOURCE_NOTICE}"`,
    sourceUrl: tc7?.officialSourceUrl || '',
    dateType: 'Scholarship Deadline'
  });

  // 8. Upcoming counselling date after application deadline has passed
  const appClosing = records.find(r => r.id === 'mba-hitscat-app-closed');
  const counsellingActive = records.find(r => r.id === 'mba-hitscat-counselling-active');
  const isCounsellingStillValid = counsellingActive && !isDeadlineExpiredInIST(counsellingActive.deadlineDate);
  results.push({
    testCaseNumber: 8,
    title: 'Upcoming Counselling Date After Application Deadline Has Passed',
    expectedBehavior: 'Application marked Closed, but upcoming Counselling remains valid for eligible applicants.',
    actualStatus: appClosing?.status === 'Closed' && isCounsellingStillValid ? 'Application Closed | Counselling Active' : 'Failed',
    passed: appClosing?.status === 'Closed' && !!isCounsellingStillValid,
    explanation: 'MBA Application Closing Date passed (Oct 05), but Counselling Date (Oct 25) remains active for shortlisted candidates.',
    sourceUrl: counsellingActive?.officialSourceUrl || '',
    dateType: 'Counselling Date'
  });

  return results;
}
