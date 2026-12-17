import { AdmissionApplicationRecord } from '../types';

export const SAMPLE_ADMISSION_APPLICATIONS: Record<string, AdmissionApplicationRecord> = {
  'HITS2025-8849': {
    id: 'app-001',
    applicationNumber: 'HITS2025-8849',
    candidateName: 'Saran Kumar V',
    email: 'saranvra004@gmail.com',
    phone: '+91 98401 23456',
    program: 'B.Tech - Artificial Intelligence and Data Science',
    degreeLevel: 'Undergraduate (UG)',
    department: 'Department of Computer Science & Engineering',
    stage: 'Counseling & Seat Allotment',
    stageProgress: 65,
    submittedAt: '2025-05-12 10:30 AM',
    lastUpdated: '2025-05-18 04:15 PM',
    counselingDate: '2025-05-24 at 10:00 AM (Online & Campus Desk 4)',
    verificationStatus: 'Verified',
    remarks: 'Document verification passed successfully. Provisional seat reserved under Merit Tier 1. Please attend counseling on the scheduled date.',
    documentsSubmitted: [
      { name: '10th Standard Marksheet', status: 'Verified' },
      { name: '12th Standard HSC Hall Ticket / Scorecard', status: 'Verified' },
      { name: 'Transfer Certificate (TC)', status: 'Verified' },
      { name: 'HITSEEE Rank Card (#Rank 412)', status: 'Verified' },
      { name: 'Aadhaar Card Copy', status: 'Verified' }
    ],
    timeline: [
      {
        stage: 'Online Registration & Fee Paid',
        date: '12 May 2025, 10:30 AM',
        completed: true,
        active: false,
        note: 'Online application submitted and ₹1,200 application fee receipt generated.'
      },
      {
        stage: 'Document Verification',
        date: '14 May 2025, 02:45 PM',
        completed: true,
        active: false,
        note: 'Academic marks, ID proof, and qualifying certificates verified by Registrar Desk.'
      },
      {
        stage: 'HITSEEE Merit Scoring & Evaluation',
        date: '17 May 2025, 11:20 AM',
        completed: true,
        active: false,
        note: 'Scored 88 percentile in HITSEEE. Eligible for 25% Merit Scholarship.'
      },
      {
        stage: 'Counseling & Seat Allotment',
        date: 'Scheduled for 24 May 2025',
        completed: false,
        active: true,
        note: 'Provisional B.Tech AI & DS seat assigned. Awaiting candidate branch confirmation.'
      },
      {
        stage: 'Provisional Admission Letter Issued',
        date: 'Pending Counseling',
        completed: false,
        active: false,
        note: 'Will be generated immediately upon branch lock-in.'
      },
      {
        stage: 'Final Enrollment & Smart Student ID Generated',
        date: 'Campus Reporting (July 2025)',
        completed: false,
        active: false,
        note: 'Biometric registration and university smart card issuance.'
      }
    ]
  },
  'HITS2025-9102': {
    id: 'app-002',
    applicationNumber: 'HITS2025-9102',
    candidateName: 'Priya Dharshini R',
    email: 'priya.dharshini@example.com',
    phone: '+91 94441 55678',
    program: 'B.Arch - Bachelor of Architecture (Sustainable Urban Design)',
    degreeLevel: 'Undergraduate (UG)',
    department: 'Hindustan School of Architecture & Design',
    stage: 'Provisional Admission Issued',
    stageProgress: 85,
    submittedAt: '2025-05-02 09:15 AM',
    lastUpdated: '2025-05-15 03:00 PM',
    counselingDate: 'Completed on 14 May 2025',
    verificationStatus: 'Verified',
    remarks: 'Provisional Admission confirmed! NATA Score 142/200 verified. Tuition installment acknowledged.',
    documentsSubmitted: [
      { name: '10th & 12th Marksheets (PCM 84%)', status: 'Verified' },
      { name: 'NATA 2025 Qualified Scorecard', status: 'Verified' },
      { name: 'Migration & Conduct Certificate', status: 'Verified' },
      { name: 'Passport Size Photographs', status: 'Verified' }
    ],
    timeline: [
      {
        stage: 'Online Registration & Fee Paid',
        date: '02 May 2025',
        completed: true,
        active: false,
        note: 'Application fee cleared online.'
      },
      {
        stage: 'Document Verification',
        date: '05 May 2025',
        completed: true,
        active: false,
        note: 'CoA compliance and NATA scores verified.'
      },
      {
        stage: 'HITSEEE / NATA Merit Evaluation',
        date: '10 May 2025',
        completed: true,
        active: false,
        note: 'Admitted in Merit Category A.'
      },
      {
        stage: 'Counseling & Seat Allotment',
        date: '14 May 2025',
        completed: true,
        active: false,
        note: 'B.Arch Studio Slot 1 allotted.'
      },
      {
        stage: 'Provisional Admission Letter Issued',
        date: '15 May 2025',
        completed: true,
        active: true,
        note: 'Provisional Admission Letter #PAL-HITS-2025-442 issued to student email.'
      },
      {
        stage: 'Final Enrollment & Smart Student ID Generated',
        date: 'Orientation 15 July 2025',
        completed: false,
        active: false,
        note: 'Pending physical reporting on campus.'
      }
    ]
  },
  'HITS2025-6520': {
    id: 'app-003',
    applicationNumber: 'HITS2025-6520',
    candidateName: 'Rahul Sharma',
    email: 'rahul.aero.sharma@example.com',
    phone: '+91 98102 33441',
    program: 'B.Tech in Aeronautical Engineering',
    degreeLevel: 'Undergraduate (UG)',
    department: 'Department of Aeronautical Engineering',
    stage: 'Document Verification',
    stageProgress: 35,
    submittedAt: '2025-05-16 11:45 AM',
    lastUpdated: '2025-05-17 01:20 PM',
    verificationStatus: 'Action Required',
    remarks: 'Action Needed: Please re-upload a clearer scan of your 12th Standard HSC Provisional Marksheet.',
    documentsSubmitted: [
      { name: '10th Standard Marksheet', status: 'Verified' },
      { name: '12th Standard HSC Marksheet', status: 'Pending' },
      { name: 'Aadhaar ID Card', status: 'Verified' },
      { name: 'HITSEEE Admit Card', status: 'Verified' }
    ],
    timeline: [
      {
        stage: 'Online Registration & Fee Paid',
        date: '16 May 2025, 11:45 AM',
        completed: true,
        active: false,
        note: 'Application registered.'
      },
      {
        stage: 'Document Verification',
        date: 'In Progress (Action Required)',
        completed: false,
        active: true,
        note: '12th mark statement illegible. Re-upload requested via student dashboard.'
      },
      {
        stage: 'HITSEEE / Merit Evaluation',
        date: 'Pending Document Clear',
        completed: false,
        active: false,
        note: 'Awaiting clean marksheet verification.'
      },
      {
        stage: 'Counseling & Seat Allotment',
        date: 'Tentative: Round 2',
        completed: false,
        active: false,
        note: 'Slot will be assigned post document approval.'
      }
    ]
  }
};
