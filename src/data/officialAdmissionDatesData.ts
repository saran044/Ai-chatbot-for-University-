export type AdmissionDateType =
  | 'Application Opening Date'
  | 'Application Closing Date'
  | 'Entrance Examination Date'
  | 'Counselling Date'
  | 'Document Submission Deadline'
  | 'Scholarship Deadline'
  | 'Academic Session Commencement Date';

export type AdmissionDateStatus =
  | 'Upcoming'
  | 'Open'
  | 'Closed'
  | 'Superseded'
  | 'Needs Verification';

export interface AdmissionDateAuditEntry {
  timestamp: string;
  reviewer: string;
  action: string;
  note: string;
  sourceUrl?: string;
}

export interface OfficialAdmissionDateRecord {
  id: string;
  program: string;
  academicYear: string;
  applicantCategory: string;
  dateType: AdmissionDateType;
  deadlineDate: string; // ISO format: YYYY-MM-DD or YYYY-MM-DDTHH:mm:ss
  displayDate: string;
  timeZone: 'Asia/Kolkata';
  officialSourceUrl: string;
  officialSourceTitle: string;
  lastVerifiedTimestamp: string;
  isExtensionConfirmed: boolean;
  extensionNotificationRef?: string;
  supersededByNotificationId?: string;
  status: AdmissionDateStatus;
  notes: string;
  auditLog: AdmissionDateAuditEntry[];
}

export const INITIAL_OFFICIAL_ADMISSION_DATES: OfficialAdmissionDateRecord[] = [
  // 1. Future officially verified application deadline
  {
    id: 'hitseee-2027-phase1-close',
    program: 'B.Tech / B.Arch Programs (HITSEEE)',
    academicYear: '2026-2027',
    applicantCategory: 'All Undergraduate Engineering & Architecture Aspirants',
    dateType: 'Application Closing Date',
    deadlineDate: '2026-11-20T23:59:59+05:30',
    displayDate: 'November 20, 2026 at 11:59 PM IST',
    timeZone: 'Asia/Kolkata',
    officialSourceUrl: 'https://apply.hindustanuniv.ac.in/',
    officialSourceTitle: 'HITS Admissions Portal - HITSEEE Schedule Notification',
    lastVerifiedTimestamp: '2026-10-09T08:30:00+05:30',
    isExtensionConfirmed: false,
    status: 'Open',
    notes: 'Official application window active on apply.hindustanuniv.ac.in.',
    auditLog: [
      {
        timestamp: '2026-10-09T08:30:00+05:30',
        reviewer: 'Registrar Admissions Desk',
        action: 'Verified Active Window',
        note: 'Confirmed active application portal registration form on apply.hindustanuniv.ac.in.',
        sourceUrl: 'https://apply.hindustanuniv.ac.in/'
      }
    ]
  },

  // 2. Future Entrance Examination Date
  {
    id: 'hitseee-2027-phase1-exam',
    program: 'B.Tech / B.Arch Programs (HITSEEE)',
    academicYear: '2026-2027',
    applicantCategory: 'Registered Candidates',
    dateType: 'Entrance Examination Date',
    deadlineDate: '2026-11-28T10:00:00+05:30',
    displayDate: 'November 28 - December 02, 2026 (Daily Slots) IST',
    timeZone: 'Asia/Kolkata',
    officialSourceUrl: 'https://hindustanuniv.ac.in/hitseee/',
    officialSourceTitle: 'HITS COE Entrance Examination Schedule Notification',
    lastVerifiedTimestamp: '2026-10-09T08:30:00+05:30',
    isExtensionConfirmed: false,
    status: 'Upcoming',
    notes: 'Online proctored computer-based test across designated regional centres.',
    auditLog: [
      {
        timestamp: '2026-10-09T08:30:00+05:30',
        reviewer: 'COE Admissions Cell',
        action: 'Verified Schedule',
        note: 'Slot booking timetable published in official candidate login.',
        sourceUrl: 'https://hindustanuniv.ac.in/hitseee/'
      }
    ]
  },

  // 3. Upcoming Counselling Date where Application Deadline is already CLOSED (Test Case 8)
  {
    id: 'mba-hitscat-counselling-active',
    program: 'MBA / PGDM Programs (School of Management)',
    academicYear: '2026-2027',
    applicantCategory: 'Shortlisted Merit Applicants with Valid CAT/MAT/HITS-CAT Scores',
    dateType: 'Counselling Date',
    deadlineDate: '2026-10-25T17:00:00+05:30',
    displayDate: 'October 25, 2026 at 10:00 AM - 5:00 PM IST',
    timeZone: 'Asia/Kolkata',
    officialSourceUrl: 'https://hindustanuniv.ac.in/school-of-management/',
    officialSourceTitle: 'School of Management Admissions Committee Circular',
    lastVerifiedTimestamp: '2026-10-09T08:30:00+05:30',
    isExtensionConfirmed: false,
    status: 'Upcoming',
    notes: 'Application deadline closed on Oct 05, but verified in-person counselling is active for eligible applicants.',
    auditLog: [
      {
        timestamp: '2026-10-06T10:00:00+05:30',
        reviewer: 'Dean School of Management',
        action: 'Verified Counselling Session',
        note: 'Applications closed; interview & group discussion slots confirmed for registered candidates.',
        sourceUrl: 'https://hindustanuniv.ac.in/school-of-management/'
      }
    ]
  },

  // 4. Expired Application Deadline for MBA without extension (Test Case 3: closed, not shown as active)
  {
    id: 'mba-hitscat-app-closed',
    program: 'MBA / PGDM Programs (School of Management)',
    academicYear: '2026-2027',
    applicantCategory: 'All Management Applicants',
    dateType: 'Application Closing Date',
    deadlineDate: '2026-10-05T23:59:59+05:30',
    displayDate: 'October 05, 2026 at 11:59 PM IST',
    timeZone: 'Asia/Kolkata',
    officialSourceUrl: 'https://apply.hindustanuniv.ac.in/',
    officialSourceTitle: 'HITS Management Admissions Portal',
    lastVerifiedTimestamp: '2026-10-06T00:05:00+05:30',
    isExtensionConfirmed: false,
    status: 'Closed',
    notes: 'Deadline expired on October 05, 2026. No extension announced. Registration closed.',
    auditLog: [
      {
        timestamp: '2026-10-06T00:05:00+05:30',
        reviewer: 'Automated Expiry Monitor',
        action: 'Auto-Expired & Marked Closed',
        note: 'Passed Asia/Kolkata midnight cutoff without official extension circular.',
        sourceUrl: 'https://apply.hindustanuniv.ac.in/'
      }
    ]
  },

  // 5. Expired deadline with an Officially Confirmed Extension (Test Case 4)
  {
    id: 'law-ba-llb-extended',
    program: 'School of Law (B.A. LL.B / B.B.A. LL.B)',
    academicYear: '2026-2027',
    applicantCategory: 'Law Aspirants (12th State Board / CBSE / CLAT / LSAT)',
    dateType: 'Application Closing Date',
    deadlineDate: '2026-10-31T23:59:59+05:30',
    displayDate: 'October 31, 2026 at 11:59 PM IST (Extended from Oct 08)',
    timeZone: 'Asia/Kolkata',
    officialSourceUrl: 'https://hindustanuniv.ac.in/school-of-law/',
    officialSourceTitle: 'School of Law Official Extension Notification HITS/SOL/2026/EXT-02',
    lastVerifiedTimestamp: '2026-10-09T08:30:00+05:30',
    isExtensionConfirmed: true,
    extensionNotificationRef: 'Official Circular HITS/SOL/2026/EXT-02 dated 08 Oct 2026',
    status: 'Open',
    notes: 'Original deadline was Oct 08, 2026. Official HITS notification confirms extension up to Oct 31, 2026.',
    auditLog: [
      {
        timestamp: '2026-10-08T16:00:00+05:30',
        reviewer: 'Dean School of Law',
        action: 'Confirmed Official Extension',
        note: 'Uploaded extension notice HITS/SOL/2026/EXT-02 extending closing date to 31 Oct 2026.',
        sourceUrl: 'https://hindustanuniv.ac.in/school-of-law/'
      }
    ]
  },

  // 6. Application deadline that passed TODAY (Test Case 2)
  {
    id: 'phd-fellowship-winter-today',
    program: 'Ph.D & Doctoral Research Fellowship (Winter Cycle)',
    academicYear: '2026-2027',
    applicantCategory: 'Research Scholars & JRF/NET Qualified Candidates',
    dateType: 'Application Closing Date',
    deadlineDate: '2026-10-09T18:00:00+05:30',
    displayDate: 'October 09, 2026 at 6:00 PM IST',
    timeZone: 'Asia/Kolkata',
    officialSourceUrl: 'https://hindustanuniv.ac.in/research/',
    officialSourceTitle: 'Centre for Research & Development Circular CRD/2026/WINTER',
    lastVerifiedTimestamp: '2026-10-09T18:05:00+05:30',
    isExtensionConfirmed: false,
    status: 'Closed',
    notes: 'Application submission closed today at 6:00 PM IST. Not available for new submissions.',
    auditLog: [
      {
        timestamp: '2026-10-09T18:05:00+05:30',
        reviewer: 'Automated Expiry Monitor',
        action: 'Expired Today (IST)',
        note: 'Passed 6:00 PM IST cutoff today. Automatically transitioned to Closed status.',
        sourceUrl: 'https://hindustanuniv.ac.in/research/'
      }
    ]
  },

  // 7. Outdated brochure date conflicting with newer official notification (Test Case 5: Superseded)
  {
    id: 'hitseee-outdated-brochure-date',
    program: 'B.Tech / B.Arch Programs (HITSEEE)',
    academicYear: '2026-2027',
    applicantCategory: 'General Undergraduate Aspirants',
    dateType: 'Application Closing Date',
    deadlineDate: '2026-09-30T23:59:59+05:30',
    displayDate: 'September 30, 2026 (Outdated Brochure Claim)',
    timeZone: 'Asia/Kolkata',
    officialSourceUrl: 'https://hindustanuniv.ac.in/assets/brochure/hits-prospectus-draft.pdf',
    officialSourceTitle: 'Draft Prospectus PDF (Superseded by Live Admissions Portal)',
    lastVerifiedTimestamp: '2026-10-01T10:00:00+05:30',
    isExtensionConfirmed: false,
    supersededByNotificationId: 'hitseee-2027-phase1-close',
    status: 'Superseded',
    notes: 'Superseded by active official notification on apply.hindustanuniv.ac.in. Do not display as active.',
    auditLog: [
      {
        timestamp: '2026-10-01T10:00:00+05:30',
        reviewer: 'Academic Quality Council',
        action: 'Marked Superseded',
        note: 'Brochure draft dated Sept 30 superseded by live portal schedule published on apply.hindustanuniv.ac.in.',
        sourceUrl: 'https://apply.hindustanuniv.ac.in/'
      }
    ]
  },

  // 8. Deadline from the Previous Academic Year (Test Case 6: Archived 2025-2026)
  {
    id: 'hitseee-2025-previous-year-date',
    program: 'B.Tech / B.Arch Programs (HITSEEE 2025)',
    academicYear: '2025-2026',
    applicantCategory: 'Previous Year 2025 Cohort',
    dateType: 'Application Closing Date',
    deadlineDate: '2025-05-10T23:59:59+05:30',
    displayDate: 'May 10, 2025 at 11:59 PM IST',
    timeZone: 'Asia/Kolkata',
    officialSourceUrl: 'https://hindustanuniv.ac.in/admissions-2025/',
    officialSourceTitle: 'HITS Admissions Archive 2025-2026',
    lastVerifiedTimestamp: '2025-05-11T00:00:00+05:30',
    isExtensionConfirmed: false,
    status: 'Closed',
    notes: 'Previous academic year deadline. Must never be reused for 2026-2027 inquiries.',
    auditLog: [
      {
        timestamp: '2025-05-11T00:00:00+05:30',
        reviewer: 'Admissions Office Archive',
        action: 'Archived for Academic Year 2025-26',
        note: 'Completed admissions cycle for 2025-26 cohort.',
        sourceUrl: 'https://hindustanuniv.ac.in/admissions-2025/'
      }
    ]
  },

  // 9. Unavailable / Unverified Source Record (Test Case 7)
  {
    id: 'sports-scholarship-unverified',
    program: 'Dr. KCG Verghese Sports Excellence Scholarship',
    academicYear: '2026-2027',
    applicantCategory: 'State & National Level Athletes',
    dateType: 'Scholarship Deadline',
    deadlineDate: '2026-11-10T17:00:00+05:30',
    displayDate: 'November 10, 2026 (Unconfirmed / Source Pending)',
    timeZone: 'Asia/Kolkata',
    officialSourceUrl: 'https://hindustanuniv.ac.in/sports-trials-2026/',
    officialSourceTitle: 'Sports Quota Trial Web Bulletin (Unverified Endpoint)',
    lastVerifiedTimestamp: '2026-10-09T08:30:00+05:30',
    isExtensionConfirmed: false,
    status: 'Needs Verification',
    notes: 'Official trials circular could not be reached via university server. Flagged for review.',
    auditLog: [
      {
        timestamp: '2026-10-09T08:30:00+05:30',
        reviewer: 'Automated Crawler Health Check',
        action: 'Flagged Needs Verification',
        note: 'HTTP 404 on sports trials circular endpoint. Date withheld from public active listings until confirmed.',
        sourceUrl: 'https://hindustanuniv.ac.in/sports-trials-2026/'
      }
    ]
  },

  // 10. Future Document Submission Deadline
  {
    id: 'hitseee-doc-submission-phase1',
    program: 'B.Tech / B.Arch Programs (HITSEEE)',
    academicYear: '2026-2027',
    applicantCategory: 'All Applicants with Qualifying Marksheets',
    dateType: 'Document Submission Deadline',
    deadlineDate: '2026-11-25T17:00:00+05:30',
    displayDate: 'November 25, 2026 at 5:00 PM IST',
    timeZone: 'Asia/Kolkata',
    officialSourceUrl: 'https://apply.hindustanuniv.ac.in/',
    officialSourceTitle: 'HITS Document Upload Regulations',
    lastVerifiedTimestamp: '2026-10-09T08:30:00+05:30',
    isExtensionConfirmed: false,
    status: 'Upcoming',
    notes: 'Upload of Class 12 scorecards and transfer certificates in student dashboard.',
    auditLog: [
      {
        timestamp: '2026-10-09T08:30:00+05:30',
        reviewer: 'Admissions Verification Desk',
        action: 'Verified Deadline',
        note: 'Synchronized with online application document portal requirements.',
        sourceUrl: 'https://apply.hindustanuniv.ac.in/'
      }
    ]
  },

  // 11. Future Academic Session Commencement Date
  {
    id: 'session-commencement-2027',
    program: 'All First Year Undergraduate Programs (Batch of 2026)',
    academicYear: '2026-2027',
    applicantCategory: 'Newly Enrolled Students',
    dateType: 'Academic Session Commencement Date',
    deadlineDate: '2026-12-07T09:00:00+05:30',
    displayDate: 'December 07, 2026 at 9:00 AM IST',
    timeZone: 'Asia/Kolkata',
    officialSourceUrl: 'https://hindustanuniv.ac.in/academic-calendar/',
    officialSourceTitle: 'HITS Academic Council Approved Calendar 2026-2027',
    lastVerifiedTimestamp: '2026-10-09T08:30:00+05:30',
    isExtensionConfirmed: false,
    status: 'Upcoming',
    notes: 'Orientation & Induction week at Founder’s Memorial Block.',
    auditLog: [
      {
        timestamp: '2026-10-09T08:30:00+05:30',
        reviewer: 'Office of the Registrar',
        action: 'Calendar Approval Verified',
        note: 'Approved by Vice Chancellor and Academic Council.',
        sourceUrl: 'https://hindustanuniv.ac.in/academic-calendar/'
      }
    ]
  }
];
