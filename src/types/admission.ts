export * from '../types';

export interface AdmissionFeeQuote {
  programmeId: string;
  programmeName: string;
  degree: string;
  department: string;
  annualTuitionInr: number;
  annualTuitionDisplay: string;
  hostelSelected: boolean;
  hostelType?: string;
  annualHostelInr: number;
  annualHostelDisplay: string;
  totalEstimatedCostInr: number;
  totalEstimatedCostDisplay: string;
  oneTimeCautionOrDeposit?: string;
  sourceUrl: string;
  lastVerified: string;
  formulaApplied: string;
}

export interface EligibilityCheckInput {
  programme: string;
  percentage: number;
  stream?: 'PCM' | 'PCB' | 'Commerce' | 'Arts' | 'Diploma' | 'Graduate';
  mathsMarks?: number;
  physicsMarks?: number;
  chemistryMarks?: number;
  hasEntranceScore?: boolean;
  applicantCategory?: string;
}

export interface EligibilityToolOutput {
  programmeName: string;
  eligible: boolean;
  status: 'Eligible' | 'Conditional / Entrance Required' | 'Not Eligible';
  requiredMinPercentage: number;
  pcmAverage?: number;
  reasons: string[];
  requiredDocuments: string[];
  sourceUrl: string;
}

export interface CourseComparisonOutput {
  courseA: {
    id: string;
    name: string;
    degree: string;
    department: string;
    duration: string;
    minPercentage: number;
    requiredSubjects: string[];
    annualFee: string;
    specializations: string[];
  };
  courseB: {
    id: string;
    name: string;
    degree: string;
    department: string;
    duration: string;
    minPercentage: number;
    requiredSubjects: string[];
    annualFee: string;
    specializations: string[];
  };
  comparisonSummary: string[];
  sourceUrl: string;
}

export interface ToolCallLogEntry {
  id: string;
  toolName: 'get_fee' | 'check_eligibility' | 'compare_courses' | 'get_dates';
  timestamp: string;
  status: 'success' | 'validation_error' | 'execution_error';
  latencyMs: number;
  sanitizedArguments: Record<string, unknown>;
  errorMessage?: string;
}
