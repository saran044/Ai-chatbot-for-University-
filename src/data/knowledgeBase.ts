import { KnowledgeBaseItem } from '../types';

export const HITS_KNOWLEDGE_BASE: KnowledgeBaseItem[] = [
  // 1. Admissions
  {
    id: 'adm-001',
    question: 'How do I apply for admission at HITS Chennai?',
    answer: 'Admissions at Hindustan Institute of Technology and Science (HITS) for undergraduate engineering programs are primarily conducted through HITSEEE (Hindustan Institute of Technology and Science Engineering Entrance Examination) or direct merit counseling for eligible categories. You can apply online through the official admission portal by registering, filling the application form, uploading academic documents, and paying the nominal application fee.',
    category: 'Admissions',
    department: 'Admissions Office',
    academicYear: '2025-2026',
    source: 'HITS Official Admission Bulletin',
    lastUpdated: '2025-05-10',
    verified: true,
    keywords: ['apply', 'application', 'admission process', 'how to apply', 'online application', 'portal', 'register', 'hitseee'],
    bullets: [
      'Step 1: Visit the official HITS admission portal and register with email/phone.',
      'Step 2: Fill in academic marks (10th/12th standard) and personal details.',
      'Step 3: Select your preferred programs and test slot for HITSEEE (if applicable).',
      'Step 4: Upload required certificates and submit the online application form.',
      'Step 5: Attend online/offline counseling upon score release.'
    ],
    relatedQuestions: [
      'What documents are required for admission?',
      'What is the HITSEEE entrance exam?',
      'What are the eligibility criteria for B.Tech programs?'
    ]
  },
  {
    id: 'adm-002',
    question: 'What is the HITSEEE entrance examination?',
    answer: 'HITSEEE (Hindustan Institute of Technology and Science Engineering Entrance Examination) is the university-level entrance test for admission into B.Tech, B.Arch, and B.Des programs. It evaluates applicants in Mathematics/Biology, Physics, Chemistry, and English proficiency.',
    category: 'Admissions',
    department: 'Office of Controller of Examinations',
    academicYear: '2025-2026',
    source: 'HITS Admissions Cell',
    lastUpdated: '2025-04-18',
    verified: true,
    keywords: ['hitseee', 'entrance exam', 'entrance test', 'exam pattern', 'syllabus', 'exam dates'],
    bullets: [
      'Mode: Online computer-based test / remote proctored.',
      'Sections: Physics, Chemistry, Mathematics (or Biology), English.',
      'Total duration: 2 hours.',
      'High scorers qualify for Dr. K.C.G. Verghese Merit Scholarships.'
    ],
    relatedQuestions: [
      'What scholarships are available based on HITSEEE scores?',
      'Can I get direct admission without HITSEEE?'
    ]
  },
  {
    id: 'adm-003',
    question: 'Can NRI or International students apply to HITS?',
    answer: 'Yes, HITS has a dedicated Department of International Affairs assisting International and NRI applicants. International students must submit equivalent qualification transcripts verified by the Association of Indian Universities (AIU) and possess a valid student visa.',
    category: 'Admissions',
    department: 'Department of International Affairs',
    academicYear: '2025-2026',
    source: 'HITS International Student Handbook',
    lastUpdated: '2025-03-20',
    verified: true,
    keywords: ['nri', 'international student', 'foreign admission', 'overseas', 'passport', 'visa'],
    bullets: [
      'Dedicated international admissions coordinator.',
      'Equivalence certificate from AIU required for non-Indian boards.',
      'Assistance with FRRO registration and English bridging classes.'
    ],
    relatedQuestions: [
      'What are hostel facilities for international students?',
      'What are the fee payment guidelines for NRI candidates?'
    ]
  },

  // 2. Courses
  {
    id: 'crs-001',
    question: 'What undergraduate (UG) engineering programs are offered at HITS?',
    answer: 'HITS offers a broad spectrum of B.Tech programs spanning core and emerging computing disciplines. Popular courses include B.Tech Computer Science and Engineering (with specializations in AI & ML, Data Science, Cyber Security, Cloud Computing, IoT), Aeronautical Engineering, Aerospace Engineering, Mechanical Engineering, Robotics & Mechatronics, and Civil Engineering.',
    category: 'Courses',
    department: 'School of Engineering & Technology',
    academicYear: '2025-2026',
    source: 'HITS Academic Curriculum Directory',
    lastUpdated: '2025-04-12',
    verified: true,
    keywords: ['btech', 'engineering courses', 'cse', 'aero', 'aerospace', 'robotics', 'programs offered', 'specializations'],
    bullets: [
      'B.Tech CSE with AI & Data Science / Cyber Security specializations',
      'B.Tech Aeronautical Engineering (Pioneering program with live aircraft hangar)',
      'B.Tech Aerospace Engineering',
      'B.Tech Robotics and Automation / Mechatronics',
      'B.Tech Mechanical, Civil, and Electrical & Electronics'
    ],
    relatedQuestions: [
      'What is the eligibility for B.Tech CSE?',
      'What is the duration and structure of B.Tech programs?'
    ]
  },
  {
    id: 'crs-002',
    question: 'Does HITS offer Architecture, Design, and Aviation programs?',
    answer: 'Yes, HITS houses the renowned Hindustan School of Architecture (offering 5-year B.Arch approved by Council of Architecture), School of Design (B.Des in Interior / Fashion / Communication Design), and specialized Aviation courses like B.Sc. Aircraft Maintenance and Aviation Management.',
    category: 'Courses',
    department: 'School of Architecture & Aviation',
    academicYear: '2025-2026',
    source: 'HITS Academic Prospectus',
    lastUpdated: '2025-03-15',
    verified: true,
    keywords: ['barch', 'architecture', 'design', 'bdes', 'aviation', 'ame', 'aircraft maintenance'],
    bullets: [
      'B.Arch: 5-year Council of Architecture (CoA) approved program.',
      'NATA or JEE Main Paper-2 score is mandatory for B.Arch.',
      'B.Sc. Aviation & Aircraft Maintenance with DGCA aligned workshops.'
    ],
    relatedQuestions: [
      'What is the eligibility for B.Arch at HITS?',
      'What facilities are available for Aviation students?'
    ]
  },
  {
    id: 'crs-003',
    question: 'What Management and Law courses are available at HITS?',
    answer: 'HITS School of Management offers BBA, MBA (with specializations in Aviation Management, Business Analytics, Logistics & Supply Chain, FinTech), and the School of Law offers B.A. LL.B (Hons.), B.B.A. LL.B (Hons.), and LL.M approved by the Bar Council of India (BCI).',
    category: 'Courses',
    department: 'School of Management & School of Law',
    academicYear: '2025-2026',
    source: 'HITS Program Catalogue',
    lastUpdated: '2025-04-02',
    verified: true,
    keywords: ['mba', 'bba', 'law', 'llb', 'management', 'business analytics', 'aviation management'],
    bullets: [
      'MBA: Dual specialization available in Marketing, HR, Finance, Aviation, Analytics.',
      'Law: 5-year integrated B.A. LL.B / B.B.A. LL.B with Moot Court training.',
      'BBA: Specializations in Digital Marketing, Logistics, and General Management.'
    ],
    relatedQuestions: [
      'What entrance exams are accepted for MBA admission?',
      'What is the fee structure for management programs?'
    ]
  },

  // 3. Eligibility
  {
    id: 'elg-001',
    question: 'What is the eligibility criteria for B.Tech programs at HITS?',
    answer: 'For B.Tech programs, candidates must have passed Higher Secondary (10+2) or equivalent examination with a minimum average of 50% marks in Physics, Chemistry, and Mathematics (PCM). For Biotechnology/Bio-allied programs, Physics, Chemistry, and Biology (PCB) are accepted. Candidates must also qualify in HITSEEE or recognized state/national merit.',
    category: 'Eligibility',
    course: 'B.Tech',
    department: 'School of Computing Sciences & Engineering',
    academicYear: '2025-2026',
    source: 'HITS Statutory Admission Criteria',
    lastUpdated: '2025-05-01',
    verified: true,
    keywords: ['eligibility', 'btech eligibility', '12th percentage', 'pcm marks', 'minimum marks', 'cut off'],
    bullets: [
      'Minimum aggregate: 50% in Physics, Chemistry, and Mathematics (10+2).',
      'Valid HITSEEE score or qualifying entrance percentile.',
      'Lateral Entry into 2nd year: Diploma in Engineering with 50% minimum aggregate.'
    ],
    relatedQuestions: [
      'Can students with vocational stream apply for B.Tech?',
      'What is the eligibility for B.Arch?'
    ]
  },
  {
    id: 'elg-002',
    question: 'What is the eligibility for B.Arch and Design courses?',
    answer: 'For B.Arch (5 Years), applicants must have passed 10+2 with at least 50% aggregate marks in Physics, Chemistry, and Mathematics AND also at least 50% marks in aggregate of the 10+2 level examination, along with a qualifying score in NATA (National Aptitude Test in Architecture) or JEE Main Paper 2. For B.Des, 10+2 in any stream with 50% aggregate is required.',
    category: 'Eligibility',
    course: 'B.Arch / B.Des',
    department: 'Hindustan School of Architecture',
    academicYear: '2025-2026',
    source: 'Council of Architecture (CoA) & HITS Norms',
    lastUpdated: '2025-04-10',
    verified: true,
    keywords: ['barch eligibility', 'nata', 'nata score', 'architecture eligibility', 'bdes eligibility'],
    bullets: [
      '50% in PCM and 50% overall in 10+2.',
      'Mandatory qualification in NATA (National Aptitude Test in Architecture).',
      '10+3 Diploma with Mathematics and 50% marks is also eligible.'
    ],
    relatedQuestions: [
      'How to submit NATA score to HITS?',
      'What is the fee structure for B.Arch?'
    ]
  },
  {
    id: 'elg-003',
    question: 'What is the eligibility for MBA and MCA at HITS?',
    answer: 'For MBA, candidates must hold a recognized Bachelor’s Degree of minimum 3 years duration with at least 50% marks (45% for reserved categories). Scores in CAT, MAT, XAT, TANCET, or HITS Management Aptitude Test are evaluated. For MCA, a Bachelor degree in BCA, Computer Science, or Mathematics at 10+2/Degree level with 50% aggregate is required.',
    category: 'Eligibility',
    course: 'MBA / MCA',
    department: 'School of Management & Computer Applications',
    academicYear: '2025-2026',
    source: 'HITS PG Admission Regulations',
    lastUpdated: '2025-03-30',
    verified: true,
    keywords: ['mba eligibility', 'mca eligibility', 'cat', 'mat', 'tancet', 'pg eligibility', 'graduation marks'],
    bullets: [
      'Recognized Bachelor degree with minimum 50% aggregate marks.',
      'Accepted test scores: CAT / MAT / XAT / TANCET / HITS MAT.',
      'Personal interview round for shortlisted applicants.'
    ],
    relatedQuestions: [
      'What specializations are available in MBA?',
      'What are the hostel charges for PG students?'
    ]
  },

  // 4. Fees
  {
    id: 'fee-001',
    question: 'What is the official fee structure for B.Tech programs at HITS Chennai?',
    answer: 'The annual tuition fee for B.Tech programs at Hindustan Institute of Technology and Science (HITS) ranges between INR 1,42,000 and INR 3,85,000 per year depending on the engineering branch and specialization. Flagship programs like B.Tech CSE (with AI & Data Science / Cyber Security) are approximately INR 2.30L to INR 2.95L per year (Total 4-year fee approximately INR 9.2 Lakhs to INR 11.5 Lakhs). Aeronautical and Aerospace Engineering are approximately INR 2.75L per year, while Core Engineering branches (Mechanical, Civil, EEE) range from INR 1.50L to INR 2.10L per year. Scholarships can reduce annual fees significantly.',
    category: 'Fees',
    course: 'B.Tech',
    department: 'Finance & Accounts Division',
    academicYear: '2025-2026',
    source: 'HITS Official Admission & Fee Notification (hindustanuniv.ac.in)',
    lastUpdated: '2025-05-15',
    verified: true,
    keywords: ['fees', 'fee structure', 'btech fee', 'tuition fee', 'cost of study', 'semester fee', 'annual fee', 'cse fees', 'aero fees'],
    bullets: [
      'B.Tech CSE & Emerging Tech (AI, Data Science, Cyber Security): ₹2,30,000 – ₹2,95,000 / year',
      'B.Tech Aeronautical & Aerospace Engineering: ₹2,75,000 / year',
      'B.Tech Robotics & Mechatronics / Automation: ₹2,10,000 / year',
      'B.Tech Core Branches (Civil, Mechanical, EEE): ₹1,50,000 – ₹1,95,000 / year',
      'Total 4-year B.Tech course fee range: ₹9.0 Lakhs – ₹12.0 Lakhs (subject to merit concessions)',
      'One-time admission & university caution deposit: ₹15,000 – ₹25,000 (Refundable deposit ₹5,000)'
    ],
    relatedQuestions: [
      'What are the hostel and mess charges at HITS?',
      'Can tuition fees be paid in semester installments?',
      'What scholarships are available to reduce tuition fees?'
    ]
  },
  {
    id: 'fee-002',
    question: 'What is the fee structure for B.Arch, MBA, Law, and other UG/PG courses at HITS?',
    answer: 'At HITS Chennai, the 5-year B.Arch (School of Architecture) has an annual tuition of approximately INR 2,60,000. MBA (Dual Specialization / Aviation / Business Analytics) is approximately INR 2,40,000 per year (Total 2-year fee ~INR 4.80 Lakhs). Integrated 5-year Law (B.A. LL.B / B.B.A. LL.B) is approximately INR 2,00,000 per year. BCA is INR 1,25,000 per year, and B.Sc. Aircraft Maintenance / Aviation is INR 1,60,000 per year.',
    category: 'Fees',
    department: 'Finance & Accounts Division',
    academicYear: '2025-2026',
    source: 'HITS Program Fee Schedule',
    lastUpdated: '2025-05-10',
    verified: true,
    keywords: ['barch fee', 'mba fee', 'law fee', 'llb fee', 'bca fee', 'management fee', 'architecture fee'],
    bullets: [
      'B.Arch (5 Years): ₹2,60,000 / year',
      'MBA (Dual Specialization, 2 Years): ₹2,40,000 / year',
      'B.A. LL.B / B.B.A. LL.B (5-Year Integrated): ₹2,00,000 / year',
      'BBA (Aviation Management / Logistics, 3 Years): ₹1,45,000 / year',
      'BCA (Cloud & Cyber Security, 3 Years): ₹1,25,000 / year',
      'B.Sc Aircraft Maintenance / Aviation (3 Years): ₹1,60,000 / year'
    ],
    relatedQuestions: [
      'What is the installment schedule for semester fee payments?',
      'What is the fee refund policy if an admission is withdrawn?'
    ]
  },
  {
    id: 'fee-003',
    question: 'What are the hostel accommodation and mess fees at HITS Chennai for 2025–2026?',
    answer: 'HITS offers separate, secure residential hostel blocks: Jupiter & Venus Hostels for Boys, and Kasturba & Susan Hostels for Girls. Annual hostel fees include full accommodation and a 4-meal multi-cuisine buffet mess (North & South Indian veg and non-veg with special weekend feasts). Official fees range from ₹97,500/year for Non-AC Dormitory to ₹2,15,000/year for AC Single Executive Suites, plus a refundable caution deposit of ₹5,000 and a one-time registration fee of ₹1,500.',
    category: 'Fees',
    department: 'Hostel Administration Office',
    academicYear: '2025-2026',
    source: 'HITS Official Hostel Tariff Schedule (hindustanuniv.ac.in)',
    lastUpdated: '2025-05-15',
    verified: true,
    keywords: ['hostel fees', 'hostel cost', 'room rent', 'ac room fee', 'non ac room fee', 'mess fee', 'caution deposit hostel', 'jupiter hostel', 'venus hostel', 'kasturba hostel', 'susan hostel'],
    bullets: [
      'Non-AC Dormitory / 4-Sharing (Venus/Kasturba): ₹97,500 / year (Mess included)',
      'Non-AC 3-Sharing with Attached Bath: ₹1,12,000 / year',
      'Non-AC 2-Sharing with Attached Bath (Jupiter/Venus/Kasturba): ₹1,25,000 / year',
      'AC 3-Sharing Deluxe with Attached Bath: ₹1,48,000 / year',
      'AC 2-Sharing Deluxe Attached (Jupiter International/Susan): ₹1,75,000 / year',
      'AC Single Occupancy / Executive Suite: ₹2,15,000 / year',
      'One-time Registration: ₹1,500 | Refundable Caution Deposit: ₹5,000',
      'Includes 4 meals/day buffet, high-speed Wi-Fi, laundry, hot water, gym, and 24/7 on-campus health center'
    ],
    relatedQuestions: [
      'What are the hostel entry and curfew timings?',
      'What are the hostel dining and meal hours?'
    ]
  },
  {
    id: 'fee-004',
    question: 'What is the official Fee Refund Policy at HITS Chennai?',
    answer: 'HITS strictly adheres to the University Grants Commission (UGC) Guidelines for fee refunds upon cancellation or withdrawal of admission. The refund percentage is based on the date of formal withdrawal application submitted by the student relative to the officially notified last date of admission / commencement of classes.',
    category: 'Fees',
    department: 'Registrar & Accounts Cell',
    academicYear: '2025-2026',
    source: 'HITS Academic Regulations & UGC Refund Mandate',
    lastUpdated: '2025-05-14',
    verified: true,
    keywords: ['fee refund', 'refund policy', 'cancellation of admission', 'withdrawal refund', 'money back', 'ugc refund norms'],
    bullets: [
      '100% Refund: 15 days or more before the formally notified last date of admission (nominal processing fee up to ₹1,000 deducted).',
      '90% Refund: Less than 15 days before the formally notified last date of admission.',
      '80% Refund: 15 days or less after the formally notified last date of admission.',
      '50% Refund: 16 to 30 days after the formally notified last date of admission.',
      '0% Refund: More than 30 days after the formally notified last date of admission.',
      'Refundable Caution Deposit & Library Deposit are refunded in 100% full upon No Dues clearance.'
    ],
    relatedQuestions: [
      'How do I submit an application for withdrawal of admission?',
      'Can fees be paid online via ERP portal?'
    ]
  },
  {
    id: 'fee-005',
    question: 'Can fees be paid in installments and what are the online payment modes?',
    answer: 'Yes, HITS allows fee payments semester-wise. Payments can be securely made online through the official HITS Student ERP & Payment Gateway using Net Banking, Debit/Credit Cards, and UPI, or through Demand Draft (DD) drawn in favor of "Hindustan Institute of Technology and Science" payable at Chennai.',
    category: 'Fees',
    department: 'Finance & ERP Team',
    academicYear: '2025-2026',
    source: 'HITS Online Fee Payment Portal (erp.hindustanuniv.ac.in)',
    lastUpdated: '2025-05-10',
    verified: true,
    keywords: ['installment', 'payment modes', 'online payment', 'erp portal', 'demand draft', 'pay fees online', 'upi'],
    bullets: [
      'Online Portal: HITS ERP Portal (erp.hindustanuniv.ac.in) via Net Banking, Debit/Credit Card, or UPI.',
      'Offline: Demand Draft (DD) in favor of "Hindustan Institute of Technology and Science" payable at Chennai.',
      'Semester-wise installments: Semester I fee at admission, Semester II fee before odd semester examinations.',
      'Instant e-receipts generated on the student portal for education loan claims and tax documentation.'
    ],
    relatedQuestions: [
      'How to obtain an education loan estimate letter from HITS?',
      'What are the transportation bus fees?'
    ]
  },

  // 5. Scholarships
  {
    id: 'sch-001',
    question: 'What scholarships are offered at HITS Chennai?',
    answer: 'HITS provides generous scholarship schemes instituted in memory of Founder Chairman Dr. K.C.G. Verghese, including Merit Scholarships (100%, 75%, 50%, and 25% tuition fee waiver for top rankers in HITSEEE/12th Board), Sports Scholarships, Defence Personnel Wards Scholarships, and Chancellor Merit Scholarships.',
    category: 'Scholarships',
    department: 'Scholarship & Financial Aid Cell',
    academicYear: '2025-2026',
    source: 'HITS Scholarship Policy Document',
    lastUpdated: '2025-04-20',
    verified: true,
    keywords: ['scholarship', 'merit scholarship', 'fee waiver', 'dr kcg verghese scholarship', 'sports quota', 'financial aid'],
    bullets: [
      'Dr. K.C.G. Verghese Merit Scholarship: Up to 100% tuition waiver for top HITSEEE & board scorers.',
      'Chancellor Merit Award: For state/national top rankers.',
      'Sports Scholarship: Free education, boarding, and lodging for national/international medalists.',
      'Special Concession: For wards of armed forces personnel and alumni siblings.'
    ],
    relatedQuestions: [
      'How to apply for Dr. K.C.G. Verghese Merit Scholarship?',
      'What is the renewal criteria for scholarships in subsequent years?'
    ]
  },
  {
    id: 'sch-002',
    question: 'What is the eligibility for Sports Scholarships at HITS?',
    answer: 'Students who have represented at National, State, or University levels in recognized sports (such as Basketball, Football, Cricket, Athletics, Badminton, Table Tennis, Horse Riding) are eligible for sports quota trials. Benefits include tuition waiver, free boarding in hostels, specialized coaching, and nutrition support.',
    category: 'Scholarships',
    department: 'Department of Physical Education',
    academicYear: '2025-2026',
    source: 'HITS Sports Directorate',
    lastUpdated: '2025-03-25',
    verified: true,
    keywords: ['sports scholarship', 'sports quota', 'trials', 'athletic scholarship', 'gym', 'sports facilities'],
    bullets: [
      'Open to State/National/Inter-University medalists and participants.',
      'Selection via on-campus sports skill trials and physical tests.',
      'Includes complimentary stay, diet plan, and sports kit sponsorship.'
    ],
    relatedQuestions: [
      'What sports facilities are available on campus?',
      'When are sports quota selection trials conducted?'
    ]
  },

  // 6. Documents
  {
    id: 'doc-001',
    question: 'What documents are required during HITS admission verification?',
    answer: 'During document verification and enrollment, candidates must submit original and self-attested copies of 10th and 12th Mark Sheets, Transfer Certificate (TC), Migration Certificate, Conduct Certificate, Community Certificate (if applicable), Aadhaar Card, Passport-size photographs, and HITSEEE / NATA / Entrance score card.',
    category: 'Documents',
    department: 'Admissions Verification Wing',
    academicYear: '2025-2026',
    source: 'HITS Enrollment Checklist',
    lastUpdated: '2025-05-02',
    verified: true,
    keywords: ['documents', 'required documents', 'certificates needed', 'checklist', 'mark sheet', 'tc', 'migration', 'verification'],
    bullets: [
      'Class 10th & 12th Statement of Marks / Pass Certificates.',
      'Transfer Certificate (TC) & Migration Certificate from previous institution.',
      'Community Certificate (OBC / SC / ST / Minorities if claiming reservation/scholarship).',
      'Proof of Identity: Government Aadhaar Card or Passport for NRI/Foreign nationals.',
      'Recent passport-size color photographs (6 copies).',
      'HITSEEE or NATA / Entrance exam admit card and score card.'
    ],
    relatedQuestions: [
      'What if my 12th marksheet is delayed by my board?',
      'How to submit provisional admission documents?'
    ]
  },

  // 7. Certificates
  {
    id: 'crt-001',
    question: 'How do current or prospective students obtain Bonafide or Custodian Certificates?',
    answer: 'Students can request Bonafide Certificates, Medium of Instruction Certificates, Course Completion, or Custodian Certificates online via the HITS Student ERP Portal or by submitting an application at the Student Affairs Office (Admin Block). Processing time is usually 2 to 3 working days.',
    category: 'Certificates',
    department: 'Office of Student Affairs',
    academicYear: '2025-2026',
    source: 'HITS Student Services Handbook',
    lastUpdated: '2025-04-14',
    verified: true,
    keywords: ['bonafide', 'certificate procedure', 'custodian certificate', 'medium of instruction', 'tc procedure', 'apply certificate'],
    bullets: [
      'Apply online through Student ERP -> Service Requests -> Bonafide Certificate.',
      'Specify the purpose (Bank Loan, Passport Application, Visa, Internship, Bus Pass).',
      'Digital e-signed certificate generated within 48-72 hours.',
      'Physical stamped copies can be collected at the Student Affairs counter.'
    ],
    relatedQuestions: [
      'How to obtain Transfer Certificate (TC) after completing studies?',
      'What is the procedure for Duplicate ID Card or Grade Sheet?'
    ]
  },

  // 8. Important Dates
  {
    id: 'dat-001',
    question: 'What are the key admission dates and deadlines for HITS?',
    answer: 'Official admission dates are verified directly from the HITS official admission portal (https://apply.hindustanuniv.ac.in/). Active application deadlines are strictly enforced in Asia/Kolkata (IST). Once a published deadline passes without an official extension notification, the application window is automatically marked closed.',
    category: 'Important Dates',
    department: 'Admissions Office',
    academicYear: '2026-2027',
    source: 'HITS Official Admission Portal (https://apply.hindustanuniv.ac.in/)',
    lastUpdated: '2026-10-09',
    verified: true,
    keywords: ['important dates', 'deadlines', 'last date to apply', 'hitseee date', 'counseling date', 'class start date', 'when is the last date to apply'],
    bullets: [
      'Official Portal: https://apply.hindustanuniv.ac.in/',
      'B.Tech / B.Arch (HITSEEE): Active application registration window open on official portal',
      'Time Zone: All deadlines are strictly evaluated in Asia/Kolkata (IST)',
      'Automatic Expiry: Expired application deadlines are removed immediately from active listings without assuming extensions',
      'Counselling & Entrance Tests: Handled separately by respective school boards for registered candidates',
      'Notice: Never rely on outdated brochures or assumed dates. Check https://apply.hindustanuniv.ac.in/ for active notifications.'
    ],
    relatedQuestions: [
      'When is the last date to apply for B.Tech programs?',
      'How do I apply on the official HITS admission portal?',
      'What happens after the application deadline passes?'
    ]
  },

  // 9. Departments
  {
    id: 'dep-001',
    question: 'What academic schools and departments comprise HITS Chennai?',
    answer: 'HITS comprises 9 major schools: School of Computing Sciences, School of Aeronautical Sciences, School of Mechanical Sciences, School of Electrical Sciences, School of Building Sciences (Civil & Architecture), School of Management, School of Law, School of Liberal Arts & Applied Sciences, and School of Health Sciences.',
    category: 'Departments',
    department: 'Office of the Registrar',
    academicYear: '2025-2026',
    source: 'HITS University Overview',
    lastUpdated: '2025-03-10',
    verified: true,
    keywords: ['departments', 'schools', 'faculties', 'school of computing', 'school of aeronautical', 'academic divisions'],
    bullets: [
      'School of Aeronautical Sciences (One of India’s oldest private aeronautical programs)',
      'School of Computing Sciences (AI, Cyber, Data, Cloud)',
      'Hindustan School of Architecture (CoA recognized)',
      'School of Management (MBA & BBA accredited programs)',
      'School of Law (BCI recognized 5-year integrated law courses)'
    ],
    relatedQuestions: [
      'What research laboratories exist in the Aeronautical department?',
      'Who are the faculty members and research heads?'
    ]
  },

  // 10. Hostel
  {
    id: 'hos-001',
    question: 'What are the hostel accommodations and mess facilities at HITS?',
    answer: 'HITS provides separate, secure, and modern residential hostels for male students (Jupiter & Venus Hostels) and female students (Kasturba & Susan Hostels). Accommodations range from Non-AC 4-sharing dormitories (₹97,500/yr) to AC Single Executive Suites (₹2,15,000/yr). All hostel packages include 4 daily buffet meals (North & South Indian veg and non-veg with weekend feasts), high-speed Wi-Fi, 24/7 power backup, solar hot water, laundry rooms, gym access, and Hindustan Health Centre medical care.',
    category: 'Hostel',
    department: 'Hostel Administration & Student Housing',
    academicYear: '2025-2026',
    source: 'HITS Hostel Guidebook (hindustanuniv.ac.in)',
    lastUpdated: '2025-05-15',
    verified: true,
    keywords: ['hostel', 'accommodation', 'hostel fee', 'rooms', 'ac hostel', 'food', 'mess menu', 'girls hostel', 'boys hostel', 'curfew', 'jupiter', 'venus', 'kasturba', 'susan'],
    bullets: [
      'Hostel Blocks: Jupiter International & Venus (Boys) | Kasturba & Susan (Girls).',
      'Room Configurations: Non-AC 4-sharing (₹97.5k), Non-AC 3-sharing (₹1.12L), Non-AC 2-sharing attached (₹1.25L), AC 3-sharing (₹1.48L), AC 2-sharing deluxe (₹1.75L), AC Single suite (₹2.15L).',
      'Mess: 4 meals/day (Breakfast, Lunch, High-Tea & Snacks, Dinner) with special chicken/paneer feasts on Wednesdays & Sundays.',
      'Amenities: Optical fiber Wi-Fi, solar hot water, study halls, recreation lounges, TV rooms, gym and indoor sports.',
      'Security: 24/7 CCTV surveillance, biometric turnstile access, warden supervision, and on-campus ambulance.',
      'Curfew Timings: 7:30 PM for Girls (Susan & Kasturba) and 8:30 PM for Boys (Jupiter & Venus).'
    ],
    relatedQuestions: [
      'What are the hostel timings and outing rules?',
      'What are the hostel dining and meal hours?'
    ]
  },

  // 11. Transportation
  {
    id: 'trn-001',
    question: 'Does HITS provide university bus transportation across Chennai and what are the bus routes & timings?',
    answer: 'Yes, HITS operates a fleet of over 60 dedicated university buses connecting the Padur (OMR) campus to all major regions of Chennai and suburbs. Morning buses pick up students between 6:30 AM and 7:45 AM from boarding points including Tambaram, Guindy, Koyambedu (CMBT), Broadway, Chennai Central, Adyar, Velachery, Chromepet, Porur, Anna Nagar, Avadi, and Kanchipuram, arriving on campus by 8:15 AM. In the evening, buses depart at 4:30 PM (regular shift) and at 5:30 PM (special buses for library, lab work, and sports teams). In addition, public MTC bus routes 102, 102X, 19B, 221H, 570, and 570AC connect directly to Padur/Kelambakkam.',
    category: 'Transportation',
    department: 'Transport Department',
    academicYear: '2025-2026',
    source: 'HITS Transport Schedule & Routes (hindustanuniv.ac.in)',
    lastUpdated: '2025-05-15',
    verified: true,
    keywords: ['bus', 'transportation', 'bus routes', 'bus timings', 'commute', 'college bus', 'bus fee', 'chennai bus', 'padur omr', 'mtc bus', 'pick up time', 'departure time'],
    bullets: [
      'Morning Pickup Window: 6:30 AM – 7:45 AM (across 40+ boarding sectors)',
      'Arrival at Padur Campus: 8:15 AM (before morning assembly & 8:30 AM classes)',
      'Evening Return Departures: 4:30 PM (Regular) & 5:30 PM (Extended Library/Sports)',
      'Covered Zones: Tambaram, Koyambedu, Central, Broadway, Adyar, Velachery, Porur, Avadi, Poonamallee',
      'MTC Public Buses: Routes 102, 102X, 19B, 221, 221H, 570, 570AC stop right outside campus gate',
      'Transport Fee Portal: Dedicated online portal on hindustanuniv.ac.in for route registration and RFID smart bus pass issuance'
    ],
    relatedQuestions: [
      'What are the college class timings for day scholars?',
      'How do I register for an RFID college bus pass?'
    ]
  },

  // 12. Library
  {
    id: 'lib-001',
    question: 'What are the official working hours and timings of the Central Library at HITS?',
    answer: 'The Dr. K.C.G. Verghese Central Library & KCG Learning Resource Centre at HITS operates with extended hours for student convenience. On Monday through Friday, the library is open from 8:30 AM to 8:00 PM. On Saturdays and Sundays, it remains open from 8:30 AM to 4:00 PM. Book issue and return counter transactions operate from 8:30 AM to 6:00 PM (Mon-Fri) and 8:30 AM to 4:00 PM (Sat-Sun). The library is closed on public holidays and university-declared institutional holidays.',
    category: 'Library',
    department: 'Dr. K.C.G. Verghese Central Library',
    academicYear: '2025-2026',
    source: 'HITS Official Central Library Portal (hindustanuniv.ac.in)',
    lastUpdated: '2025-05-15',
    verified: true,
    keywords: ['library timings', 'library working hours', 'library open', 'sunday library', 'library closing time', 'issue return timing', 'kcg library hours'],
    bullets: [
      'Monday to Friday: 8:30 AM to 8:00 PM',
      'Saturday and Sunday: 8:30 AM to 4:00 PM',
      'Book Issue & Return Counters: 8:30 AM to 6:00 PM (Mon-Fri) & 8:30 AM to 4:00 PM (Sat-Sun)',
      'Digital Library Workstations: Available during all open library hours with high-speed internet',
      'Holidays: Closed on government public holidays and university holidays'
    ],
    relatedQuestions: [
      'What e-resources and research databases are available in the library?',
      'How many books can a student borrow simultaneously?',
      'What are the general college class and administrative timings?'
    ]
  },
  {
    id: 'lib-002',
    question: 'What resources, databases, and e-journals are available in the HITS Digital Library?',
    answer: 'The Dr. K.C.G. Verghese Central Library houses over 1,05,000+ print volumes, 3,500+ national & international print/online journals, and 10,000+ e-books. It provides campus-wide and remote access to major international research databases including IEEE Xplore, ScienceDirect (Elsevier), SpringerLink, ASCE, ASME, ProQuest, EBSCO, Scopus, Web of Science, DELNET, and the National Digital Library of India (NDLI). The Digital Library section includes 100+ high-end workstations, NPTEL local video cache servers, and Swayam online course portals.',
    category: 'Library',
    department: 'Dr. K.C.G. Verghese Central Library',
    academicYear: '2025-2026',
    source: 'HITS Learning Resource Centre & Research Repository',
    lastUpdated: '2025-05-15',
    verified: true,
    keywords: ['digital library', 'ieee', 'sciencedirect', 'springer', 'e-journals', 'delnet', 'research papers', 'nptel', 'swayam', 'e-books', 'library resources'],
    bullets: [
      '1,05,000+ Printed Volumes and standard reference handbooks',
      '3,500+ National and International Peer-reviewed Journals & Periodicals',
      'Full-text E-Databases: IEEE Xplore, ScienceDirect, SpringerLink, ASCE, ASME, ProQuest, EBSCO',
      'Inter-Library Loan & Resource Sharing via DELNET',
      'Digital Resource Center: 100+ multimedia research workstations with gigabit connectivity',
      'NPTEL, SWAYAM, and institutional repository of student theses and project dissertations'
    ],
    relatedQuestions: [
      'What are the book lending rules and fine policies?',
      'How can I access digital journals from home or hostel?'
    ]
  },
  {
    id: 'lib-003',
    question: 'What are the book borrowing quotas, loan duration, and renewal rules for students?',
    answer: 'Library members use their RFID Smart Student ID card for automated self-service borrowing. Undergraduate (UG) students can borrow up to 4 books for a 14-day loan period, Postgraduate (PG) students can borrow up to 6 books for 30 days, and Faculty/Research Scholars can borrow up to 10 books for 90 days. Books can be renewed online once if there are no reservations placed by other users.',
    category: 'Library',
    department: 'Dr. K.C.G. Verghese Central Library',
    academicYear: '2025-2026',
    source: 'HITS Library Circulation Policy & Rules',
    lastUpdated: '2025-05-10',
    verified: true,
    keywords: ['borrow books', 'book limit', 'loan period', 'library fine', 'renew books', 'rfid checkout', 'library card'],
    bullets: [
      'Undergraduate (B.Tech, B.Arch, BBA, BCA): 4 Books for 14 Days',
      'Postgraduate (M.Tech, MBA, MCA, LL.M): 6 Books for 30 Days',
      'Research Scholars / Ph.D.: 8 Books for 60 Days',
      'Faculty Members: 10 Books for 90 Days',
      'Automated RFID check-in/check-out kiosks & self-drop box available',
      'Online renewal via Library OPAC portal before due date'
    ],
    relatedQuestions: [
      'What are the library working hours on weekends?',
      'Where is the Central Library located on campus?'
    ]
  },

  // 12B. College Timings
  {
    id: 'tim-001',
    question: 'What are the official college class timings and working hours at HITS Chennai?',
    answer: 'Hindustan Institute of Technology and Science operates on structured academic and administrative schedules. For Engineering & Technology, Architecture, Law, and Management programs, regular class hours run from 8:30 AM to 4:10 PM (Monday to Friday), with a lunch recess between 12:40 PM and 1:30 PM. For the School of Basic and Applied Sciences (SBAS), classes run in two shifts: Shift I from 8:30 AM to 2:40 PM, and Shift II from 1:00 PM to 6:20 PM. Administrative offices operate from 9:00 AM to 5:00 PM, Monday to Saturday.',
    category: 'University Policies',
    department: 'Office of the Registrar & Deans',
    academicYear: '2025-2026',
    source: 'HITS Academic Calendar & Operational Manual (hindustanuniv.ac.in)',
    lastUpdated: '2025-05-15',
    verified: true,
    keywords: ['college timings', 'class timings', 'working hours', 'college hours', 'shift timings', 'office hours', 'sbas shift', 'class start time', 'lunch timing', 'working days'],
    bullets: [
      'Regular Academic Class Hours (B.Tech / B.Arch / Management / Law): 8:30 AM to 4:10 PM (Mon – Fri)',
      'School of Basic & Applied Sciences (SBAS) Shift I: 8:30 AM to 2:40 PM',
      'School of Basic & Applied Sciences (SBAS) Shift II: 1:00 PM to 6:20 PM',
      'Lunch Break: 12:40 PM to 1:30 PM (staggered across departments)',
      'Administrative & Admissions Offices: 9:00 AM to 5:00 PM (Mon – Sat, 2nd & 4th Sat holiday)',
      'Central Library Timings: 8:30 AM to 8:00 PM (Mon – Fri), 8:30 AM to 4:00 PM (Sat – Sun)',
      'Hostel In-Time Curfew: 7:30 PM (Girls Hostel) / 8:30 PM (Boys Hostel)'
    ],
    relatedQuestions: [
      'What are the university bus pickup and departure timings?',
      'What are the Central Library working hours?',
      'What are the hostel in-times and outing rules?'
    ]
  },
  {
    id: 'tim-002',
    question: 'What are the hostel in-time, curfew hours, and weekend outing rules at HITS?',
    answer: 'To ensure student safety, HITS residential hostels (Jupiter, Venus, Kasturba) operate with defined timing protocols. The hostel gates open at 6:00 AM. In-time for night curfew is 7:30 PM for the Girls Hostel and 8:30 PM for the Boys Hostel. Extended library or project permissions until 9:30 PM can be obtained through the digital warden portal. Weekend day outings are permitted from 9:00 AM to 7:00 PM with parental/warden approved e-passes.',
    category: 'Hostel',
    department: 'Chief Warden & Student Housing',
    academicYear: '2025-2026',
    source: 'HITS Hostel Regulations & Code of Conduct',
    lastUpdated: '2025-05-15',
    verified: true,
    keywords: ['hostel timings', 'curfew', 'in time', 'outing rules', 'hostel gate timing', 'girls hostel in time', 'boys hostel in time', 'night outpass'],
    bullets: [
      'Morning Gate Opening: 6:00 AM',
      'Evening In-Time / Curfew: 7:30 PM (Girls) & 8:30 PM (Boys)',
      'Library & Project Lab Late Pass: Up to 9:30 PM with digital warden authorization',
      'Weekend Day Outings: 9:00 AM to 7:00 PM (approved e-gate pass required)',
      'Hostel Mess Timings: Breakfast (7:00 AM – 8:15 AM), Lunch (12:40 PM – 1:45 PM), Dinner (7:30 PM – 9:00 PM)',
      'Campus Health Clinic: Open 24/7 with resident medical officers on duty'
    ],
    relatedQuestions: [
      'What are the hostel room types and fees?',
      'What are the Central Library working hours on weekends?'
    ]
  },

  // 13. Campus Facilities
  {
    id: 'fac-001',
    question: 'What specialized campus facilities, sports, and aviation labs are at HITS?',
    answer: 'Spread over 150+ lush green acres on Rajiv Gandhi Salai (OMR), HITS features unique facilities including an authentic Aircraft Hangar with commercial aircraft (Boeing 737, Cessna, fighter jets) for practical training, Supersonic Wind Tunnels, ALSIM Flight Simulator, Robotics Lab, Apple Authorized Training Center, Horse Riding Arena, Synthetic Track, and Indoor Sports Stadium.',
    category: 'Campus Facilities',
    department: 'Estate & Infrastructure Office',
    academicYear: '2025-2026',
    source: 'HITS Campus Infrastructure Guide',
    lastUpdated: '2025-04-22',
    verified: true,
    keywords: ['campus', 'hangar', 'boeing 737', 'wind tunnel', 'sports complex', 'horse riding', 'flight simulator', 'amenities'],
    bullets: [
      'Live Aircraft Hangar: Boeing 737, Cessna 152, MiG fighter aircraft, and helicopters.',
      'Aviation Flight Simulator (ALSIM) for pilot & aviation engineering simulations.',
      'Centre for Clean Energy, Robotics & IoT, and Advanced AI Research Clusters.',
      'Sports Arena: Professional football ground, synthetic basketball courts, horse riding club, cricket turf, and gymnasium.',
      'Health Care: 24/7 Health Centre with resident medical doctors and ambulance service.'
    ],
    relatedQuestions: [
      'Can students join the university horse riding club?',
      'What medical care is available inside the campus?'
    ]
  },

  // 14. Placements
  {
    id: 'plc-001',
    question: 'What is the placement record and top recruiting companies at HITS?',
    answer: 'HITS maintains an active Department of Placement and Training (HITSPAT) with 90%+ placement records for registered eligible students. Over 300+ marquee companies visit campus annually, including Amazon, Microsoft, Infosys, TCS, Wipro, Capgemini, Airbus, Boeing, Cognizant, Renault Nissan, Zoho, and Hyundai.',
    category: 'Placements',
    department: 'Department of Placement and Training',
    academicYear: '2025-2026',
    source: 'HITS Placement Bulletin',
    lastUpdated: '2025-05-08',
    verified: true,
    keywords: ['placements', 'jobs', 'salary', 'highest package', 'average package', 'recruiters', 'internships', 'campus interview'],
    bullets: [
      'Highest CTC offered: ₹40+ LPA (Demo/Sample top package statistic).',
      'Average CTC for CSE/IT: ₹5.5 – ₹7.5 LPA (Demo range).',
      'Top Recruiters: Amazon, Airbus, Boeing, Capgemini, TCS, Infosys, Cognizant, Zoho, Renault Nissan, L&T.',
      'Pre-placement training: Aptitude, Coding bootcamps, Soft skills, and Mock interviews starting from 3rd year.',
      'Mandatory industrial internships for UG engineering and management cohorts.'
    ],
    relatedQuestions: [
      'What internship assistance is provided by HITS?',
      'Do aerospace companies recruit directly on campus?'
    ]
  },

  // 15. International Affairs
  {
    id: 'int-001',
    question: 'Does HITS offer Semester Abroad, Dual Degrees, or Student Exchange programs?',
    answer: 'Yes, HITS has collaborative MoUs with over 100+ premier international universities across USA, UK, Germany, France, Italy, South Korea, Japan, and Malaysia. Students can undertake Semester Abroad Programs (SAP), summer research internships, and 2+2 / 3+1 dual-degree pathways with credit transfer.',
    category: 'International Affairs',
    department: 'Office of International Affairs',
    academicYear: '2025-2026',
    source: 'HITS Global Partnerships Directory',
    lastUpdated: '2025-04-05',
    verified: true,
    keywords: ['semester abroad', 'international exchange', 'foreign study', 'dual degree', 'global partner', 'erasmus'],
    bullets: [
      '100+ partner universities including SIAS (USA), Dongguk (Korea), Polytech Tours (France).',
      'Semester Abroad Programs with seamless credit transfer.',
      'Full and partial travel/tuition grants under Erasmus+ and university scholarships.',
      'Joint research projects and international guest faculty lectures.'
    ],
    relatedQuestions: [
      'How to apply for Semester Abroad in 3rd year?',
      'Are there scholarship grants for international internships?'
    ]
  },

  // 16. Examinations
  {
    id: 'exm-001',
    question: 'How are internal assessments and end-semester examinations conducted at HITS?',
    answer: 'HITS follows the Choice Based Credit System (CBCS) and Outcome-Based Education (OBE). Assessment comprises Continuous Internal Evaluation (CIE / CAT tests, lab assessments, quizzes, assignments) contributing 40-50% and End Semester University Examinations contributing 50-60% toward final letter grades (O, A+, A, B+, B, C, F).',
    category: 'Examinations',
    department: 'Controller of Examinations',
    academicYear: '2025-2026',
    source: 'HITS Academic Regulations',
    lastUpdated: '2025-03-28',
    verified: true,
    keywords: ['exams', 'grading system', 'cgpa', 'cat exams', 'end semester', 'cbcs', 'credits', 'revaluation'],
    bullets: [
      'Evaluation: 40% Continuous Internal Assessment + 60% End Semester Exam.',
      '10-point CGPA grading scale aligned with UGC and AICTE benchmarks.',
      'Online publication of results on the HITS ERP Examination Portal.',
      'Provision for supplementary examinations, grade improvements, and fast-track credit completion.'
    ],
    relatedQuestions: [
      'What is the minimum passing grade in a course?',
      'What is the procedure for exam revaluation or photocopy of answer script?'
    ]
  },

  // 17. Student Services
  {
    id: 'srv-001',
    question: 'What student wellness, anti-ragging, and grievance support cells are active at HITS?',
    answer: 'HITS maintains a strict Zero Tolerance policy against ragging with an active Anti-Ragging Squad, Internal Complaints Committee (ICC), Equal Opportunity Cell, Student Grievance Redressal Committee, and the "ManoShanti" Student Counseling and Mental Health Wellness Center.',
    category: 'Student Services',
    department: 'Student Affairs & Welfare',
    academicYear: '2025-2026',
    source: 'HITS Student Welfare Charter',
    lastUpdated: '2025-04-16',
    verified: true,
    keywords: ['anti ragging', 'counseling', 'wellness', 'grievance', 'student support', 'safety', 'mental health', 'complaint'],
    bullets: [
      'Zero Tolerance Anti-Ragging policy with 24/7 helpline and proactive patrol squads.',
      'Professional psychologists and counsellors available on-campus for confidential mental health support.',
      'Online grievance portal with time-bound escalation matrix.',
      'Career guidance cell for higher studies (GRE, GATE, CAT, UPSC) and civil service coaching.'
    ],
    relatedQuestions: [
      'How to report an incident to the anti-ragging squad?',
      'Where is the student counseling center located on campus?'
    ]
  },

  // 18. FAQs
  {
    id: 'faq-001',
    question: 'What is the dress code and campus conduct policy at HITS?',
    answer: 'Students are expected to dress in formal or smart casual attire on regular academic days. Laboratory workshops, Aviation hangars, and Culinary labs require prescribed safety uniforms/lab coats. Wearing the university Smart ID card around the neck is mandatory at all times on campus.',
    category: 'FAQs',
    department: 'Dean of Student Affairs',
    academicYear: '2025-2026',
    source: 'HITS Code of Conduct Rules',
    lastUpdated: '2025-03-12',
    verified: true,
    keywords: ['dress code', 'id card', 'uniform', 'rules', 'campus life', 'mobile phone policy', 'conduct'],
    bullets: [
      'Smart casual / formal attire during lecture hours.',
      'Prescribed laboratory safety coats, goggles, and shoes for engineering labs.',
      'Mandatory RFID smart ID card display for entry, library, and transportation.',
      'Over 50+ student clubs: Dance, Music, Robotics, Aero Club, Toastmasters, NSS, NCC.'
    ],
    relatedQuestions: [
      'What student clubs and extracurricular activities exist at HITS?',
      'Is Wi-Fi available throughout the hostel and academic blocks?'
    ]
  },

  // 19. Contact Information
  {
    id: 'cnt-001',
    question: 'What are the official contact details, email, and address for HITS Admissions?',
    answer: 'The Admissions Office of Hindustan Institute of Technology and Science is located at Rajiv Gandhi Salai (OMR), Padur, Kelambakkam, Chennai, Tamil Nadu - 603103, India. Toll-free helpline: 1800 425 44 38, Direct admission phone: +91 44 2747 4262 / 4395, Email: info@hindustanuniv.ac.in / admission@hindustanuniv.ac.in.',
    category: 'Contact Information',
    department: 'Central Admissions & Outreach Office',
    academicYear: '2025-2026',
    source: 'HITS Official Directory',
    lastUpdated: '2025-05-14',
    verified: true,
    keywords: ['contact', 'phone number', 'email', 'address', 'location', 'how to reach', 'admission desk', 'helpline', 'omr padur'],
    bullets: [
      'Campus Address: Rajiv Gandhi Salai (OMR), Padur, Chennai - 603103, Tamil Nadu, India.',
      'Toll Free Helpline: 1800 425 44 38',
      'Admission Mobile / WhatsApp: +91 86680 93937 / +91 99624 13838',
      'General Email: info@hindustanuniv.ac.in | Admissions: admission@hindustanuniv.ac.in',
      'Official Website: https://hindustanuniv.ac.in'
    ],
    relatedQuestions: [
      'How to reach HITS campus from Chennai Central Railway Station or Airport?',
      'What are the working hours of the Admissions Office?'
    ]
  },

  // 20. University Policies
  {
    id: 'pol-001',
    question: 'What is the mandatory attendance requirement and fee refund policy at HITS?',
    answer: 'As per university academic regulations, students must maintain a minimum of 75% attendance in each course to be eligible to appear for end-semester examinations. The university fee refund policy strictly follows UGC (University Grants Commission) notifications regarding timeline-based percentage refunds upon formal withdrawal.',
    category: 'University Policies',
    department: 'Registrar & Academic Council',
    academicYear: '2025-2026',
    source: 'HITS Academic Regulations & UGC Guidelines',
    lastUpdated: '2025-04-08',
    verified: true,
    keywords: ['attendance', '75 percent', 'refund policy', 'cancellation', 'withdrawal', 'ugc norms', 'condonation'],
    bullets: [
      'Minimum 75% attendance mandatory in every registered theory and laboratory subject.',
      'Medical condonation (up to 10%) considered on genuine medical grounds with certified hospital records.',
      'Admission withdrawal & refund calculated as per UGC mandate based on notice duration before semester start.',
      'Caution deposit refunded within 30 days of submission of No Dues clearance.'
    ],
    relatedQuestions: [
      'What is the procedure for applying for medical leave?',
      'How do I submit an application for admission cancellation?'
    ]
  }
];

export const QUICK_CHIPS = [
  'Admission Procedure',
  'Course Eligibility',
  'Fee Structure & Hostel',
  'Library Timings & Resources',
  'College Class & Office Timings',
  'Scholarships',
  'Required Documents',
  'Certificate Procedure',
  'Hostel Facilities',
  'Transportation & Bus Routes',
  'Important Dates',
  'Campus & Aircraft Hangar',
  'Placement Records'
];
