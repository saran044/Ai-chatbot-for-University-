export type ContradictionSeverity = 'Critical' | 'High' | 'Medium' | 'Low';
export type ContradictionCategory = 
  | 'Fee Structure' 
  | 'Eligibility Criteria' 
  | 'Admission Deadlines' 
  | 'Outdated Brochure / Regulations' 
  | 'Duplicate / Superseded Document' 
  | 'Broken Official Source Link' 
  | 'Missing Academic Year' 
  | 'Unverified Source Claim';

export type ReviewStatus = 'Pending Review' | 'In Review' | 'Approved Corrected' | 'Excluded Outdated' | 'Resolved';

export interface SourceDocument {
  title: string;
  url: string;
  retrievalDate: string;
  publicationDate?: string;
  sourceType: 'Official Website' | 'Admission Portal' | 'Prospectus PDF' | 'COE Notification' | 'Statutory Regulation';
  version?: string;
  status: 'Active' | 'Superseded' | 'Broken / 404' | 'Under Review';
}

export interface ContradictionIssue {
  id: string;
  title: string;
  category: ContradictionCategory;
  severity: ContradictionSeverity;
  affectedCourseOrEntity: string;
  statementA: {
    claim: string;
    source: SourceDocument;
    academicYear: string;
  };
  statementB: {
    claim: string;
    source: SourceDocument;
    academicYear: string;
  };
  discrepancyDescription: string;
  suggestedResolution: string;
  reviewStatus: ReviewStatus;
  reviewedBy?: string;
  reviewedAt?: string;
  resolutionNote?: string;
  approvedSource?: 'statementA' | 'statementB' | 'custom';
  lastScannedAt: string;
}

export const INITIAL_CONTRADICTION_ISSUES: ContradictionIssue[] = [
  {
    id: 'issue-hits-001',
    title: 'B.Tech CSE Annual Tuition Fee Mismatch Between Brochure & Online Portal',
    category: 'Fee Structure',
    severity: 'Critical',
    affectedCourseOrEntity: 'B.Tech Computer Science and Engineering (AI & DS / Cyber Security)',
    statementA: {
      claim: 'Annual Tuition Fee is ₹2,30,000 per year (Exclusive of Examination & Caution Deposit fees).',
      source: {
        title: 'HITS Admissions Prospectus & Fee Brochure (Archived PDF)',
        url: 'https://hindustanuniv.ac.in/assets/pdf/prospectus-2024-25.pdf',
        retrievalDate: '2026-08-15',
        publicationDate: '2024-04-10',
        sourceType: 'Prospectus PDF',
        version: 'v2024.1',
        status: 'Superseded'
      },
      academicYear: '2024-2025'
    },
    statementB: {
      claim: 'Annual Tuition Fee is ₹2,50,000 per year (Updated under Board of Management Resolution for 2025-26).',
      source: {
        title: 'HITS Central Online Admission & Fee Portal',
        url: 'https://apply.hindustanuniv.ac.in/',
        retrievalDate: '2026-10-08',
        publicationDate: '2025-01-20',
        sourceType: 'Admission Portal',
        version: 'v2025-26.Live',
        status: 'Active'
      },
      academicYear: '2025-2026'
    },
    discrepancyDescription: 'A ₹20,000 difference exists between the downloadable prospectus PDF and the live online application portal. Older promotional materials reference ₹2.30 LPA, whereas the active fee collection system reflects ₹2.50 LPA for fresh admissions.',
    suggestedResolution: 'Approve Statement B (₹2,50,000 for 2025-26 batch) as the official active figure. Exclude the legacy 2024-25 PDF brochure from public search indexes to prevent prospective candidate confusion.',
    reviewStatus: 'Pending Review',
    lastScannedAt: '2026-10-09T08:00:00Z'
  },
  {
    id: 'issue-hits-002',
    title: 'Conflicting Minimum Percentage for B.Tech Aeronautical & Aerospace Engineering',
    category: 'Eligibility Criteria',
    severity: 'Critical',
    affectedCourseOrEntity: 'B.Tech Aeronautical Engineering & B.Tech Aerospace Engineering',
    statementA: {
      claim: 'Minimum 50% aggregate in Physics, Chemistry, and Mathematics (PCM) in 10+2 / HSC qualifying examination.',
      source: {
        title: 'HITS Statutory Eligibility Page',
        url: 'https://hindustanuniv.ac.in/admissions-eligibility/',
        retrievalDate: '2026-10-07',
        publicationDate: '2025-02-01',
        sourceType: 'Official Website',
        version: 'R2023-AICTE',
        status: 'Active'
      },
      academicYear: '2025-2026'
    },
    statementB: {
      claim: 'Minimum 60% in Mathematics and 55% in Physics and Chemistry separately for Aeronautical Sciences.',
      source: {
        title: 'Department of Aeronautical Engineering Old Admission Guidelines PDF',
        url: 'https://hindustanuniv.ac.in/departments/aero/admission-criteria-legacy.pdf',
        retrievalDate: '2026-09-20',
        publicationDate: '2021-06-15',
        sourceType: 'Prospectus PDF',
        version: 'R2018-Legacy',
        status: 'Superseded'
      },
      academicYear: '2021-2022'
    },
    discrepancyDescription: 'The departmental legacy guide states a stricter subject-wise cutoff (60% Math / 55% Physics & Chemistry), whereas university statutory regulations aligned with AICTE 2024 norms mandate 50% aggregate in PCM.',
    suggestedResolution: 'Approve Statement A as authoritative. Remove the legacy 2021 Departmental PDF and configure an HTTP 301 redirect to https://hindustanuniv.ac.in/admissions-eligibility/.',
    reviewStatus: 'Pending Review',
    lastScannedAt: '2026-10-09T08:00:00Z'
  },
  {
    id: 'issue-hits-003',
    title: 'HITSEEE 2025 Entrance Exam Phase-1 Application Deadline Variance',
    category: 'Admission Deadlines',
    severity: 'High',
    affectedCourseOrEntity: 'All B.Tech & B.Arch Programs (HITSEEE 2025)',
    statementA: {
      claim: 'HITSEEE Phase-1 online application closes on May 10, 2025; Entrance slot booking commences May 12, 2025.',
      source: {
        title: 'HITS Online Application Portal Homepage',
        url: 'https://apply.hindustanuniv.ac.in/',
        retrievalDate: '2026-10-08',
        publicationDate: '2025-03-01',
        sourceType: 'Admission Portal',
        version: 'v2025-Phase1',
        status: 'Active'
      },
      academicYear: '2025-2026'
    },
    statementB: {
      claim: 'HITSEEE 2025 Last Date to Apply: April 30, 2025; Exam dates: May 03 to May 10, 2025.',
      source: {
        title: 'HITS Admissions News Bulletin / Press Release Banner',
        url: 'https://hindustanuniv.ac.in/news/hitseee-dates-announcement',
        retrievalDate: '2026-09-28',
        publicationDate: '2025-01-15',
        sourceType: 'Official Website',
        version: 'PR-2025-01',
        status: 'Under Review'
      },
      academicYear: '2025-2026'
    },
    discrepancyDescription: 'Initial press release published in January advertised an April 30 cutoff. The admissions committee subsequently extended Phase 1 through May 10 on the live portal, but the older news announcement was not refreshed.',
    suggestedResolution: 'Synchronize news release banner to display the extended May 10, 2025 deadline. Re-index portal announcements.',
    reviewStatus: 'In Review',
    lastScannedAt: '2026-10-09T08:00:00Z'
  },
  {
    id: 'issue-hits-004',
    title: 'Academic Regulations Document Cites Outdated R2020 Grading Scale',
    category: 'Outdated Brochure / Regulations',
    severity: 'Medium',
    affectedCourseOrEntity: 'Academic Regulations & Choice Based Credit System (CBCS)',
    statementA: {
      claim: '10-Point Letter Grading Scale with Continuous Assessment weightage 50:50 (Continuous Internal Assessment : End Semester).',
      source: {
        title: 'HITS Academic Regulations R2023 (Approved by 38th Academic Council)',
        url: 'https://hindustanuniv.ac.in/academic-regulations-2023/',
        retrievalDate: '2026-10-01',
        publicationDate: '2023-08-25',
        sourceType: 'Statutory Regulation',
        version: 'R2023',
        status: 'Active'
      },
      academicYear: '2023-2027'
    },
    statementB: {
      claim: 'Grading scale utilizes 60:40 external-to-internal evaluation ratio for B.Tech theoretical courses.',
      source: {
        title: 'Archived B.Tech Student Handbook R2018/R2020',
        url: 'https://hindustanuniv.ac.in/downloads/student-handbook-r2020.pdf',
        retrievalDate: '2026-09-15',
        publicationDate: '2020-07-10',
        sourceType: 'Prospectus PDF',
        version: 'R2020',
        status: 'Superseded'
      },
      academicYear: '2020-2024'
    },
    discrepancyDescription: 'The archived handbook still circulating on third-party student forums mentions the old 60:40 ratio, whereas current R2023 regulations enforce 50:50 continuous internal assessment.',
    suggestedResolution: 'Deprecate and archive R2020 handbook document. Embed an explicit watermark: "SUPERSEDED BY R2023 REGULATIONS FOR 2023+ BATCHES".',
    reviewStatus: 'Pending Review',
    lastScannedAt: '2026-10-09T08:00:00Z'
  },
  {
    id: 'issue-hits-005',
    title: 'Broken Official Source URL for Sports Quota Trial Schedule',
    category: 'Broken Official Source Link',
    severity: 'High',
    affectedCourseOrEntity: 'Dr. K.C.G. Verghese Sports Excellence Scholarship & Sports Trials',
    statementA: {
      claim: 'Full details and registration for university sports quota trials available on dedicated athletics admissions page.',
      source: {
        title: 'HITS Central Scholarships & Sports Waiver Guide',
        url: 'https://hindustanuniv.ac.in/scholarships/',
        retrievalDate: '2026-10-05',
        publicationDate: '2025-02-10',
        sourceType: 'Official Website',
        version: 'v2025',
        status: 'Active'
      },
      academicYear: '2025-2026'
    },
    statementB: {
      claim: 'Destination URL returns HTTP 404 Not Found on legacy endpoint: https://hindustanuniv.ac.in/sports-admissions-2024',
      source: {
        title: 'Broken Target Sub-link in Main Scholarships Directory',
        url: 'https://hindustanuniv.ac.in/sports-admissions-2024',
        retrievalDate: '2026-10-08',
        publicationDate: '2024-03-01',
        sourceType: 'Official Website',
        version: 'Broken',
        status: 'Broken / 404'
      },
      academicYear: '2024-2025'
    },
    discrepancyDescription: 'The hyperlink from the central scholarship page points to an expired 2024 subfolder which results in a 404 error when applicants click to register for sports quota trials.',
    suggestedResolution: 'Update the link target to the active Sports Office trials portal: https://hindustanuniv.ac.in/sports/ or direct to Department of Physical Education.',
    reviewStatus: 'Pending Review',
    lastScannedAt: '2026-10-09T08:00:00Z'
  },
  {
    id: 'issue-hits-006',
    title: 'Duplicate Hostel Fee Schedules With Discrepant Laundry & Security Charges',
    category: 'Duplicate / Superseded Document',
    severity: 'Medium',
    affectedCourseOrEntity: 'Jupiter & Venus Hostel Admissions (AC vs Non-AC Deluxe)',
    statementA: {
      claim: 'Jupiter Deluxe 2-Sharing AC: ₹1,80,000 per year (Includes Mess, Laundry & ₹10,000 Refundable Caution Deposit).',
      source: {
        title: 'HITS Residential Facilities & Hostel Fee Circular 2025-26',
        url: 'https://hindustanuniv.ac.in/hostels/fee-structure-2025-26.pdf',
        retrievalDate: '2026-10-02',
        publicationDate: '2025-01-18',
        sourceType: 'Official Website',
        version: 'Circular-2025-03',
        status: 'Active'
      },
      academicYear: '2025-2026'
    },
    statementB: {
      claim: 'Jupiter Deluxe 2-Sharing AC: ₹1,65,000 per year (Laundry charges billed separately at ₹8,000/sem).',
      source: {
        title: 'HITS Hostel Regulations v2.4 (Unarchived on server downloads directory)',
        url: 'https://hindustanuniv.ac.in/downloads/hostel-brochure-v2.pdf',
        retrievalDate: '2026-09-12',
        publicationDate: '2023-11-05',
        sourceType: 'Prospectus PDF',
        version: 'v2.4',
        status: 'Superseded'
      },
      academicYear: '2023-2024'
    },
    discrepancyDescription: 'Two conflicting hostel documents exist on the university server. The older brochure lists ₹1.65 LPA without laundry, whereas the approved 2025-26 circular lists ₹1.80 LPA all-inclusive.',
    suggestedResolution: 'Approve Statement A. Delete or quarantine the outdated hostel-brochure-v2.pdf from public web root and verify hostel office fee receipt desk alignment.',
    reviewStatus: 'Pending Review',
    lastScannedAt: '2026-10-09T08:00:00Z'
  },
  {
    id: 'issue-hits-007',
    title: 'Missing Academic Year Label on Third-Party Recruiter Salary Highlights',
    category: 'Missing Academic Year',
    severity: 'Low',
    affectedCourseOrEntity: 'Placement Records & Marquee Packages (Google Cloud / Boeing)',
    statementA: {
      claim: 'Highest Salary Package: ₹46.50 LPA (Google Cloud AI) & ₹42.50 LPA (Boeing R&D). Clearly specified as 2024-25 and 2025-26 batches.',
      source: {
        title: 'HITS Placement Record Directory & Official NIRF Submission',
        url: 'https://hindustanuniv.ac.in/placement/',
        retrievalDate: '2026-10-08',
        publicationDate: '2025-02-28',
        sourceType: 'Official Website',
        version: 'NIRF-2025',
        status: 'Active'
      },
      academicYear: '2024-2026'
    },
    statementB: {
      claim: 'Top Package quoted as "₹40.0 LPA" without batch year distinction in promotional slider.',
      source: {
        title: 'Main Homepage Legacy Hero Banner Widget',
        url: 'https://hindustanuniv.ac.in/',
        retrievalDate: '2026-09-10',
        publicationDate: '2023-08-01',
        sourceType: 'Official Website',
        version: 'Legacy Widget',
        status: 'Under Review'
      },
      academicYear: 'Unspecified'
    },
    discrepancyDescription: 'A homepage slider widget displayed a static ₹40.0 LPA figure without citing the batch year, which understates the recent verified ₹46.50 LPA record.',
    suggestedResolution: 'Update homepage widget to explicitly state: "Highest Package: ₹46.50 LPA (Batch 2024-25 / 2025-26 Ongoing)".',
    reviewStatus: 'Resolved',
    reviewedBy: 'Dr. K. S. Shaji (Admissions Officer)',
    reviewedAt: '2026-10-05T11:30:00Z',
    resolutionNote: 'Homepage slider updated to sync dynamically with live placement API endpoint /api/placements/live-sync.',
    approvedSource: 'statementA',
    lastScannedAt: '2026-10-09T08:00:00Z'
  }
];

const LOCAL_STORAGE_KEY = 'hits_contradiction_issues_v1';

export function getContradictionIssues(): ContradictionIssue[] {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Failed to load contradiction issues from localStorage', e);
  }
  return INITIAL_CONTRADICTION_ISSUES;
}

export function saveContradictionIssues(issues: ContradictionIssue[]): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(issues));
  } catch (e) {
    console.warn('Failed to save contradiction issues to localStorage', e);
  }
}

export function updateContradictionIssue(
  id: string,
  updates: Partial<ContradictionIssue>
): ContradictionIssue[] {
  const current = getContradictionIssues();
  const next = current.map(item => {
    if (item.id === id) {
      return {
        ...item,
        ...updates,
        lastScannedAt: new Date().toISOString()
      };
    }
    return item;
  });
  saveContradictionIssues(next);
  return next;
}
