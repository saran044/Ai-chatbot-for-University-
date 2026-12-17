import { DepartmentAcademicCalendarData, StudentYearLevel } from '../types';

export const HITS_OFFICIAL_HOLIDAYS_MASTER = [
  {
    name: 'Independence Day',
    date: '2025-08-15',
    displayDate: '15 August 2025',
    dayOfWeek: 'Friday',
    type: 'National Holiday' as const,
    durationDays: 1
  },
  {
    name: 'Ganesh Chaturthi / Vinayakar Chaturthi',
    date: '2025-08-27',
    displayDate: '27 August 2025',
    dayOfWeek: 'Wednesday',
    type: 'State Holiday' as const,
    durationDays: 1
  },
  {
    name: 'Milad-un-Nabi (Id-e-Milad)',
    date: '2025-09-05',
    displayDate: '05 September 2025',
    dayOfWeek: 'Friday',
    type: 'Institutional / Festival Holiday' as const,
    durationDays: 1
  },
  {
    name: 'Gandhi Jayanti',
    date: '2025-10-02',
    displayDate: '02 October 2025',
    dayOfWeek: 'Thursday',
    type: 'National Holiday' as const,
    durationDays: 1
  },
  {
    name: 'Ayudha Pooja & Vijaya Dasami',
    date: '2025-10-01',
    displayDate: '01 - 02 October 2025',
    dayOfWeek: 'Wednesday - Thursday',
    type: 'Institutional / Festival Holiday' as const,
    durationDays: 2
  },
  {
    name: 'Deepavali (Diwali Holidays)',
    date: '2025-10-20',
    displayDate: '20 - 24 October 2025',
    dayOfWeek: 'Monday - Friday',
    type: 'Institutional / Festival Holiday' as const,
    durationDays: 5
  },
  {
    name: 'Christmas & Winter Vacation Break',
    date: '2025-12-22',
    displayDate: '22 December 2025 - 03 January 2026',
    dayOfWeek: 'Monday - Saturday',
    type: 'Semester Vacation' as const,
    durationDays: 13
  },
  {
    name: 'Pongal & Tamil Harvest Festival Holidays',
    date: '2026-01-14',
    displayDate: '14 - 18 January 2026',
    dayOfWeek: 'Wednesday - Sunday',
    type: 'State Holiday' as const,
    durationDays: 5
  },
  {
    name: 'Republic Day',
    date: '2026-01-26',
    displayDate: '26 January 2026',
    dayOfWeek: 'Monday',
    type: 'National Holiday' as const,
    durationDays: 1
  },
  {
    name: 'Maha Shivratri',
    date: '2026-02-17',
    displayDate: '17 February 2026',
    dayOfWeek: 'Tuesday',
    type: 'Institutional / Festival Holiday' as const,
    durationDays: 1
  },
  {
    name: 'Tamil New Year & Dr. B.R. Ambedkar Jayanti',
    date: '2026-04-14',
    displayDate: '14 April 2026',
    dayOfWeek: 'Tuesday',
    type: 'State Holiday' as const,
    durationDays: 1
  },
  {
    name: 'Good Friday',
    date: '2026-04-03',
    displayDate: '03 April 2026',
    dayOfWeek: 'Friday',
    type: 'National Holiday' as const,
    durationDays: 1
  },
  {
    name: 'Summer Vacation Break (UG & PG Senior Years)',
    date: '2026-05-25',
    displayDate: '25 May 2026 - 04 July 2026',
    dayOfWeek: 'Monday - Saturday',
    type: 'Semester Vacation' as const,
    durationDays: 41
  }
];

export const HITS_DEPARTMENT_CALENDARS: Record<string, DepartmentAcademicCalendarData> = {
  'dept-cse': {
    departmentId: 'dept-cse',
    departmentName: 'Department of Computer Science & Engineering',
    school: 'School of Computing Sciences',
    academicYear: '2025 - 2026',
    officialCalendarSourceUrl: 'https://hindustanuniv.ac.in/academic-calendar/',
    coeNoticeNumber: 'HITS/COE/ACAD-CAL/2025-26/CSE-01',
    lastUpdated: 'August 2025 (Official Registrar Release)',
    reopeningDates: [
      {
        yearLevel: '1st Year (Freshers)',
        oddSemesterReopening: '20 August 2025 (Induction & Orientation)',
        evenSemesterReopening: '12 January 2026',
        reportingTime: '08:30 AM IST (Main University Auditorium)',
        venue: 'K.C.G. Technology Block & MGR Hall',
        specialInstructions: 'Mandatory original certificate verification and issuance of student biometric smart cards.'
      },
      {
        yearLevel: '2nd Year',
        oddSemesterReopening: '21 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'KCG Block - 4th Floor Classrooms',
        specialInstructions: 'Submission of 1st year arrear registration forms and elective course selections via ERP portal.'
      },
      {
        yearLevel: '3rd Year',
        oddSemesterReopening: '14 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'KCG Block - 3rd Floor CSE Wings',
        specialInstructions: 'Mini-project synopsis approval and mandatory NPTEL / Coursera credit transfer registrations.'
      },
      {
        yearLevel: '4th Year (Final Year)',
        oddSemesterReopening: '07 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'KCG Block - Seminar Hall 401',
        specialInstructions: 'Major Capstone project team formation, campus placement drive readiness, and GitHub repository registration.'
      },
      {
        yearLevel: 'PG / Masters',
        oddSemesterReopening: '11 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:00 AM IST',
        venue: 'High Performance Computing Centre',
        specialInstructions: 'M.Tech / MCA research thesis supervisor allotment and literature survey presentations.'
      },
      {
        yearLevel: 'Doctoral (Ph.D)',
        oddSemesterReopening: '25 August 2025 (Coursework Start)',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:30 AM IST',
        venue: 'Centre for Artificial Intelligence & Deep Learning',
        specialInstructions: 'Doctoral Committee (DC) first progress review meetings.'
      }
    ],
    holidaysList: HITS_OFFICIAL_HOLIDAYS_MASTER,
    calendarItems: [
      {
        id: 'cse-cal-1',
        departmentId: 'dept-cse',
        title: 'College Reopening & Commencement of Classes (Senior Years)',
        category: 'College Reopening',
        startDate: '2025-07-07',
        endDate: '2025-07-21',
        displayDateRange: '07 Jul - 21 Jul 2025',
        applicableYears: ['2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Odd Semester',
        description: 'Staggered commencement of Odd Semester coursework for 4th Year (07 Jul), 3rd Year (14 Jul), and 2nd Year (21 Jul).',
        isImportantMilestone: true,
        status: 'Completed',
        venueOrPlatform: 'K.C.G. Technology Block'
      },
      {
        id: 'cse-cal-2',
        departmentId: 'dept-cse',
        title: 'Freshers Induction Week & Deeksharambh Orientation (1st Years)',
        category: 'College Reopening',
        startDate: '2025-08-20',
        endDate: '2025-08-26',
        displayDateRange: '20 Aug - 26 Aug 2025',
        applicableYears: ['1st Year (Freshers)'],
        semester: 'Odd Semester',
        description: 'University level inaugural ceremony, Dean address, faculty mentor assignment, and campus tour.',
        isImportantMilestone: true,
        status: 'Completed',
        venueOrPlatform: 'Main University Auditorium & Padur Campus'
      },
      {
        id: 'cse-cal-3',
        departmentId: 'dept-cse',
        title: 'Continuous Assessment Test 1 (CAT - 1 Examinations)',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-09-08',
        endDate: '2025-09-15',
        displayDateRange: '08 Sep - 15 Sep 2025',
        applicableYears: ['1st Year (Freshers)', '2nd Year', '3rd Year', '4th Year (Final Year)', 'PG / Masters'],
        semester: 'Odd Semester',
        description: 'First centralized internal examination covering Unit 1 & Unit 2 syllabus for all B.Tech CSE disciplines.',
        instructionsOrNotes: 'Calculators and biometric ID mandatory. 50 Marks per subject converted to internal weightage.',
        isImportantMilestone: true,
        status: 'Upcoming',
        venueOrPlatform: 'Central Examination Block & KCG Block'
      },
      {
        id: 'cse-cal-4',
        departmentId: 'dept-cse',
        title: 'Hindustan National AI & Cloud Hackathon 2025',
        category: 'Special Academic Event',
        startDate: '2025-10-09',
        endDate: '2025-10-10',
        displayDateRange: '09 Oct - 10 Oct 2025',
        applicableYears: ['2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Odd Semester',
        description: '36-hour non-stop AI / Web3 coding hackathon hosted by Microsoft and IBM CoE.',
        status: 'Upcoming',
        venueOrPlatform: 'Apple iOS Centre & Cloud Computing Labs'
      },
      {
        id: 'cse-cal-5',
        departmentId: 'dept-cse',
        title: 'Deepavali Institutional Holidays',
        category: 'University Holiday',
        startDate: '2025-10-20',
        endDate: '2025-10-24',
        displayDateRange: '20 Oct - 24 Oct 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Festival holidays for all students and faculty. Hostel messes operational with festive menu.',
        status: 'Upcoming'
      },
      {
        id: 'cse-cal-6',
        departmentId: 'dept-cse',
        title: 'Continuous Assessment Test 2 (CAT - 2 Examinations)',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-11-03',
        endDate: '2025-11-10',
        displayDateRange: '03 Nov - 10 Nov 2025',
        applicableYears: ['1st Year (Freshers)', '2nd Year', '3rd Year', '4th Year (Final Year)', 'PG / Masters'],
        semester: 'Odd Semester',
        description: 'Second centralized assessment covering Units 3, 4 and 5 syllabus.',
        isImportantMilestone: true,
        status: 'Upcoming',
        venueOrPlatform: 'Central Examination Halls'
      },
      {
        id: 'cse-cal-7',
        departmentId: 'dept-cse',
        title: 'Odd Semester Practical Lab Exams & Capstone Code Reviews',
        category: 'Lab Practical / Jury Viva',
        startDate: '2025-11-17',
        endDate: '2025-11-22',
        displayDateRange: '17 Nov - 22 Nov 2025',
        applicableYears: ['1st Year (Freshers)', '2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Odd Semester',
        description: 'External and internal lab viva-voce examinations across GPU, Cloud, and Software Engineering labs.',
        isImportantMilestone: true,
        status: 'Upcoming',
        venueOrPlatform: 'KCG 4th Floor Computing Labs'
      },
      {
        id: 'cse-cal-8',
        departmentId: 'dept-cse',
        title: 'COE End Semester Theory University Examinations (Odd Sem)',
        category: 'End Semester Examination',
        startDate: '2025-11-27',
        endDate: '2025-12-18',
        displayDateRange: '27 Nov - 18 Dec 2025',
        applicableYears: ['1st Year (Freshers)', '2nd Year', '3rd Year', '4th Year (Final Year)', 'PG / Masters'],
        semester: 'Odd Semester',
        description: 'Comprehensive University End Semester Examinations conducted by Controller of Examinations (COE).',
        instructionsOrNotes: 'Hall tickets available on ERP student login 5 days prior to exams. Minimum 75% attendance required.',
        isImportantMilestone: true,
        status: 'Upcoming',
        venueOrPlatform: 'COE Designated Examination Blocks'
      },
      {
        id: 'cse-cal-9',
        departmentId: 'dept-cse',
        title: 'Winter Vacation & Semester Break',
        category: 'Semester Break / Vacation',
        startDate: '2025-12-22',
        endDate: '2026-01-03',
        displayDateRange: '22 Dec 2025 - 03 Jan 2026',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Official winter vacation following completion of Odd Semester theory examinations.',
        status: 'Upcoming'
      },
      {
        id: 'cse-cal-10',
        departmentId: 'dept-cse',
        title: 'Even Semester College Reopening for All Senior Students',
        category: 'College Reopening',
        startDate: '2026-01-05',
        displayDateRange: '05 January 2026',
        applicableYears: ['2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Even Semester',
        description: 'Commencement of Even Semester (Semesters 4, 6, 8) academic classes.',
        isImportantMilestone: true,
        status: 'Upcoming',
        venueOrPlatform: 'K.C.G. Technology Block'
      },
      {
        id: 'cse-cal-11',
        departmentId: 'dept-cse',
        title: 'Pongal Festival Holidays',
        category: 'University Holiday',
        startDate: '2026-01-14',
        endDate: '2026-01-18',
        displayDateRange: '14 Jan - 18 Jan 2026',
        applicableYears: ['All Years'],
        semester: 'Even Semester',
        description: 'State harvest festival holidays for Pongal, Mattu Pongal, and Uzhavar Thirunal.',
        status: 'Upcoming'
      },
      {
        id: 'cse-cal-12',
        departmentId: 'dept-cse',
        title: 'Even Semester CAT - 1 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2026-02-23',
        endDate: '2026-02-28',
        displayDateRange: '23 Feb - 28 Feb 2026',
        applicableYears: ['All Years'],
        semester: 'Even Semester',
        description: 'First continuous assessment for Even Semester syllabus.',
        status: 'Upcoming',
        venueOrPlatform: 'KCG Block'
      },
      {
        id: 'cse-cal-13',
        departmentId: 'dept-cse',
        title: 'Even Semester CAT - 2 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2026-04-06',
        endDate: '2026-04-11',
        displayDateRange: '06 Apr - 11 Apr 2026',
        applicableYears: ['All Years'],
        semester: 'Even Semester',
        description: 'Second continuous assessment examination prior to model lab exams.',
        status: 'Upcoming',
        venueOrPlatform: 'Central Examination Halls'
      },
      {
        id: 'cse-cal-14',
        departmentId: 'dept-cse',
        title: 'Even Semester End Practical Lab Exams & Final Project Viva',
        category: 'Lab Practical / Jury Viva',
        startDate: '2026-04-20',
        endDate: '2026-04-25',
        displayDateRange: '20 Apr - 25 Apr 2026',
        applicableYears: ['All Years'],
        semester: 'Even Semester',
        description: 'Final Year Capstone Project Defense with industry jury panel and laboratory practicals.',
        isImportantMilestone: true,
        status: 'Upcoming',
        venueOrPlatform: 'KCG Seminar Halls & Computer Labs'
      },
      {
        id: 'cse-cal-15',
        departmentId: 'dept-cse',
        title: 'COE Even Semester End University Theory Examinations',
        category: 'End Semester Examination',
        startDate: '2026-05-04',
        endDate: '2026-05-23',
        displayDateRange: '04 May - 23 May 2026',
        applicableYears: ['All Years'],
        semester: 'Even Semester',
        description: 'Centralized final university examinations for even semester coursework.',
        isImportantMilestone: true,
        status: 'Upcoming',
        venueOrPlatform: 'COE Designated Halls'
      }
    ],
    examinationCycles: [
      {
        examName: 'Odd Semester CAT - 1 (Internal Assessment)',
        semester: 'Odd Semester',
        applicableYears: 'All Years (1st, 2nd, 3rd, 4th, PG)',
        commencementDate: '08 September 2025',
        hallTicketReleaseDate: 'Not Applicable (Continuous Assessment)',
        resultsExpectedDate: '22 September 2025 (Published on ERP portal)',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'Odd Semester CAT - 2 (Internal Assessment)',
        semester: 'Odd Semester',
        applicableYears: 'All Years (1st, 2nd, 3rd, 4th, PG)',
        commencementDate: '03 November 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '17 November 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'End Semester Practical Lab & Project Examinations',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '17 November 2025',
        hallTicketReleaseDate: '14 November 2025',
        resultsExpectedDate: 'Merged with End Sem Results',
        mode: 'Practical Lab Viva'
      },
      {
        examName: 'COE End Semester University Theory Examinations',
        semester: 'Odd Semester',
        applicableYears: 'All Years (UG & PG Regular + Arrear)',
        commencementDate: '27 November 2025',
        hallTicketReleaseDate: '21 November 2025',
        resultsExpectedDate: '15 January 2026 (COE Portal)',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'Even Semester CAT - 1 (Internal Assessment)',
        semester: 'Even Semester',
        applicableYears: 'All Years',
        commencementDate: '23 February 2026',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '09 March 2026',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'Even Semester CAT - 2 (Internal Assessment)',
        semester: 'Even Semester',
        applicableYears: 'All Years',
        commencementDate: '06 April 2026',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '18 April 2026',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'COE Even Semester End University Theory Examinations',
        semester: 'Even Semester',
        applicableYears: 'All Years',
        commencementDate: '04 May 2026',
        hallTicketReleaseDate: '28 April 2026',
        resultsExpectedDate: '20 June 2026',
        mode: 'Offline Pen & Paper (COE Centralized)'
      }
    ]
  },
  'dept-it': {
    departmentId: 'dept-it',
    departmentName: 'Department of Information Technology & AI',
    school: 'School of Computing Sciences',
    academicYear: '2025 - 2026',
    officialCalendarSourceUrl: 'https://hindustanuniv.ac.in/academic-calendar/',
    coeNoticeNumber: 'HITS/COE/ACAD-CAL/2025-26/IT-02',
    lastUpdated: 'August 2025',
    reopeningDates: [
      {
        yearLevel: '1st Year (Freshers)',
        oddSemesterReopening: '20 August 2025',
        evenSemesterReopening: '12 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'K.C.G. Block Room KB-312',
        specialInstructions: 'Freshers orientation, coding bootcamp registration and laptop setup.'
      },
      {
        yearLevel: '2nd Year',
        oddSemesterReopening: '21 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'KCG Block 3rd Floor',
        specialInstructions: 'Full Stack & Data Structures laboratory slot allotment.'
      },
      {
        yearLevel: '3rd Year',
        oddSemesterReopening: '14 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'KCG Block 3rd Floor',
        specialInstructions: 'Oracle & AWS certification track enrolment.'
      },
      {
        yearLevel: '4th Year (Final Year)',
        oddSemesterReopening: '07 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'KCG Block Seminar Hall',
        specialInstructions: 'Placement readiness tests and Final Capstone project submission.'
      },
      {
        yearLevel: 'PG / Masters',
        oddSemesterReopening: '11 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:00 AM IST',
        venue: 'Data Science Sandbox Lab',
        specialInstructions: 'M.Tech Data Science project proposal review.'
      },
      {
        yearLevel: 'Doctoral (Ph.D)',
        oddSemesterReopening: '25 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:30 AM IST',
        venue: 'Centre for Pattern Recognition',
        specialInstructions: 'Doctoral coursework review.'
      }
    ],
    holidaysList: HITS_OFFICIAL_HOLIDAYS_MASTER,
    calendarItems: [
      {
        id: 'it-cal-1',
        departmentId: 'dept-it',
        title: 'College Reopening & Senior Class Commencement',
        category: 'College Reopening',
        startDate: '2025-07-07',
        endDate: '2025-07-21',
        displayDateRange: '07 Jul - 21 Jul 2025',
        applicableYears: ['2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Odd Semester',
        description: 'Start of regular academic lectures and laboratory sessions for IT and AI & DS cohorts.',
        isImportantMilestone: true,
        status: 'Completed',
        venueOrPlatform: 'KCG Block 3rd Floor'
      },
      {
        id: 'it-cal-2',
        departmentId: 'dept-it',
        title: 'Freshers Deeksharambh Orientation Week',
        category: 'College Reopening',
        startDate: '2025-08-20',
        endDate: '2025-08-26',
        displayDateRange: '20 Aug - 26 Aug 2025',
        applicableYears: ['1st Year (Freshers)'],
        semester: 'Odd Semester',
        description: 'Orientation to B.Tech IT curriculum, coding clubs, and university facilities.',
        isImportantMilestone: true,
        status: 'Completed'
      },
      {
        id: 'it-cal-3',
        departmentId: 'dept-it',
        title: 'Odd Semester CAT - 1 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-09-08',
        endDate: '2025-09-15',
        displayDateRange: '08 Sep - 15 Sep 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'First continuous assessment test.',
        isImportantMilestone: true,
        status: 'Upcoming',
        venueOrPlatform: 'KCG Block Examination Halls'
      },
      {
        id: 'it-cal-4',
        departmentId: 'dept-it',
        title: 'Deepavali Holidays',
        category: 'University Holiday',
        startDate: '2025-10-20',
        endDate: '2025-10-24',
        displayDateRange: '20 Oct - 24 Oct 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Festival break.',
        status: 'Upcoming'
      },
      {
        id: 'it-cal-5',
        departmentId: 'dept-it',
        title: 'Odd Semester CAT - 2 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-11-03',
        endDate: '2025-11-10',
        displayDateRange: '03 Nov - 10 Nov 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Second continuous assessment test.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'it-cal-6',
        departmentId: 'dept-it',
        title: 'Odd Semester End Theory Examinations (COE)',
        category: 'End Semester Examination',
        startDate: '2025-11-27',
        endDate: '2025-12-18',
        displayDateRange: '27 Nov - 18 Dec 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Centralized semester-end university exams.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'it-cal-7',
        departmentId: 'dept-it',
        title: 'Even Semester Reopening',
        category: 'College Reopening',
        startDate: '2026-01-05',
        displayDateRange: '05 January 2026',
        applicableYears: ['2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Even Semester',
        description: 'Commencement of Even Semester classes.',
        isImportantMilestone: true,
        status: 'Upcoming'
      }
    ],
    examinationCycles: [
      {
        examName: 'Odd Semester CAT - 1',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '08 September 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '22 September 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'Odd Semester CAT - 2',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '03 November 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '17 November 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'COE End Semester Examinations',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '27 November 2025',
        hallTicketReleaseDate: '21 November 2025',
        resultsExpectedDate: '15 January 2026',
        mode: 'Offline Pen & Paper (COE Centralized)'
      }
    ]
  },
  'dept-aero': {
    departmentId: 'dept-aero',
    departmentName: 'School of Aeronautical Sciences',
    school: 'School of Aeronautical Sciences',
    academicYear: '2025 - 2026',
    officialCalendarSourceUrl: 'https://hindustanuniv.ac.in/academic-calendar/',
    coeNoticeNumber: 'HITS/COE/ACAD-CAL/2025-26/AERO-03',
    lastUpdated: 'August 2025',
    reopeningDates: [
      {
        yearLevel: '1st Year (Freshers)',
        oddSemesterReopening: '20 August 2025',
        evenSemesterReopening: '12 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Aviation Hangar Complex (Room AH-101)',
        specialInstructions: 'Induction, flight simulator orientation, and Boeing 737 airframe facility tour.'
      },
      {
        yearLevel: '2nd Year',
        oddSemesterReopening: '21 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Aviation Hangar Block',
        specialInstructions: 'Aerodynamics wind tunnel practical slot registration.'
      },
      {
        yearLevel: '3rd Year',
        oddSemesterReopening: '14 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Aviation Complex Room 201',
        specialInstructions: 'DGCA module exam training and Aircraft Propulsion Lab registration.'
      },
      {
        yearLevel: '4th Year (Final Year)',
        oddSemesterReopening: '07 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Aero Hangar Seminar Hall',
        specialInstructions: 'UAV drone swarm and hypersonic flight dynamics major project kickoff.'
      },
      {
        yearLevel: 'PG / Masters',
        oddSemesterReopening: '11 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:00 AM IST',
        venue: 'Supersonic Wind Tunnel Research Bay',
        specialInstructions: 'M.Tech Aircraft Structures research schedule finalization.'
      },
      {
        yearLevel: 'Doctoral (Ph.D)',
        oddSemesterReopening: '25 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:30 AM IST',
        venue: 'Hypersonic Shock Tunnel Lab',
        specialInstructions: 'Doctoral committee research presentation.'
      }
    ],
    holidaysList: HITS_OFFICIAL_HOLIDAYS_MASTER,
    calendarItems: [
      {
        id: 'aero-cal-1',
        departmentId: 'dept-aero',
        title: 'College Reopening & Aero Senior Classes Commencement',
        category: 'College Reopening',
        startDate: '2025-07-07',
        endDate: '2025-07-21',
        displayDateRange: '07 Jul - 21 Jul 2025',
        applicableYears: ['2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Odd Semester',
        description: 'Flight dynamics, CFD modeling, and aircraft propulsion lecture schedules commence.',
        isImportantMilestone: true,
        status: 'Completed',
        venueOrPlatform: 'Aviation Hangar Complex'
      },
      {
        id: 'aero-cal-2',
        departmentId: 'dept-aero',
        title: 'Boeing 737 & Cessna Practical Flight Line Maintenance Testing',
        category: 'Lab Practical / Jury Viva',
        startDate: '2025-08-25',
        endDate: '2025-08-30',
        displayDateRange: '25 Aug - 30 Aug 2025',
        applicableYears: ['3rd Year', '4th Year (Final Year)'],
        semester: 'Odd Semester',
        description: 'DGCA-aligned practical inspections on functional commercial aircraft and turbofan engines.',
        status: 'Completed',
        venueOrPlatform: 'Aviation Hangar & Airfield'
      },
      {
        id: 'aero-cal-3',
        departmentId: 'dept-aero',
        title: 'Odd Semester CAT - 1 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-09-08',
        endDate: '2025-09-15',
        displayDateRange: '08 Sep - 15 Sep 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'First continuous assessment test.',
        isImportantMilestone: true,
        status: 'Upcoming',
        venueOrPlatform: 'Aero Complex Exam Halls'
      },
      {
        id: 'aero-cal-4',
        departmentId: 'dept-aero',
        title: 'National Drone & UAV Swarm Aeromodelling Championship',
        category: 'Special Academic Event',
        startDate: '2025-10-15',
        endDate: '2025-10-17',
        displayDateRange: '15 Oct - 17 Oct 2025',
        applicableYears: ['2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Odd Semester',
        description: 'Autonomous flight navigation and aeromodelling fly-off on university airfield.',
        status: 'Upcoming',
        venueOrPlatform: 'HITS Flying Club Airfield'
      },
      {
        id: 'aero-cal-5',
        departmentId: 'dept-aero',
        title: 'Odd Semester CAT - 2 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-11-03',
        endDate: '2025-11-10',
        displayDateRange: '03 Nov - 10 Nov 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Second continuous assessment test.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'aero-cal-6',
        departmentId: 'dept-aero',
        title: 'COE End Semester Theory University Examinations',
        category: 'End Semester Examination',
        startDate: '2025-11-27',
        endDate: '2025-12-18',
        displayDateRange: '27 Nov - 18 Dec 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Centralized semester examinations.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'aero-cal-7',
        departmentId: 'dept-aero',
        title: 'Even Semester Reopening for All Aviation Batches',
        category: 'College Reopening',
        startDate: '2026-01-05',
        displayDateRange: '05 January 2026',
        applicableYears: ['All Years'],
        semester: 'Even Semester',
        description: 'Commencement of Even Semester lectures and wind tunnel experiments.',
        isImportantMilestone: true,
        status: 'Upcoming'
      }
    ],
    examinationCycles: [
      {
        examName: 'Odd Semester CAT - 1',
        semester: 'Odd Semester',
        applicableYears: 'All Years (UG, B.Sc AME, PG)',
        commencementDate: '08 September 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '22 September 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'Odd Semester CAT - 2',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '03 November 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '17 November 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'COE End Semester Theory Examinations',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '27 November 2025',
        hallTicketReleaseDate: '21 November 2025',
        resultsExpectedDate: '15 January 2026',
        mode: 'Offline Pen & Paper (COE Centralized)'
      }
    ]
  },
  'dept-aerospace': {
    departmentId: 'dept-aerospace',
    departmentName: 'Department of Aerospace Engineering',
    school: 'School of Aeronautical Sciences',
    academicYear: '2025 - 2026',
    officialCalendarSourceUrl: 'https://hindustanuniv.ac.in/academic-calendar/',
    coeNoticeNumber: 'HITS/COE/ACAD-CAL/2025-26/AEROSPACE-04',
    lastUpdated: 'August 2025',
    reopeningDates: [
      {
        yearLevel: '1st Year (Freshers)',
        oddSemesterReopening: '20 August 2025',
        evenSemesterReopening: '12 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Aero Complex Room AH-205',
        specialInstructions: 'Satellite ground station orientation and rocket dynamics introduction.'
      },
      {
        yearLevel: '2nd Year',
        oddSemesterReopening: '21 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Aero Complex 1st Floor',
        specialInstructions: 'Orbital mechanics lab slot allotment.'
      },
      {
        yearLevel: '3rd Year',
        oddSemesterReopening: '14 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Spacecraft Simulation Bay',
        specialInstructions: 'Cubesat payload team assignment.'
      },
      {
        yearLevel: '4th Year (Final Year)',
        oddSemesterReopening: '07 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Spacecraft Cleanroom Lab',
        specialInstructions: 'ISRO / DRDO sponsored launch vehicle capstone project.'
      },
      {
        yearLevel: 'PG / Masters',
        oddSemesterReopening: '11 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:00 AM IST',
        venue: 'High-Vacuum Thermal Chamber Lab',
        specialInstructions: 'Space Mission trajectory thesis reviews.'
      },
      {
        yearLevel: 'Doctoral (Ph.D)',
        oddSemesterReopening: '25 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:30 AM IST',
        venue: 'Advanced Space Propulsion Lab',
        specialInstructions: 'Doctoral research presentations.'
      }
    ],
    holidaysList: HITS_OFFICIAL_HOLIDAYS_MASTER,
    calendarItems: [
      {
        id: 'space-cal-1',
        departmentId: 'dept-aerospace',
        title: 'Senior Batches Reopening & Class Commencement',
        category: 'College Reopening',
        startDate: '2025-07-07',
        endDate: '2025-07-21',
        displayDateRange: '07 Jul - 21 Jul 2025',
        applicableYears: ['2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Odd Semester',
        description: 'Spacecraft design, rocket propulsion, and orbital kinematics courses commence.',
        isImportantMilestone: true,
        status: 'Completed'
      },
      {
        id: 'space-cal-2',
        departmentId: 'dept-aerospace',
        title: 'Odd Semester CAT - 1 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-09-08',
        endDate: '2025-09-15',
        displayDateRange: '08 Sep - 15 Sep 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'First continuous assessment test.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'space-cal-3',
        departmentId: 'dept-aerospace',
        title: 'Odd Semester CAT - 2 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-11-03',
        endDate: '2025-11-10',
        displayDateRange: '03 Nov - 10 Nov 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Second continuous assessment test.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'space-cal-4',
        departmentId: 'dept-aerospace',
        title: 'COE End Semester University Theory Examinations',
        category: 'End Semester Examination',
        startDate: '2025-11-27',
        endDate: '2025-12-18',
        displayDateRange: '27 Nov - 18 Dec 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Centralized semester examinations.',
        isImportantMilestone: true,
        status: 'Upcoming'
      }
    ],
    examinationCycles: [
      {
        examName: 'Odd Semester CAT - 1',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '08 September 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '22 September 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'Odd Semester CAT - 2',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '03 November 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '17 November 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'COE End Semester Theory Examinations',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '27 November 2025',
        hallTicketReleaseDate: '21 November 2025',
        resultsExpectedDate: '15 January 2026',
        mode: 'Offline Pen & Paper (COE Centralized)'
      }
    ]
  },
  'dept-ece': {
    departmentId: 'dept-ece',
    departmentName: 'Department of Electronics & Communication Engineering',
    school: 'School of Electrical Sciences',
    academicYear: '2025 - 2026',
    officialCalendarSourceUrl: 'https://hindustanuniv.ac.in/academic-calendar/',
    coeNoticeNumber: 'HITS/COE/ACAD-CAL/2025-26/ECE-05',
    lastUpdated: 'August 2025',
    reopeningDates: [
      {
        yearLevel: '1st Year (Freshers)',
        oddSemesterReopening: '20 August 2025',
        evenSemesterReopening: '12 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Electrical Sciences Block EB-204',
        specialInstructions: 'Hardware lab safety and electronics kit distribution.'
      },
      {
        yearLevel: '2nd Year',
        oddSemesterReopening: '21 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'EB Block 2nd Floor',
        specialInstructions: 'Semiconductor devices and circuit analysis lab registration.'
      },
      {
        yearLevel: '3rd Year',
        oddSemesterReopening: '14 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'EB Block Room 208',
        specialInstructions: 'Cadence & Synopsys VLSI design suite training.'
      },
      {
        yearLevel: '4th Year (Final Year)',
        oddSemesterReopening: '07 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: '5G RF Microwave Lab',
        specialInstructions: '5G beamforming and IoT hardware capstone projects.'
      },
      {
        yearLevel: 'PG / Masters',
        oddSemesterReopening: '11 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:00 AM IST',
        venue: 'VLSI Design Centre',
        specialInstructions: 'M.Tech VLSI thesis review.'
      },
      {
        yearLevel: 'Doctoral (Ph.D)',
        oddSemesterReopening: '25 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:30 AM IST',
        venue: 'Anechoic Chamber Research Bay',
        specialInstructions: 'Ph.D research committee defense.'
      }
    ],
    holidaysList: HITS_OFFICIAL_HOLIDAYS_MASTER,
    calendarItems: [
      {
        id: 'ece-cal-1',
        departmentId: 'dept-ece',
        title: 'College Reopening & Senior Class Commencement',
        category: 'College Reopening',
        startDate: '2025-07-07',
        endDate: '2025-07-21',
        displayDateRange: '07 Jul - 21 Jul 2025',
        applicableYears: ['2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Odd Semester',
        description: 'Commencement of ECE lectures and RF/VLSI lab cycles.',
        isImportantMilestone: true,
        status: 'Completed'
      },
      {
        id: 'ece-cal-2',
        departmentId: 'dept-ece',
        title: 'Odd Semester CAT - 1 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-09-08',
        endDate: '2025-09-15',
        displayDateRange: '08 Sep - 15 Sep 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'First continuous assessment test.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'ece-cal-3',
        departmentId: 'dept-ece',
        title: 'Odd Semester CAT - 2 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-11-03',
        endDate: '2025-11-10',
        displayDateRange: '03 Nov - 10 Nov 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Second continuous assessment test.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'ece-cal-4',
        departmentId: 'dept-ece',
        title: 'COE End Semester University Theory Examinations',
        category: 'End Semester Examination',
        startDate: '2025-11-27',
        endDate: '2025-12-18',
        displayDateRange: '27 Nov - 18 Dec 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Centralized semester examinations.',
        isImportantMilestone: true,
        status: 'Upcoming'
      }
    ],
    examinationCycles: [
      {
        examName: 'Odd Semester CAT - 1',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '08 September 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '22 September 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'Odd Semester CAT - 2',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '03 November 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '17 November 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'COE End Semester Theory Examinations',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '27 November 2025',
        hallTicketReleaseDate: '21 November 2025',
        resultsExpectedDate: '15 January 2026',
        mode: 'Offline Pen & Paper (COE Centralized)'
      }
    ]
  },
  'dept-eee': {
    departmentId: 'dept-eee',
    departmentName: 'Department of Electrical & Electronics Engineering',
    school: 'School of Electrical Sciences',
    academicYear: '2025 - 2026',
    officialCalendarSourceUrl: 'https://hindustanuniv.ac.in/academic-calendar/',
    coeNoticeNumber: 'HITS/COE/ACAD-CAL/2025-26/EEE-06',
    lastUpdated: 'August 2025',
    reopeningDates: [
      {
        yearLevel: '1st Year (Freshers)',
        oddSemesterReopening: '20 August 2025',
        evenSemesterReopening: '12 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Electrical Sciences Block EB-108',
        specialInstructions: 'EV powertrains and renewable microgrid lab introduction.'
      },
      {
        yearLevel: '2nd Year',
        oddSemesterReopening: '21 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'EB Block 1st Floor',
        specialInstructions: 'Electrical machines lab schedule distribution.'
      },
      {
        yearLevel: '3rd Year',
        oddSemesterReopening: '14 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'EB Block Room 112',
        specialInstructions: 'Power electronics inverter testbench training.'
      },
      {
        yearLevel: '4th Year (Final Year)',
        oddSemesterReopening: '07 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'EV Battery Dynamics Lab',
        specialInstructions: 'EV fast charging station capstone projects.'
      },
      {
        yearLevel: 'PG / Masters',
        oddSemesterReopening: '11 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:00 AM IST',
        venue: 'RTDS Simulation Lab',
        specialInstructions: 'M.Tech Power Electronics project reviews.'
      },
      {
        yearLevel: 'Doctoral (Ph.D)',
        oddSemesterReopening: '25 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:30 AM IST',
        venue: 'High Voltage Research Centre',
        specialInstructions: 'Doctoral committee evaluation.'
      }
    ],
    holidaysList: HITS_OFFICIAL_HOLIDAYS_MASTER,
    calendarItems: [
      {
        id: 'eee-cal-1',
        departmentId: 'dept-eee',
        title: 'College Reopening & Senior Class Commencement',
        category: 'College Reopening',
        startDate: '2025-07-07',
        endDate: '2025-07-21',
        displayDateRange: '07 Jul - 21 Jul 2025',
        applicableYears: ['2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Odd Semester',
        description: 'Commencement of regular EEE coursework and EV laboratory cycles.',
        isImportantMilestone: true,
        status: 'Completed'
      },
      {
        id: 'eee-cal-2',
        departmentId: 'dept-eee',
        title: 'Odd Semester CAT - 1 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-09-08',
        endDate: '2025-09-15',
        displayDateRange: '08 Sep - 15 Sep 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'First continuous assessment test.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'eee-cal-3',
        departmentId: 'dept-eee',
        title: 'Odd Semester CAT - 2 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-11-03',
        endDate: '2025-11-10',
        displayDateRange: '03 Nov - 10 Nov 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Second continuous assessment test.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'eee-cal-4',
        departmentId: 'dept-eee',
        title: 'COE End Semester University Theory Examinations',
        category: 'End Semester Examination',
        startDate: '2025-11-27',
        endDate: '2025-12-18',
        displayDateRange: '27 Nov - 18 Dec 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Centralized semester examinations.',
        isImportantMilestone: true,
        status: 'Upcoming'
      }
    ],
    examinationCycles: [
      {
        examName: 'Odd Semester CAT - 1',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '08 September 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '22 September 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'Odd Semester CAT - 2',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '03 November 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '17 November 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'COE End Semester Theory Examinations',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '27 November 2025',
        hallTicketReleaseDate: '21 November 2025',
        resultsExpectedDate: '15 January 2026',
        mode: 'Offline Pen & Paper (COE Centralized)'
      }
    ]
  },
  'dept-mech': {
    departmentId: 'dept-mech',
    departmentName: 'Department of Mechanical & Mechatronics Engineering',
    school: 'School of Mechanical Sciences',
    academicYear: '2025 - 2026',
    officialCalendarSourceUrl: 'https://hindustanuniv.ac.in/academic-calendar/',
    coeNoticeNumber: 'HITS/COE/ACAD-CAL/2025-26/MECH-07',
    lastUpdated: 'August 2025',
    reopeningDates: [
      {
        yearLevel: '1st Year (Freshers)',
        oddSemesterReopening: '20 August 2025',
        evenSemesterReopening: '12 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Mechanical Workshop Complex MW-102',
        specialInstructions: 'Safety gear, CAD SolidWorks installation, and workshop orientation.'
      },
      {
        yearLevel: '2nd Year',
        oddSemesterReopening: '21 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'MW Complex 1st Floor',
        specialInstructions: 'Precision machining & metallurgy lab allocations.'
      },
      {
        yearLevel: '3rd Year',
        oddSemesterReopening: '14 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Robotics & Automation Lab',
        specialInstructions: 'Fanuc 6-axis robot programming and PLC automation module start.'
      },
      {
        yearLevel: '4th Year (Final Year)',
        oddSemesterReopening: '07 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Additive 3D Printing Facility',
        specialInstructions: 'Major capstone design project kickoff and industry internship review.'
      },
      {
        yearLevel: 'PG / Masters',
        oddSemesterReopening: '11 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:00 AM IST',
        venue: 'Cobot Simulation Cell',
        specialInstructions: 'M.Tech Robotics thesis reviews.'
      },
      {
        yearLevel: 'Doctoral (Ph.D)',
        oddSemesterReopening: '25 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:30 AM IST',
        venue: 'Advanced Materials Research Centre',
        specialInstructions: 'Doctoral defense presentations.'
      }
    ],
    holidaysList: HITS_OFFICIAL_HOLIDAYS_MASTER,
    calendarItems: [
      {
        id: 'mech-cal-1',
        departmentId: 'dept-mech',
        title: 'College Reopening & Senior Class Commencement',
        category: 'College Reopening',
        startDate: '2025-07-07',
        endDate: '2025-07-21',
        displayDateRange: '07 Jul - 21 Jul 2025',
        applicableYears: ['2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Odd Semester',
        description: 'Commencement of mechanical engineering, CAD/CAM, and mechatronics lab cycles.',
        isImportantMilestone: true,
        status: 'Completed'
      },
      {
        id: 'mech-cal-2',
        departmentId: 'dept-mech',
        title: 'Odd Semester CAT - 1 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-09-08',
        endDate: '2025-09-15',
        displayDateRange: '08 Sep - 15 Sep 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'First continuous assessment test.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'mech-cal-3',
        departmentId: 'dept-mech',
        title: 'Odd Semester CAT - 2 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-11-03',
        endDate: '2025-11-10',
        displayDateRange: '03 Nov - 10 Nov 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Second continuous assessment test.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'mech-cal-4',
        departmentId: 'dept-mech',
        title: 'COE End Semester University Theory Examinations',
        category: 'End Semester Examination',
        startDate: '2025-11-27',
        endDate: '2025-12-18',
        displayDateRange: '27 Nov - 18 Dec 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Centralized semester examinations.',
        isImportantMilestone: true,
        status: 'Upcoming'
      }
    ],
    examinationCycles: [
      {
        examName: 'Odd Semester CAT - 1',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '08 September 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '22 September 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'Odd Semester CAT - 2',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '03 November 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '17 November 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'COE End Semester Theory Examinations',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '27 November 2025',
        hallTicketReleaseDate: '21 November 2025',
        resultsExpectedDate: '15 January 2026',
        mode: 'Offline Pen & Paper (COE Centralized)'
      }
    ]
  },
  'dept-auto': {
    departmentId: 'dept-auto',
    departmentName: 'Department of Automobile Engineering',
    school: 'School of Mechanical Sciences',
    academicYear: '2025 - 2026',
    officialCalendarSourceUrl: 'https://hindustanuniv.ac.in/academic-calendar/',
    coeNoticeNumber: 'HITS/COE/ACAD-CAL/2025-26/AUTO-08',
    lastUpdated: 'August 2025',
    reopeningDates: [
      {
        yearLevel: '1st Year (Freshers)',
        oddSemesterReopening: '20 August 2025',
        evenSemesterReopening: '12 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Automotive Centre of Excellence ACE-101',
        specialInstructions: 'Formula Student & BAJA motorsport workshop orientation.'
      },
      {
        yearLevel: '2nd Year',
        oddSemesterReopening: '21 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'ACE Complex Ground Floor',
        specialInstructions: 'Chassis dyno and engine testing lab schedule distribution.'
      },
      {
        yearLevel: '3rd Year',
        oddSemesterReopening: '14 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'ACE Complex Room 104',
        specialInstructions: 'ADAS calibration & EV powertrain lab allocations.'
      },
      {
        yearLevel: '4th Year (Final Year)',
        oddSemesterReopening: '07 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Formula Racing Workshop Bay',
        specialInstructions: 'Electric vehicle chassis design capstone project.'
      },
      {
        yearLevel: 'PG / Masters',
        oddSemesterReopening: '11 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:00 AM IST',
        venue: 'NVH Acoustic Chamber',
        specialInstructions: 'M.Tech Automobile thesis review.'
      },
      {
        yearLevel: 'Doctoral (Ph.D)',
        oddSemesterReopening: '25 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:30 AM IST',
        venue: 'Hydrogen & Alternative Fuel Testing Facility',
        specialInstructions: 'Doctoral research presentations.'
      }
    ],
    holidaysList: HITS_OFFICIAL_HOLIDAYS_MASTER,
    calendarItems: [
      {
        id: 'auto-cal-1',
        departmentId: 'dept-auto',
        title: 'College Reopening & Senior Class Commencement',
        category: 'College Reopening',
        startDate: '2025-07-07',
        endDate: '2025-07-21',
        displayDateRange: '07 Jul - 21 Jul 2025',
        applicableYears: ['2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Odd Semester',
        description: 'Commencement of Automobile engineering lectures and chassis dynamometer sessions.',
        isImportantMilestone: true,
        status: 'Completed'
      },
      {
        id: 'auto-cal-2',
        departmentId: 'dept-auto',
        title: 'Odd Semester CAT - 1 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-09-08',
        endDate: '2025-09-15',
        displayDateRange: '08 Sep - 15 Sep 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'First continuous assessment test.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'auto-cal-3',
        departmentId: 'dept-auto',
        title: 'Odd Semester CAT - 2 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-11-03',
        endDate: '2025-11-10',
        displayDateRange: '03 Nov - 10 Nov 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Second continuous assessment test.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'auto-cal-4',
        departmentId: 'dept-auto',
        title: 'COE End Semester University Theory Examinations',
        category: 'End Semester Examination',
        startDate: '2025-11-27',
        endDate: '2025-12-18',
        displayDateRange: '27 Nov - 18 Dec 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Centralized semester examinations.',
        isImportantMilestone: true,
        status: 'Upcoming'
      }
    ],
    examinationCycles: [
      {
        examName: 'Odd Semester CAT - 1',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '08 September 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '22 September 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'Odd Semester CAT - 2',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '03 November 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '17 November 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'COE End Semester Theory Examinations',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '27 November 2025',
        hallTicketReleaseDate: '21 November 2025',
        resultsExpectedDate: '15 January 2026',
        mode: 'Offline Pen & Paper (COE Centralized)'
      }
    ]
  },
  'dept-civil': {
    departmentId: 'dept-civil',
    departmentName: 'Department of Civil Engineering',
    school: 'School of Infrastructure',
    academicYear: '2025 - 2026',
    officialCalendarSourceUrl: 'https://hindustanuniv.ac.in/academic-calendar/',
    coeNoticeNumber: 'HITS/COE/ACAD-CAL/2025-26/CIVIL-09',
    lastUpdated: 'August 2025',
    reopeningDates: [
      {
        yearLevel: '1st Year (Freshers)',
        oddSemesterReopening: '20 August 2025',
        evenSemesterReopening: '12 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Civil Engineering Block CB-201',
        specialInstructions: 'Surveying camp introduction and geotechnical laboratory safety.'
      },
      {
        yearLevel: '2nd Year',
        oddSemesterReopening: '21 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'CB Block 2nd Floor',
        specialInstructions: 'Strength of materials & concrete lab schedule distribution.'
      },
      {
        yearLevel: '3rd Year',
        oddSemesterReopening: '14 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'CB Block Room 205',
        specialInstructions: 'GIS mapping & structural analysis software training.'
      },
      {
        yearLevel: '4th Year (Final Year)',
        oddSemesterReopening: '07 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Structural Health Monitoring Lab',
        specialInstructions: 'Smart city infrastructure and earthquake resistant design capstone project.'
      },
      {
        yearLevel: 'PG / Masters',
        oddSemesterReopening: '11 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:00 AM IST',
        venue: 'Advanced Concrete Tech Lab',
        specialInstructions: 'M.Tech Structural Engineering thesis review.'
      },
      {
        yearLevel: 'Doctoral (Ph.D)',
        oddSemesterReopening: '25 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:30 AM IST',
        venue: 'Doctoral Infrastructure Centre',
        specialInstructions: 'Doctoral research presentations.'
      }
    ],
    holidaysList: HITS_OFFICIAL_HOLIDAYS_MASTER,
    calendarItems: [
      {
        id: 'civil-cal-1',
        departmentId: 'dept-civil',
        title: 'College Reopening & Senior Class Commencement',
        category: 'College Reopening',
        startDate: '2025-07-07',
        endDate: '2025-07-21',
        displayDateRange: '07 Jul - 21 Jul 2025',
        applicableYears: ['2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Odd Semester',
        description: 'Commencement of structural engineering lectures and soil mechanics lab cycles.',
        isImportantMilestone: true,
        status: 'Completed'
      },
      {
        id: 'civil-cal-2',
        departmentId: 'dept-civil',
        title: 'Odd Semester CAT - 1 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-09-08',
        endDate: '2025-09-15',
        displayDateRange: '08 Sep - 15 Sep 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'First continuous assessment test.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'civil-cal-3',
        departmentId: 'dept-civil',
        title: 'Odd Semester CAT - 2 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-11-03',
        endDate: '2025-11-10',
        displayDateRange: '03 Nov - 10 Nov 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Second continuous assessment test.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'civil-cal-4',
        departmentId: 'dept-civil',
        title: 'COE End Semester University Theory Examinations',
        category: 'End Semester Examination',
        startDate: '2025-11-27',
        endDate: '2025-12-18',
        displayDateRange: '27 Nov - 18 Dec 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Centralized semester examinations.',
        isImportantMilestone: true,
        status: 'Upcoming'
      }
    ],
    examinationCycles: [
      {
        examName: 'Odd Semester CAT - 1',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '08 September 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '22 September 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'Odd Semester CAT - 2',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '03 November 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '17 November 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'COE End Semester Theory Examinations',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '27 November 2025',
        hallTicketReleaseDate: '21 November 2025',
        resultsExpectedDate: '15 January 2026',
        mode: 'Offline Pen & Paper (COE Centralized)'
      }
    ]
  },
  'dept-arch': {
    departmentId: 'dept-arch',
    departmentName: 'Hindustan School of Planning, Architecture & Design (SPAD)',
    school: 'School of Planning, Architecture & Design',
    academicYear: '2025 - 2026',
    officialCalendarSourceUrl: 'https://hindustanuniv.ac.in/academic-calendar/',
    coeNoticeNumber: 'HITS/COE/ACAD-CAL/2025-26/SPAD-10',
    lastUpdated: 'August 2025',
    reopeningDates: [
      {
        yearLevel: '1st Year (Freshers)',
        oddSemesterReopening: '20 August 2025 (Foundation Studio Induction)',
        evenSemesterReopening: '12 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'SPAD Studio Quadrangle (Room SPAD-104)',
        specialInstructions: 'Drafting kit issuance, model making workshop safety, and CoA curriculum guidelines review.'
      },
      {
        yearLevel: '2nd Year',
        oddSemesterReopening: '21 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'SPAD Drafting Studios 2nd Floor',
        specialInstructions: 'Architectural Design Studio III brief release and site visit schedule.'
      },
      {
        yearLevel: '3rd Year',
        oddSemesterReopening: '14 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'BIM & Parametric Modeling Suite',
        specialInstructions: 'Urban housing studio and climate-responsive building design submissions.'
      },
      {
        yearLevel: '4th Year (Final Year)',
        oddSemesterReopening: '07 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'SPAD Senior Design Atelier',
        specialInstructions: 'Practical training (Architectural Internship) logbook review and B.Arch Thesis topic approval.'
      },
      {
        yearLevel: 'PG / Masters',
        oddSemesterReopening: '11 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:00 AM IST',
        venue: 'Urban GIS & Climatology Lab',
        specialInstructions: 'M.Arch Sustainable Architecture thesis studio defense.'
      },
      {
        yearLevel: 'Doctoral (Ph.D)',
        oddSemesterReopening: '25 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:30 AM IST',
        venue: 'Doctoral Design Atelier',
        specialInstructions: 'Doctoral research jury defense.'
      }
    ],
    holidaysList: HITS_OFFICIAL_HOLIDAYS_MASTER,
    calendarItems: [
      {
        id: 'arch-cal-1',
        departmentId: 'dept-arch',
        title: 'SPAD Senior Architectural Studios Reopening',
        category: 'College Reopening',
        startDate: '2025-07-07',
        endDate: '2025-07-21',
        displayDateRange: '07 Jul - 21 Jul 2025',
        applicableYears: ['2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Odd Semester',
        description: 'Design studio briefs, material library inductions, and site visit schedules begin.',
        isImportantMilestone: true,
        status: 'Completed',
        venueOrPlatform: 'SPAD Quadrangle'
      },
      {
        id: 'arch-cal-2',
        departmentId: 'dept-arch',
        title: 'Architectural Design Studio Interim Jury 1 (Internal Review)',
        category: 'Lab Practical / Jury Viva',
        startDate: '2025-09-15',
        endDate: '2025-09-20',
        displayDateRange: '15 Sep - 20 Sep 2025',
        applicableYears: ['1st Year (Freshers)', '2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Odd Semester',
        description: 'Concept drawings, study models, and site analysis presentations evaluated by internal jury.',
        isImportantMilestone: true,
        status: 'Upcoming',
        venueOrPlatform: 'SPAD Design Studios'
      },
      {
        id: 'arch-cal-3',
        departmentId: 'dept-arch',
        title: 'Continuous Assessment Test (Theory Papers: History & Structures)',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-10-06',
        endDate: '2025-10-10',
        displayDateRange: '06 Oct - 10 Oct 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Building materials, structures, and architectural history written tests.',
        status: 'Upcoming',
        venueOrPlatform: 'SPAD Lecture Halls'
      },
      {
        id: 'arch-cal-4',
        departmentId: 'dept-arch',
        title: 'External Viva-Voce & Final Architectural Portfolio Defense (CoA Aligned)',
        category: 'Lab Practical / Jury Viva',
        startDate: '2025-11-17',
        endDate: '2025-11-22',
        displayDateRange: '17 Nov - 22 Nov 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Council of Architecture (CoA) external practicing architects panel review of studio projects and portfolios.',
        isImportantMilestone: true,
        status: 'Upcoming',
        venueOrPlatform: 'SPAD Exhibition Hall'
      },
      {
        id: 'arch-cal-5',
        departmentId: 'dept-arch',
        title: 'COE B.Arch / B.Des End Semester Theory University Examinations',
        category: 'End Semester Examination',
        startDate: '2025-11-27',
        endDate: '2025-12-15',
        displayDateRange: '27 Nov - 15 Dec 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Centralized university theory examinations for architectural structures and environmental services.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'arch-cal-6',
        departmentId: 'dept-arch',
        title: 'Even Semester Design Studios Reopening',
        category: 'College Reopening',
        startDate: '2026-01-05',
        displayDateRange: '05 January 2026',
        applicableYears: ['All Years'],
        semester: 'Even Semester',
        description: 'Even semester architectural studio commencement and NASA convention preparations.',
        isImportantMilestone: true,
        status: 'Upcoming'
      }
    ],
    examinationCycles: [
      {
        examName: 'Studio Design Interim Jury Review',
        semester: 'Odd Semester',
        applicableYears: 'B.Arch (Years 1 to 5) & B.Des',
        commencementDate: '15 September 2025',
        hallTicketReleaseDate: 'Not Applicable (Studio Based)',
        resultsExpectedDate: '26 September 2025',
        mode: 'Design Studio Jury'
      },
      {
        examName: 'External CoA Architectural Jury Viva-Voce',
        semester: 'Odd Semester',
        applicableYears: 'All B.Arch & M.Arch Students',
        commencementDate: '17 November 2025',
        hallTicketReleaseDate: '12 November 2025',
        resultsExpectedDate: '15 January 2026',
        mode: 'Design Studio Jury'
      },
      {
        examName: 'COE Theory University Examinations',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '27 November 2025',
        hallTicketReleaseDate: '21 November 2025',
        resultsExpectedDate: '15 January 2026',
        mode: 'Offline Pen & Paper (COE Centralized)'
      }
    ]
  },
  'dept-mgmt': {
    departmentId: 'dept-mgmt',
    departmentName: 'School of Management (SOM)',
    school: 'Faculty of Management & Commerce',
    academicYear: '2025 - 2026',
    officialCalendarSourceUrl: 'https://hindustanuniv.ac.in/academic-calendar/',
    coeNoticeNumber: 'HITS/COE/ACAD-CAL/2025-26/SOM-11',
    lastUpdated: 'August 2025',
    reopeningDates: [
      {
        yearLevel: '1st Year (Freshers)',
        oddSemesterReopening: '18 August 2025 (MBA & BBA Management Induction)',
        evenSemesterReopening: '12 January 2026',
        reportingTime: '08:45 AM IST',
        venue: 'Founder’s Memorial Block FMB-112',
        specialInstructions: 'Bloomberg terminal account activation and Harvard Business School case study pack distribution.'
      },
      {
        yearLevel: '2nd Year',
        oddSemesterReopening: '14 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:45 AM IST',
        venue: 'FMB Block 1st Floor Classrooms',
        specialInstructions: 'BBA & B.Com elective specialization finalization.'
      },
      {
        yearLevel: '3rd Year',
        oddSemesterReopening: '07 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:45 AM IST',
        venue: 'FMB Block 1st Floor',
        specialInstructions: 'Aviation logistics & FinTech project review.'
      },
      {
        yearLevel: 'PG / Masters',
        oddSemesterReopening: '14 July 2025 (MBA 2nd Year) / 18 August 2025 (MBA 1st Year)',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '09:00 AM IST',
        venue: 'Corporate Boardroom Simulation Suite',
        specialInstructions: 'Summer Internship Project (SIP) corporate viva defense and executive leadership track.'
      },
      {
        yearLevel: 'Doctoral (Ph.D)',
        oddSemesterReopening: '25 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:30 AM IST',
        venue: 'Management Research Scholar Hub',
        specialInstructions: 'Ph.D doctoral committee progress evaluation.'
      }
    ],
    holidaysList: HITS_OFFICIAL_HOLIDAYS_MASTER,
    calendarItems: [
      {
        id: 'mgmt-cal-1',
        departmentId: 'dept-mgmt',
        title: 'MBA & Undergraduate Senior Batches Reopening',
        category: 'College Reopening',
        startDate: '2025-07-07',
        endDate: '2025-07-14',
        displayDateRange: '07 Jul - 14 Jul 2025',
        applicableYears: ['2nd Year', '3rd Year', 'PG / Masters'],
        semester: 'Odd Semester',
        description: 'Corporate finance, aviation logistics, and marketing analytics courses begin.',
        isImportantMilestone: true,
        status: 'Completed',
        venueOrPlatform: 'Founder’s Memorial Block'
      },
      {
        id: 'mgmt-cal-2',
        departmentId: 'dept-mgmt',
        title: 'MBA Summer Internship Project (SIP) Corporate Viva',
        category: 'Lab Practical / Jury Viva',
        startDate: '2025-08-04',
        endDate: '2025-08-08',
        displayDateRange: '04 Aug - 08 Aug 2025',
        applicableYears: ['PG / Masters'],
        semester: 'Odd Semester',
        description: 'Defense of 8-week corporate industry internship in top MNCs with external panel.',
        isImportantMilestone: true,
        status: 'Completed',
        venueOrPlatform: 'Corporate Boardroom Suite'
      },
      {
        id: 'mgmt-cal-3',
        departmentId: 'dept-mgmt',
        title: 'Mid-Term Continuous Assessment Tests (CAT - 1)',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-09-08',
        endDate: '2025-09-15',
        displayDateRange: '08 Sep - 15 Sep 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'First continuous assessment test covering business analytics and core management subjects.',
        status: 'Upcoming'
      },
      {
        id: 'mgmt-cal-4',
        departmentId: 'dept-mgmt',
        title: 'CAT - 2 & Case Study Hackathon Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-11-03',
        endDate: '2025-11-10',
        displayDateRange: '03 Nov - 10 Nov 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Second internal assessment prior to university finals.',
        status: 'Upcoming'
      },
      {
        id: 'mgmt-cal-5',
        departmentId: 'dept-mgmt',
        title: 'COE End Semester University Examinations (MBA, BBA, B.Com)',
        category: 'End Semester Examination',
        startDate: '2025-11-27',
        endDate: '2025-12-16',
        displayDateRange: '27 Nov - 16 Dec 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Centralized semester examinations.',
        isImportantMilestone: true,
        status: 'Upcoming'
      }
    ],
    examinationCycles: [
      {
        examName: 'Mid-Term CAT - 1 Examinations',
        semester: 'Odd Semester',
        applicableYears: 'BBA, B.Com, MBA',
        commencementDate: '08 September 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '22 September 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'COE End Semester Management Examinations',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '27 November 2025',
        hallTicketReleaseDate: '21 November 2025',
        resultsExpectedDate: '15 January 2026',
        mode: 'Offline Pen & Paper (COE Centralized)'
      }
    ]
  },
  'dept-law': {
    departmentId: 'dept-law',
    departmentName: 'Hindustan School of Law (SOL)',
    school: 'Faculty of Law & Jurisprudence',
    academicYear: '2025 - 2026',
    officialCalendarSourceUrl: 'https://hindustanuniv.ac.in/academic-calendar/',
    coeNoticeNumber: 'HITS/COE/ACAD-CAL/2025-26/SOL-12',
    lastUpdated: 'August 2025',
    reopeningDates: [
      {
        yearLevel: '1st Year (Freshers)',
        oddSemesterReopening: '20 August 2025 (Law Induction & Moot Court Protocol)',
        evenSemesterReopening: '12 January 2026',
        reportingTime: '08:45 AM IST',
        venue: 'School of Law Justice Block SOL-201',
        specialInstructions: 'Bar Council of India compliance briefing, Manupatra / SCC Online digital law library credentials setup.'
      },
      {
        yearLevel: '2nd Year',
        oddSemesterReopening: '21 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:45 AM IST',
        venue: 'SOL Justice Block 2nd Floor',
        specialInstructions: 'Law of Contracts & Criminal Jurisprudence moot court briefs.'
      },
      {
        yearLevel: '3rd Year',
        oddSemesterReopening: '14 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:45 AM IST',
        venue: 'SOL Moot Court Hall',
        specialInstructions: 'Constitutional Law case presentations and legal aid outreach scheduling.'
      },
      {
        yearLevel: '4th Year (Final Year)',
        oddSemesterReopening: '07 July 2025 (4th & 5th Year Integrated Law)',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:45 AM IST',
        venue: 'Moot Court Hall & ADR Chamber',
        specialInstructions: 'High Court & Supreme Court advocate chamber internship reporting and Legal Drafting clinic.'
      },
      {
        yearLevel: 'PG / Masters',
        oddSemesterReopening: '11 August 2025 (LL.M 1-Year Program)',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:00 AM IST',
        venue: 'Postgraduate Legal Research Centre',
        specialInstructions: 'LL.M Corporate & Cyber Law dissertation proposal review.'
      },
      {
        yearLevel: 'Doctoral (Ph.D)',
        oddSemesterReopening: '25 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:30 AM IST',
        venue: 'School of Law Research Pods',
        specialInstructions: 'Doctoral committee dissertation review.'
      }
    ],
    holidaysList: HITS_OFFICIAL_HOLIDAYS_MASTER,
    calendarItems: [
      {
        id: 'law-cal-1',
        departmentId: 'dept-law',
        title: 'School of Law Senior Batches Reopening',
        category: 'College Reopening',
        startDate: '2025-07-07',
        endDate: '2025-07-21',
        displayDateRange: '07 Jul - 21 Jul 2025',
        applicableYears: ['2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Odd Semester',
        description: 'Commencement of integrated B.A. LL.B, B.B.A. LL.B, and 3-Year LL.B coursework.',
        isImportantMilestone: true,
        status: 'Completed',
        venueOrPlatform: 'School of Law Justice Block'
      },
      {
        id: 'law-cal-2',
        departmentId: 'dept-law',
        title: 'Intra-University Moot Court Competition (Preliminary Rounds)',
        category: 'Special Academic Event',
        startDate: '2025-08-28',
        endDate: '2025-08-30',
        displayDateRange: '28 Aug - 30 Aug 2025',
        applicableYears: ['2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Odd Semester',
        description: 'Simulated High Court trial arguments judged by sitting and retired judges.',
        isImportantMilestone: true,
        status: 'Completed',
        venueOrPlatform: 'High-Tech Moot Court Hall'
      },
      {
        id: 'law-cal-3',
        departmentId: 'dept-law',
        title: 'Continuous Assessment Tests (CAT - 1)',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-09-08',
        endDate: '2025-09-15',
        displayDateRange: '08 Sep - 15 Sep 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'First continuous assessment covering constitutional law, torts, and criminal law.',
        status: 'Upcoming'
      },
      {
        id: 'law-cal-4',
        departmentId: 'dept-law',
        title: 'Clinical Legal Education Practical Viva & Internship Review (BCI Aligned)',
        category: 'Lab Practical / Jury Viva',
        startDate: '2025-11-17',
        endDate: '2025-11-21',
        displayDateRange: '17 Nov - 21 Nov 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Bar Council of India compliance evaluation of legal drafting diaries and court observation logs.',
        isImportantMilestone: true,
        status: 'Upcoming',
        venueOrPlatform: 'SOL Justice Block'
      },
      {
        id: 'law-cal-5',
        departmentId: 'dept-law',
        title: 'COE End Semester Law University Examinations',
        category: 'End Semester Examination',
        startDate: '2025-11-27',
        endDate: '2025-12-18',
        displayDateRange: '27 Nov - 18 Dec 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Centralized semester examinations.',
        isImportantMilestone: true,
        status: 'Upcoming'
      }
    ],
    examinationCycles: [
      {
        examName: 'Odd Semester CAT - 1 Assessment',
        semester: 'Odd Semester',
        applicableYears: 'B.A. LL.B, B.B.A. LL.B, LL.M',
        commencementDate: '08 September 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '22 September 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'Bar Council Practical Legal Clinical Viva',
        semester: 'Odd Semester',
        applicableYears: 'All Law Batches',
        commencementDate: '17 November 2025',
        hallTicketReleaseDate: '12 November 2025',
        resultsExpectedDate: '15 January 2026',
        mode: 'Design Studio Jury'
      },
      {
        examName: 'COE End Semester Law University Examinations',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '27 November 2025',
        hallTicketReleaseDate: '21 November 2025',
        resultsExpectedDate: '15 January 2026',
        mode: 'Offline Pen & Paper (COE Centralized)'
      }
    ]
  },
  'dept-biotech': {
    departmentId: 'dept-biotech',
    departmentName: 'Department of Biotechnology & Chemical Sciences',
    school: 'School of Science & Humanities',
    academicYear: '2025 - 2026',
    officialCalendarSourceUrl: 'https://hindustanuniv.ac.in/academic-calendar/',
    coeNoticeNumber: 'HITS/COE/ACAD-CAL/2025-26/BIOTECH-13',
    lastUpdated: 'August 2025',
    reopeningDates: [
      {
        yearLevel: '1st Year (Freshers)',
        oddSemesterReopening: '20 August 2025',
        evenSemesterReopening: '12 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Science & Bio-Research Block SB-304',
        specialInstructions: 'Cleanroom biosafety Level 2 training, molecular diagnostics lab apron issuance.'
      },
      {
        yearLevel: '2nd Year',
        oddSemesterReopening: '21 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'SB Block 3rd Floor',
        specialInstructions: 'Biochemistry and microbiology lab schedule distribution.'
      },
      {
        yearLevel: '3rd Year',
        oddSemesterReopening: '14 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Bioreactor & Fermentation Lab',
        specialInstructions: 'Industrial bioprocess & genetic engineering lab allocations.'
      },
      {
        yearLevel: '4th Year (Final Year)',
        oddSemesterReopening: '07 July 2025',
        evenSemesterReopening: '05 January 2026',
        reportingTime: '08:30 AM IST',
        venue: 'Molecular Biology Research Suite',
        specialInstructions: 'Nanomedicine & CRISPR therapeutics capstone research projects.'
      },
      {
        yearLevel: 'PG / Masters',
        oddSemesterReopening: '11 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:00 AM IST',
        venue: 'Cell Culture & Biomanufacturing Lab',
        specialInstructions: 'M.Tech Biotechnology thesis reviews.'
      },
      {
        yearLevel: 'Doctoral (Ph.D)',
        oddSemesterReopening: '25 August 2025',
        evenSemesterReopening: '19 January 2026',
        reportingTime: '09:30 AM IST',
        venue: 'Advanced Genomics Cleanroom',
        specialInstructions: 'Ph.D doctoral committee evaluation.'
      }
    ],
    holidaysList: HITS_OFFICIAL_HOLIDAYS_MASTER,
    calendarItems: [
      {
        id: 'bio-cal-1',
        departmentId: 'dept-biotech',
        title: 'College Reopening & Senior Class Commencement',
        category: 'College Reopening',
        startDate: '2025-07-07',
        endDate: '2025-07-21',
        displayDateRange: '07 Jul - 21 Jul 2025',
        applicableYears: ['2nd Year', '3rd Year', '4th Year (Final Year)'],
        semester: 'Odd Semester',
        description: 'Commencement of regular biotechnology lectures and bioreactor experiments.',
        isImportantMilestone: true,
        status: 'Completed'
      },
      {
        id: 'bio-cal-2',
        departmentId: 'dept-biotech',
        title: 'Odd Semester CAT - 1 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-09-08',
        endDate: '2025-09-15',
        displayDateRange: '08 Sep - 15 Sep 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'First continuous assessment test.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'bio-cal-3',
        departmentId: 'dept-biotech',
        title: 'Odd Semester CAT - 2 Examinations',
        category: 'Internal Assessment (CAT)',
        startDate: '2025-11-03',
        endDate: '2025-11-10',
        displayDateRange: '03 Nov - 10 Nov 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Second continuous assessment test.',
        isImportantMilestone: true,
        status: 'Upcoming'
      },
      {
        id: 'bio-cal-4',
        departmentId: 'dept-biotech',
        title: 'COE End Semester University Theory Examinations',
        category: 'End Semester Examination',
        startDate: '2025-11-27',
        endDate: '2025-12-18',
        displayDateRange: '27 Nov - 18 Dec 2025',
        applicableYears: ['All Years'],
        semester: 'Odd Semester',
        description: 'Centralized semester examinations.',
        isImportantMilestone: true,
        status: 'Upcoming'
      }
    ],
    examinationCycles: [
      {
        examName: 'Odd Semester CAT - 1',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '08 September 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '22 September 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'Odd Semester CAT - 2',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '03 November 2025',
        hallTicketReleaseDate: 'Not Applicable',
        resultsExpectedDate: '17 November 2025',
        mode: 'Offline Pen & Paper (COE Centralized)'
      },
      {
        examName: 'COE End Semester Theory Examinations',
        semester: 'Odd Semester',
        applicableYears: 'All Years',
        commencementDate: '27 November 2025',
        hallTicketReleaseDate: '21 November 2025',
        resultsExpectedDate: '15 January 2026',
        mode: 'Offline Pen & Paper (COE Centralized)'
      }
    ]
  }
};

// Helper getter
export const getDepartmentAcademicCalendar = (departmentId: string): DepartmentAcademicCalendarData => {
  if (HITS_DEPARTMENT_CALENDARS[departmentId]) {
    return HITS_DEPARTMENT_CALENDARS[departmentId];
  }
  // Default to CSE fallback if ID not found
  return HITS_DEPARTMENT_CALENDARS['dept-cse'];
};
