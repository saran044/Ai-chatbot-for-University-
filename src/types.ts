export type PageType = 'home' | 'admissions' | 'assistant';

export type ConfidenceLevel = 'Verified' | 'Knowledge Base' | 'Demo';

export interface KnowledgeBaseItem {
  id: string;
  question: string;
  answer: string;
  category: 
    | 'Admissions'
    | 'Courses'
    | 'Eligibility'
    | 'Fees'
    | 'Scholarships'
    | 'Documents'
    | 'Certificates'
    | 'Important Dates'
    | 'Departments'
    | 'Hostel'
    | 'Transportation'
    | 'Library'
    | 'Campus Facilities'
    | 'Placements'
    | 'International Affairs'
    | 'Examinations'
    | 'Student Services'
    | 'FAQs'
    | 'Contact Information'
    | 'University Policies';
  course?: string;
  department?: string;
  academicYear: string;
  source: string;
  lastUpdated: string;
  verified: boolean;
  keywords: string[];
  bullets?: string[];
  relatedQuestions?: string[];
}

export interface Course {
  id: string;
  name: string;
  degree: 'B.Tech' | 'B.Arch' | 'B.Des' | 'BBA' | 'BCA' | 'B.Sc' | 'B.A.' | 'LL.B' | 'M.Tech' | 'MBA' | 'MCA' | 'Ph.D';
  department: string;
  category: 'Engineering' | 'Computing' | 'Management' | 'Science' | 'Architecture' | 'Aviation' | 'Law' | 'Arts';
  duration: string;
  eligibility: string;
  minPercentage: number;
  requiredSubjects: string[];
  keySpecializations: string[];
  demoFeePerYear: string;
  careerProspects: string[];
  description: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  bullets?: string[];
  source?: string;
  citations?: Array<{
    chunkId: string;
    category: string;
    pageTitle: string;
    lastSyncedAt: string;
    sourceUrl: string;
    relevanceScore?: number;
  }>;
  language?: 'en' | 'ta';
  confidence?: ConfidenceLevel;
  category?: string;
  relatedQuestions?: string[];
  timestamp: string;
}

export interface EligibilityResult {
  isEligible: boolean;
  status: 'Eligible' | 'Conditional / Entrance Required' | 'Not Eligible';
  message: string;
  details: string[];
  courseName: string;
  percentage: number;
  recommendations: string[];
}

export interface StudentService {
  id: string;
  title: string;
  icon: string;
  description: string;
  procedure: string[];
  contactEmail: string;
  turnaroundTime: string;
  documentsNeeded: string[];
}

export type ToastType = 'success' | 'critical' | 'warning' | 'info' | 'error';

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastNotification {
  id: string;
  title: string;
  description?: string;
  type: ToastType;
  duration?: number;
  badge?: string;
  action?: ToastAction;
  timestamp?: string;
  source?: string;
}

export type DegreeLevel = 'Undergraduate (UG)' | 'Postgraduate (PG)' | 'Doctoral / Research (Ph.D)' | 'Diploma / Integrated';

export interface DepartmentProgram {
  id: string;
  name: string;
  degreeLevel: DegreeLevel;
  degreeCode: string;
  duration: string;
  specialization: string;
  annualFee: string;
  eligibilitySnippet: string;
  intakeCapacity?: number;
  labsAndFacilities: string[];
  careerRoles: string[];
  accreditation: string;
  admissionMode: string;
}

export interface HodOfficialDetails {
  name: string;
  designation: string;
  qualification: string;
  experienceYears: number;
  specialization: string;
  publicationsCount: number;
  patentsCount: number;
  officeLocation: string;
  officialProfileUrl: string;
  verifiedFromWebsite: boolean;
  lastSyncedAt: string;
  officialSourceUrl: string;
  deanName?: string;
  deanDesignation?: string;
  researchFocus: string[];
}

export interface Department {
  id: string;
  name: string;
  school: string;
  headOfDepartment: string;
  email: string;
  phone: string;
  buildingLocation: string;
  description: string;
  establishedYear: number;
  programsCount: number;
  programs: DepartmentProgram[];
  researchCenters: string[];
  industryPartners: string[];
  hodDetails?: HodOfficialDetails;
  officialWebsiteUrl?: string;
  officialFacultyDirectoryUrl?: string;
}

export type AcademicEventCategory = 
  | 'College Reopening' 
  | 'Internal Assessment (CAT)' 
  | 'End Semester Examination' 
  | 'Lab Practical / Jury Viva' 
  | 'University Holiday' 
  | 'Semester Break / Vacation' 
  | 'Result Publication' 
  | 'Special Academic Event';

export type StudentYearLevel = 'All Years' | '1st Year (Freshers)' | '2nd Year' | '3rd Year' | '4th Year (Final Year)' | 'PG / Masters' | 'Doctoral (Ph.D)';

export interface AcademicCalendarItem {
  id: string;
  departmentId: string;
  title: string;
  category: AcademicEventCategory;
  startDate: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  displayDateRange: string; // e.g. "14 Jul 2025 - 18 Jul 2025"
  applicableYears: StudentYearLevel[];
  semester: 'Odd Semester' | 'Even Semester' | 'Both Semesters' | 'Annual';
  description: string;
  instructionsOrNotes?: string;
  isImportantMilestone?: boolean;
  status: 'Upcoming' | 'Ongoing' | 'Completed';
  venueOrPlatform?: string;
}

export interface DepartmentAcademicCalendarData {
  departmentId: string;
  departmentName: string;
  school: string;
  academicYear: string;
  officialCalendarSourceUrl: string;
  coeNoticeNumber: string;
  lastUpdated: string;
  reopeningDates: {
    yearLevel: StudentYearLevel;
    oddSemesterReopening: string;
    evenSemesterReopening: string;
    reportingTime: string;
    venue: string;
    specialInstructions: string;
  }[];
  calendarItems: AcademicCalendarItem[];
  holidaysList: {
    name: string;
    date: string;
    displayDate: string;
    dayOfWeek: string;
    type: 'National Holiday' | 'State Holiday' | 'Institutional / Festival Holiday' | 'Semester Vacation';
    durationDays: number;
  }[];
  examinationCycles: {
    examName: string;
    semester: 'Odd Semester' | 'Even Semester';
    applicableYears: string;
    commencementDate: string;
    hallTicketReleaseDate: string;
    resultsExpectedDate: string;
    mode: 'Offline Pen & Paper (COE Centralized)' | 'Practical Lab Viva' | 'Design Studio Jury' | 'Digital Proctored';
  }[];
}

export type ApplicationStage = 
  | 'Submitted' 
  | 'Document Verification' 
  | 'HITSEEE / Merit Evaluation' 
  | 'Counseling & Seat Allotment' 
  | 'Provisional Admission Issued' 
  | 'Enrolled & ID Generated';

export interface AdmissionApplicationRecord {
  id: string;
  applicationNumber: string;
  candidateName: string;
  email: string;
  phone: string;
  program: string;
  degreeLevel: string;
  department: string;
  stage: ApplicationStage;
  stageProgress: number; // 0 to 100
  submittedAt: string;
  lastUpdated: string;
  counselingDate?: string;
  verificationStatus: 'Verified' | 'Pending' | 'Action Required';
  remarks: string;
  documentsSubmitted: {
    name: string;
    status: 'Verified' | 'Pending' | 'Uploaded';
  }[];
  timeline: {
    stage: string;
    date: string;
    completed: boolean;
    active: boolean;
    note: string;
  }[];
}

export type EventCategory = 'Admission Key Date' | 'Orientation Schedule' | 'Webinar / Info Session' | 'Scholarship & Exam' | 'Campus Event';

export interface UniversityEvent {
  id: string;
  title: string;
  category: EventCategory;
  date: string; // YYYY-MM-DD
  durationDays?: number;
  displayDate: string; // e.g., "24 May 2025"
  time: string; // e.g., "10:00 AM - 1:00 PM IST"
  location: string; // e.g., "Online (Zoom) & Main Auditorium"
  speakerOrHost?: string;
  targetAudience: string; // e.g., "B.Tech & B.Arch Applicants"
  description: string;
  agendaItems?: string[];
  registrationUrl?: string;
  meetingLink?: string;
  isFeatured?: boolean;
  status: 'Upcoming' | 'Live Now' | 'Completed' | 'Registration Open';
}

export interface FinalYearRecruiterDrive {
  id: string;
  companyName: string;
  companyCategory: 'Super Dream' | 'Dream' | 'Core Marquee' | 'Global IT';
  packageRange: string;
  packageMaxLPA: number;
  rolesOffered: string[];
  eligibleBranches: string[];
  driveStatus: 'Ongoing Registration' | 'Online Assessment Active' | 'Technical Interviews This Week' | 'Upcoming Campus Visit' | 'Results Announced';
  driveDate: string;
  venueOrMode: string;
  hiringRounds: string[];
  eligibilityCriteria: string;
  placementOfficeContact: string;
  portalNotificationNo: string;
  tierBadge: string;
  isHot?: boolean;
}

export interface PlacedStudent {
  id: string;
  studentName: string;
  department: string;
  departmentCategory: 'Computing' | 'Aeronautical & Aerospace' | 'Mechanical & Auto' | 'ECE & EEE' | 'Architecture & Design' | 'Management' | 'Law & Applied Sciences';
  company: string;
  companyLogo?: string;
  packageCTC: string; // e.g., "₹42.50 LPA"
  packageNumberLPA: number; // e.g., 42.5
  role: string;
  batchYear: string; // e.g., "2024-25"
  offerType: 'Super Dream (>10 LPA)' | 'Dream Offer (6-10 LPA)' | 'Core Marquee';
  badge?: string; // e.g., "Department Highest", "All-University Record", "International Offer"
  location?: string;
  keySkills?: string[];
}

export interface DepartmentPlacementSummary {
  department: string;
  departmentCategory: string;
  highestPackage: string;
  highestPackageLPA: number;
  averagePackage: string;
  topStudent: PlacedStudent;
  totalPlaced: number;
  placementRate: string;
  topRecruiters: string[];
}

export interface YearlyPlacementRecord {
  year: string; // e.g., "2024-25"
  academicYearLabel: string; // e.g., "Batch 2024 - 2025"
  highestPackageLPA: number;
  highestPackageDisplay: string; // e.g., "₹42.50 LPA"
  averagePackageLPA: number;
  averagePackageDisplay: string; // e.g., "₹8.65 LPA"
  totalOffers: number; // e.g., 2210
  placementPercentage: number; // e.g., 96.8 (Strictly increasing!)
  superDreamOffers: number; // e.g., 435
  participatingRecruiters: number; // e.g., 365
  allUniversityTopStudent: PlacedStudent;
  departmentHighlights: DepartmentPlacementSummary[];
  placedStudents: PlacedStudent[];
  keyHighlights: string[];
}

export interface MarqueeRecruiter {
  name: string;
  category: 'Super Dream (>10 LPA)' | 'Core Engineering & Aero' | 'Global IT & Cloud' | 'Consulting & BFSI';
  topPackage: string;
  rolesHired: string;
  avgIntakePerBatch: number;
  tier: 'Tier 1 Global' | 'Fortune 500' | 'Core Industry Leader';
}


