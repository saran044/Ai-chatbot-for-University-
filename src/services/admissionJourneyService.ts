import { HITS_COURSES } from '../data/coursesData';
import { Course } from '../types';
import { 
  getActiveVerifiedAdmissionDates, 
  loadAdmissionDateRecords, 
  isDeadlineExpiredInIST, 
  formatISTDateTime 
} from './admissionDatesService';

export interface StudentAdmissionProfile {
  desiredCourseId: string;
  specialization?: string;
  admissionYear: string;
  qualifyingExam: '12th State Board' | 'CBSE (10+2)' | 'ICSE / ISC' | 'Polytechnic Diploma (Lateral Entry)' | 'Undergraduate Degree (for PG)' | 'Other Recognized Board';
  overallPercentage: number;
  subjectMarks: {
    maths?: number;
    physics?: number;
    chemistry?: number;
    computerScience?: number;
    english?: number;
    otherSubjectName?: string;
    otherSubjectMarks?: number;
  };
  applicantCategory: 
    | 'General / Open Merit' 
    | 'Dr. K.C.G. Verghese Merit Scholar' 
    | 'Sports Quota (National / State Athlete)' 
    | 'First Graduate in Family (TN Scheme)' 
    | 'Ward of Defence / Ex-Servicemen' 
    | 'NRI / International Applicant' 
    | 'Lateral Entry (Diploma Holder)';
  approximateAnnualBudget: number; // B = Available budget
  customTuitionFee?: number; // T = Editable Tuition fee override
  customHostelFee?: number; // H = Editable Hostel fee override
  needsHostel: boolean;
  preferredHostelType?: 'Jupiter Men AC' | 'Jupiter Men Non-AC' | 'Venus / Susan Women AC' | 'Venus / Susan Women Non-AC' | 'Day Scholar (University Bus)';
}

export interface RoadmapStep {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  deadlineLabel: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  requiredDocuments: string[];
  actionLabel: string;
  actionUrl: string;
  verificationBadge: string;
  notes: string;
}

export interface ScholarshipAssessment {
  name: string;
  eligible: boolean;
  waiverPercentage: number;
  estimatedSaving: string;
  criteriaExplanation: string;
  officialSourceUrl: string;
}

export interface AdmissionJourneyPlan {
  id: string;
  createdAt: string;
  studentProfile: StudentAdmissionProfile;
  course: Course;
  isEligiblePreliminary: boolean;
  eligibilityStatusLabel: 'Eligible (Direct / HITSEEE)' | 'Conditional (Entrance / Minimum Cutoff Required)' | 'Not Eligible / Subject Deficit';
  eligibilityExplanation: string;
  missingInformation: string[];
  pcmAggregate?: number;
  calculatedAnnualTuition: string;
  estimatedHostelFee: string;
  totalAnnualEstimatedCost: string;
  budgetComparison: {
    withinBudget: boolean;
    differenceAmount: number;
    comment: string;
  };
  formulaBreakdown: {
    tuitionT: number;
    hostelH: number;
    budgetB: number;
    totalCost: number; // Cost = T + H
    budgetGap: number; // Gap = T + H - B
  };
  applicableScholarships: ScholarshipAssessment[];
  roadmapSteps: RoadmapStep[];
  officialPortalUrl: string;
  disclaimer: string;
}

export function evaluateStudentJourney(profile: StudentAdmissionProfile): AdmissionJourneyPlan {
  const course = HITS_COURSES.find(c => c.id === profile.desiredCourseId) || HITS_COURSES[0];
  
  // Calculate PCM aggregate if marks provided
  const maths = profile.subjectMarks.maths || 0;
  const physics = profile.subjectMarks.physics || 0;
  const chemistry = profile.subjectMarks.chemistry || 0;
  
  let pcmAggregate: number | undefined;
  if (maths > 0 && physics > 0 && chemistry > 0) {
    pcmAggregate = Math.round(((maths + physics + chemistry) / 3) * 10) / 10;
  }

  const missingInfo: string[] = [];
  if (profile.overallPercentage <= 0) missingInfo.push('Overall 10+2 / Qualifying Exam aggregate percentage');
  if (course.category === 'Engineering' || course.category === 'Computing' || course.category === 'Aviation') {
    if (!profile.subjectMarks.maths) missingInfo.push('Mathematics individual subject score');
    if (!profile.subjectMarks.physics) missingInfo.push('Physics individual subject score');
    if (!profile.subjectMarks.chemistry) missingInfo.push('Chemistry / Computer Science individual subject score');
  }

  // Determine preliminary eligibility
  let isEligible = true;
  let statusLabel: AdmissionJourneyPlan['eligibilityStatusLabel'] = 'Eligible (Direct / HITSEEE)';
  let explanation = '';

  const effectiveMinPercentage = profile.applicantCategory === 'Sports Quota (National / State Athlete)' 
    ? Math.max(45, course.minPercentage - 5) 
    : course.minPercentage;

  if (profile.overallPercentage < effectiveMinPercentage) {
    isEligible = false;
    statusLabel = 'Not Eligible / Subject Deficit';
    explanation = `Your current declared aggregate of ${profile.overallPercentage}% is below the university statutory minimum of ${effectiveMinPercentage}% required for ${course.name}.`;
  } else if (pcmAggregate !== undefined && (course.category === 'Engineering' || course.category === 'Computing' || course.category === 'Aviation')) {
    const requiredPCM = profile.applicantCategory === 'Sports Quota (National / State Athlete)' ? 45 : 50;
    if (pcmAggregate < requiredPCM) {
      isEligible = false;
      statusLabel = 'Not Eligible / Subject Deficit';
      explanation = `Your PCM (Physics, Chemistry, Maths) average is ${pcmAggregate}%, which is below the mandatory ${requiredPCM}% cutoff prescribed by statutory AICTE guidelines for ${course.name}.`;
    } else {
      statusLabel = 'Eligible (Direct / HITSEEE)';
      explanation = `Congratulations! With an aggregate of ${profile.overallPercentage}% and PCM average of ${pcmAggregate}%, you satisfy the academic prerequisites for ${course.name}. Admission is subject to your HITSEEE entrance ranking.`;
    }
  } else {
    statusLabel = 'Eligible (Direct / HITSEEE)';
    explanation = `Your qualifying academic aggregate of ${profile.overallPercentage}% meets the eligibility criterion (${effectiveMinPercentage}%) for ${course.name}.`;
  }

  // Scholarships Calculation
  const scholarships: ScholarshipAssessment[] = [];

  // 1. Dr. K.C.G. Verghese Merit Scholarship
  if (profile.overallPercentage >= 95 || profile.applicantCategory === 'Dr. K.C.G. Verghese Merit Scholar') {
    scholarships.push({
      name: 'Dr. K.C.G. Verghese 100% Merit Waiver',
      eligible: true,
      waiverPercentage: 100,
      estimatedSaving: '100% Tuition Fee Waiver (~₹2,50,000/yr)',
      criteriaExplanation: 'Awarded to candidates scoring 95%+ in qualifying examination or securing Top 100 rank in HITSEEE 2025.',
      officialSourceUrl: 'https://hindustanuniv.ac.in/scholarships/'
    });
  } else if (profile.overallPercentage >= 90) {
    scholarships.push({
      name: 'Dr. K.C.G. Verghese 50% Merit Waiver',
      eligible: true,
      waiverPercentage: 50,
      estimatedSaving: '50% Tuition Fee Waiver (~₹1,25,000/yr)',
      criteriaExplanation: 'Awarded to candidates scoring between 90% and 94.9% aggregate in recognized 10+2 examinations.',
      officialSourceUrl: 'https://hindustanuniv.ac.in/scholarships/'
    });
  } else {
    scholarships.push({
      name: 'Dr. K.C.G. Verghese Merit Award',
      eligible: false,
      waiverPercentage: 0,
      estimatedSaving: '₹0',
      criteriaExplanation: 'Requires minimum 90.0% aggregate in 10+2 examinations or Top 100 rank in HITSEEE.',
      officialSourceUrl: 'https://hindustanuniv.ac.in/scholarships/'
    });
  }

  // 2. Sports Excellence Scholarship
  if (profile.applicantCategory === 'Sports Quota (National / State Athlete)') {
    scholarships.push({
      name: 'Chancellor Sports Excellence Scholarship',
      eligible: true,
      waiverPercentage: 100,
      estimatedSaving: '100% Tuition + Free Hostel & Boarding',
      criteriaExplanation: 'For National/State champions in Basketball, Football, Cricket, Badminton, Athletics, Horse Riding following trials.',
      officialSourceUrl: 'https://hindustanuniv.ac.in/scholarships/'
    });
  }

  // 3. First Graduate in Family Concession
  if (profile.applicantCategory === 'First Graduate in Family (TN Scheme)') {
    scholarships.push({
      name: 'Tamil Nadu First Graduate Tuition Concession',
      eligible: true,
      waiverPercentage: 20,
      estimatedSaving: 'Government Tuition Subsidy (~₹25,000/yr)',
      criteriaExplanation: 'Applicable for eligible Tamil Nadu domicile first-generation graduate scholars with verified Tahsildar certificate.',
      officialSourceUrl: 'https://hindustanuniv.ac.in/scholarships/'
    });
  }

  // 4. Ward of Defence / Ex-Servicemen
  if (profile.applicantCategory === 'Ward of Defence / Ex-Servicemen') {
    scholarships.push({
      name: 'Defence Services & Martyr Personnel Award',
      eligible: true,
      waiverPercentage: 25,
      estimatedSaving: '25% Tuition Fee Waiver (~₹62,500/yr)',
      criteriaExplanation: 'Awarded to children of serving and retired Indian Armed Forces and Paramilitary personnel.',
      officialSourceUrl: 'https://hindustanuniv.ac.in/scholarships/'
    });
  }

  // Budget & Cost Formula Calculations: Cost = T + H, Gap = T + H - B
  const defaultTuitionNumeric = parseInt(course.demoFeePerYear.replace(/[^0-9]/g, '')) || 250000;
  const tuitionNumeric =
    typeof profile.customTuitionFee === 'number' && profile.customTuitionFee >= 0
      ? profile.customTuitionFee
      : defaultTuitionNumeric;

  const defaultHostelNumeric = profile.needsHostel
    ? profile.preferredHostelType?.includes('AC')
      ? 180000
      : 125000
    : 0;
  const hostelNumeric =
    typeof profile.customHostelFee === 'number' && profile.customHostelFee >= 0
      ? profile.customHostelFee
      : defaultHostelNumeric;

  const budgetB = Math.max(0, profile.approximateAnnualBudget || 0);
  const totalCost = tuitionNumeric + hostelNumeric; // Cost = T + H
  const budgetGap = totalCost - budgetB; // Gap = T + H - B (positive = shortfall, <= 0 = within budget)
  const budgetDiff = budgetB - totalCost;
  const withinBudget = budgetB <= 0 || budgetGap <= 0;

  let budgetComment = '';
  if (budgetB <= 0) {
    budgetComment = 'Budget (B) not specified. Cost = T + H shown using editable T and H.';
  } else if (withinBudget) {
    budgetComment = `Gap (T + H - B) = -₹${Math.abs(budgetGap).toLocaleString()} (Within budget by ₹${Math.abs(budgetGap).toLocaleString()}).`;
  } else {
    budgetComment = `Gap (T + H - B) = +₹${budgetGap.toLocaleString()} (Shortfall above budget B). Review applicable scholarships to offset tuition!`;
  }

  // Dynamically look up authoritative verified dates from Admission Dates Registry
  const allDates = loadAdmissionDateRecords();
  const targetYear = profile.admissionYear || '2026-2027';

  const appClosing = allDates.find(r => 
    r.academicYear === targetYear && 
    r.dateType === 'Application Closing Date' &&
    (course.degree.includes('B.Tech') ? r.id.includes('hitseee') : true)
  );

  const examDate = allDates.find(r => 
    r.academicYear === targetYear && 
    r.dateType === 'Entrance Examination Date'
  );

  const counsellingDate = allDates.find(r => 
    r.academicYear === targetYear && 
    r.dateType === 'Counselling Date'
  );

  const docDeadline = allDates.find(r => 
    r.academicYear === targetYear && 
    r.dateType === 'Document Submission Deadline'
  );

  const sessionCommence = allDates.find(r => 
    r.academicYear === targetYear && 
    r.dateType === 'Academic Session Commencement Date'
  );

  const appClosingLabel = appClosing 
    ? (isDeadlineExpiredInIST(appClosing.deadlineDate) 
        ? `Application Window Closed (${appClosing.displayDate})`
        : `Verified Deadline: ${appClosing.displayDate}`)
    : 'Check Official Portal for Schedule';

  const examLabel = examDate 
    ? (isDeadlineExpiredInIST(examDate.deadlineDate) ? `Exam Concluded (${examDate.displayDate})` : `Exam Window: ${examDate.displayDate}`)
    : 'Slot Booking in Candidate Login';

  const counsellingLabel = counsellingDate
    ? (isDeadlineExpiredInIST(counsellingDate.deadlineDate) ? `Counseling Concluded` : `Counseling Window: ${counsellingDate.displayDate}`)
    : 'Within 7 Working Days of Rank Announcement';

  // Step-by-Step Roadmap
  const steps: RoadmapStep[] = [
    {
      id: 'step-1',
      stepNumber: 1,
      title: 'Preliminary Academic Eligibility Verification',
      description: `Verify qualifying examination certificate (${profile.qualifyingExam}) and ensure score meets minimum ${course.minPercentage}% benchmark.`,
      deadlineLabel: 'Completed Before Application',
      status: isEligible ? 'Completed' : 'In Progress',
      requiredDocuments: ['Class 10 Marksheet / Passing Certificate', 'Class 12 / Qualifying Exam Marksheet'],
      actionLabel: 'Check Detailed Eligibility Criteria',
      actionUrl: 'https://hindustanuniv.ac.in/admissions-eligibility/',
      verificationBadge: 'Statutory AICTE / UGC Rule',
      notes: 'Physical certificate verification is carried out at the Admissions Office, Padur, Kelambakkam, Chennai.'
    },
    {
      id: 'step-2',
      stepNumber: 2,
      title: `HITS Entrance & Application Registration (${targetYear})`,
      description: 'Register for entrance examination / merit admission online. Select your preferred date and slot on the official portal.',
      deadlineLabel: appClosingLabel,
      status: appClosing && isDeadlineExpiredInIST(appClosing.deadlineDate) ? 'Pending' : 'In Progress',
      requiredDocuments: ['Recent Passport Photograph', 'Aadhaar / Photo ID Proof', 'Candidate Signature Scan'],
      actionLabel: 'Register on Official Entrance Portal',
      actionUrl: 'https://apply.hindustanuniv.ac.in/',
      verificationBadge: appClosing?.officialSourceTitle || 'Official HITS Admissions Portal',
      notes: 'B.Arch candidates must present a valid NATA score in lieu of HITSEEE. Law candidates must present CLAT/HITS-LET.'
    },
    {
      id: 'step-3',
      stepNumber: 3,
      title: 'Submit Central Admission Application on apply.hindustanuniv.ac.in',
      description: `Fill out student bio-data, academic qualifications, select ${course.name} as Choice #1, and pay the mandatory application registration fee online.`,
      deadlineLabel: docDeadline ? `Documents by: ${docDeadline.displayDate}` : 'Active Ongoing Window',
      status: 'Pending',
      requiredDocuments: ['Candidate Photo', 'Signature', 'Transfer Certificate (TC)', 'Community Certificate (if applicable)'],
      actionLabel: 'Open Central Admission Portal',
      actionUrl: 'https://apply.hindustanuniv.ac.in/',
      verificationBadge: 'Verified Portal: apply.hindustanuniv.ac.in',
      notes: 'Preserve your Application Reference Number (e.g. HITS2026XXXX) for counseling call letters.'
    },
    {
      id: 'step-4',
      stepNumber: 4,
      title: 'Entrance Examination / Merit Ranking & Counseling Call',
      description: 'Check your all-India merit rank on the HITS portal. Shortlisted candidates receive counseling call letters with time-slot allocations.',
      deadlineLabel: examLabel,
      status: 'Pending',
      requiredDocuments: ['Admit Card & Rank Card', 'Class 10 & 12 Original Marksheets'],
      actionLabel: 'View Results & Rank Circulars',
      actionUrl: 'https://hindustanuniv.ac.in/',
      verificationBadge: 'Office of the Controller of Entrance Exams',
      notes: 'Top rankers automatically qualify for Dr. K.C.G. Verghese Merit Tuition Fee Waiver verification.'
    },
    {
      id: 'step-5',
      stepNumber: 5,
      title: 'Seat Allotment & Provisional Admission Order',
      description: `Select branch and specialization (${profile.specialization || course.keySpecializations[0] || 'Core Specialization'}). Download your official Provisional Admission Order letter.`,
      deadlineLabel: counsellingLabel,
      status: 'Pending',
      requiredDocuments: ['Provisional Allotment Letter', 'Conduct Certificate', 'Migration Certificate (CBSE / Other States)'],
      actionLabel: 'Download Counseling Guidelines',
      actionUrl: 'https://apply.hindustanuniv.ac.in/',
      verificationBadge: 'Registrar Office Seal',
      notes: 'A nominal seat confirmation advance fee must be remitted through Net Banking / Demand Draft.'
    },
    {
      id: 'step-6',
      stepNumber: 6,
      title: 'Fee Payment & Residential Hostel / Bus Booking',
      description: profile.needsHostel 
        ? `Remit first semester tuition fee and book room in ${profile.preferredHostelType || 'Jupiter / Venus Hostel'} (Men: Jupiter/Tripath; Women: Venus/Susan).` 
        : 'Remit first semester tuition fee and collect RFID Smart Bus Pass from Transport Desk (Ground Floor, Admin Block).',
      deadlineLabel: 'Before Commencement of Semester',
      status: 'Pending',
      requiredDocuments: ['Fee Receipt / Challan', 'Hostel Medical Fitness Form', 'Passport Size Photographs (4 Nos)'],
      actionLabel: 'View Official Hostel & Bus Timetable',
      actionUrl: 'https://hindustanuniv.ac.in/campus-life/',
      verificationBadge: 'Finance & Accounts Desk',
      notes: 'Refundable caution deposit is collected at the time of hostel room key hand-over.'
    },
    {
      id: 'step-7',
      stepNumber: 7,
      title: 'Physical Certificate Verification & University Orientation',
      description: 'Report to Founder’s Memorial Block for original certificate verification, biometric ID card generation, and campus orientation week.',
      deadlineLabel: sessionCommence ? `Induction: ${sessionCommence.displayDate}` : 'Reporting Date: July / August',
      status: 'Pending',
      requiredDocuments: ['Original Transfer Certificate (TC)', 'Original 10+2 Marksheet', 'Bonafide Certificate', 'Aadhaar Card Copy'],
      actionLabel: 'University Academic Calendar',
      actionUrl: 'https://hindustanuniv.ac.in/academic-calendar/',
      verificationBadge: 'Academic Affairs Directorate',
      notes: 'Anti-Ragging Affidavits (signed by student and parent) must be submitted at the orientation desk.'
    }
  ];

  return {
    id: `journey-${Date.now()}`,
    createdAt: new Date().toISOString(),
    studentProfile: profile,
    course,
    isEligiblePreliminary: isEligible,
    eligibilityStatusLabel: statusLabel,
    eligibilityExplanation: explanation,
    missingInformation: missingInfo,
    pcmAggregate,
    calculatedAnnualTuition: `₹${tuitionNumeric.toLocaleString()} / year`,
    estimatedHostelFee: hostelNumeric > 0 ? `₹${hostelNumeric.toLocaleString()} / year` : '₹0 (Day Scholar)',
    totalAnnualEstimatedCost: `₹${totalCost.toLocaleString()} / year`,
    budgetComparison: {
      withinBudget,
      differenceAmount: Math.abs(budgetDiff),
      comment: budgetComment
    },
    formulaBreakdown: {
      tuitionT: tuitionNumeric,
      hostelH: hostelNumeric,
      budgetB,
      totalCost,
      budgetGap,
    },
    applicableScholarships: scholarships,
    roadmapSteps: steps,
    officialPortalUrl: 'https://apply.hindustanuniv.ac.in/',
    disclaimer: 'Preliminary Academic Assessment Only — This simulation is strictly grounded in official HITS published eligibility norms and does not constitute a legal guarantee of admission. Final seat confirmation is contingent upon physical verification of original certificates and merit ranking by the HITS Admissions Committee.'
  };
}

const ROADMAP_STORAGE_KEY = 'hits_saved_admission_roadmap_v1';

export function saveRoadmapToStorage(plan: AdmissionJourneyPlan): void {
  try {
    localStorage.setItem(ROADMAP_STORAGE_KEY, JSON.stringify(plan));
  } catch (e) {
    console.warn('Failed to save roadmap to localStorage', e);
  }
}

export function getSavedRoadmapFromStorage(): AdmissionJourneyPlan | null {
  try {
    const raw = localStorage.getItem(ROADMAP_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.warn('Failed to retrieve roadmap from localStorage', e);
  }
  return null;
}
