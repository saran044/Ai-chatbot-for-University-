import { Course, StudentService } from '../types';

export const HITS_COURSES: Course[] = [
  {
    id: 'btech-cse',
    name: 'B.Tech in Computer Science and Engineering (AI & Data Science / Cyber Security / Cloud / IoT)',
    degree: 'B.Tech',
    department: 'School of Computing Sciences',
    category: 'Computing',
    duration: '4 Years (8 Semesters)',
    eligibility: 'Passed 10+2 with min 50% in Physics, Chemistry, and Mathematics (PCM) + HITSEEE / Merit.',
    minPercentage: 50,
    requiredSubjects: ['Physics', 'Mathematics', 'Chemistry / Computer Science'],
    keySpecializations: [
      'Artificial Intelligence & Machine Learning',
      'Data Science & Analytics',
      'Cyber Security & Digital Forensics',
      'Cloud Computing & DevOps',
      'Internet of Things (IoT)'
    ],
    demoFeePerYear: '₹2,50,000 / Year (Demo Estimate)',
    careerProspects: ['AI Engineer', 'Cloud Architect', 'Full Stack Developer', 'Cyber Security Analyst', 'Data Scientist'],
    description: 'A flagship computing curriculum accredited by NBA & ABET, integrated with high-performance computing labs, Apple Swift lab, and global industry certifications.'
  },
  {
    id: 'btech-aero',
    name: 'B.Tech in Aeronautical Engineering',
    degree: 'B.Tech',
    department: 'School of Aeronautical Sciences',
    category: 'Aviation',
    duration: '4 Years (8 Semesters)',
    eligibility: 'Passed 10+2 with min 50% in Physics, Chemistry, and Mathematics (PCM) + HITSEEE / Merit.',
    minPercentage: 50,
    requiredSubjects: ['Physics', 'Mathematics', 'Chemistry'],
    keySpecializations: [
      'Aerodynamics & CFD',
      'Aircraft Structures & Composites',
      'Propulsion & Jet Engines',
      'Avionics & Flight Control Systems',
      'Unmanned Aerial Vehicles (Drones)'
    ],
    demoFeePerYear: '₹2,75,000 / Year (Demo Estimate)',
    careerProspects: ['Aeronautical Engineer', 'Flight Test Analyst', 'Aerospace Structural Designer', 'Drone R&D Specialist', 'ISRO / DRDO / Defence'],
    description: 'One of the pioneering Aeronautical programs in private universities in India, featuring live aircraft (Boeing 737, Cessna 152, Fighter jets), subsonic & supersonic wind tunnels.'
  },
  {
    id: 'btech-aerospace',
    name: 'B.Tech in Aerospace Engineering',
    degree: 'B.Tech',
    department: 'School of Aeronautical Sciences',
    category: 'Aviation',
    duration: '4 Years (8 Semesters)',
    eligibility: 'Passed 10+2 with min 50% in Physics, Chemistry, and Mathematics (PCM) + HITSEEE / Merit.',
    minPercentage: 50,
    requiredSubjects: ['Physics', 'Mathematics', 'Chemistry'],
    keySpecializations: [
      'Spacecraft Systems & Orbital Mechanics',
      'Rocket Propulsion',
      'Satellite Technology & Cubesats',
      'Hypersonic Flight & Re-entry Aerodynamics'
    ],
    demoFeePerYear: '₹2,75,000 / Year (Demo Estimate)',
    careerProspects: ['Aerospace Systems Engineer', 'Satellite Payload Designer', 'Rocket Propulsion Engineer', 'Space Mission Planner'],
    description: 'Comprehensive aerospace training focused on satellite design, rocketry, deep space navigation, and propulsion research in partnership with global space agencies.'
  },
  {
    id: 'btech-robotics',
    name: 'B.Tech in Robotics and Mechatronics',
    degree: 'B.Tech',
    department: 'School of Mechanical Sciences',
    category: 'Engineering',
    duration: '4 Years (8 Semesters)',
    eligibility: 'Passed 10+2 with min 50% in PCM + HITSEEE / Merit.',
    minPercentage: 50,
    requiredSubjects: ['Physics', 'Mathematics', 'Chemistry'],
    keySpecializations: [
      'Industrial Automation & PLC',
      'Autonomous Mobile Robotics',
      'Robot Vision & Embedded Systems',
      'Micro-electromechanical Systems (MEMS)'
    ],
    demoFeePerYear: '₹2,10,000 / Year (Demo Estimate)',
    careerProspects: ['Robotics Engineer', 'Automation Specialist', 'Mechatronics Systems Designer', 'Embedded Firmware Engineer'],
    description: 'Interdisciplinary program bridging mechanical kinematics, electronics, artificial intelligence, and industrial robotics for Industry 4.0 automation.'
  },
  {
    id: 'barch',
    name: 'Bachelor of Architecture (B.Arch)',
    degree: 'B.Arch',
    department: 'Hindustan School of Architecture',
    category: 'Architecture',
    duration: '5 Years (10 Semesters)',
    eligibility: 'Passed 10+2 with 50% in PCM and 50% aggregate + Mandatory qualified NATA score or JEE Main Paper 2.',
    minPercentage: 50,
    requiredSubjects: ['Physics', 'Mathematics', 'Chemistry'],
    keySpecializations: [
      'Sustainable Urban Architecture',
      'Landscape & Interior Design',
      'Heritage Conservation',
      'Building Information Modeling (BIM)'
    ],
    demoFeePerYear: '₹2,60,000 / Year (Demo Estimate)',
    careerProspects: ['Registered Architect', 'Urban Planner', 'Interior Architect', 'Landscape Consultant', 'BIM Manager'],
    description: 'Approved by Council of Architecture (CoA), combining studio-based design, architectural climatology, digital rendering, and live site internships.'
  },
  {
    id: 'bba-aviation',
    name: 'BBA in Aviation Management / Logistics & Supply Chain',
    degree: 'BBA',
    department: 'School of Management',
    category: 'Management',
    duration: '3 Years (6 Semesters)',
    eligibility: 'Passed 10+2 in any stream (Commerce, Science, or Arts) with minimum 50% aggregate.',
    minPercentage: 50,
    requiredSubjects: ['Any stream in 10+2'],
    keySpecializations: [
      'Airport Operations & Air Traffic Management',
      'Airline Cargo & Ground Handling',
      'Logistics & Supply Chain Management',
      'Aviation Safety & Security'
    ],
    demoFeePerYear: '₹1,45,000 / Year (Demo Estimate)',
    careerProspects: ['Airport Operations Executive', 'Airline Customer Service Officer', 'Supply Chain Analyst', 'Air Freight Coordinator'],
    description: 'Specialized management curriculum aligned with IATA guidelines, training students for leadership roles in airlines, airports, and logistics conglomerates.'
  },
  {
    id: 'mba-dual',
    name: 'Master of Business Administration (MBA Dual Specialization)',
    degree: 'MBA',
    department: 'School of Management',
    category: 'Management',
    duration: '2 Years (4 Semesters)',
    eligibility: 'Recognized Bachelor Degree with min 50% aggregate + Score in CAT / MAT / XAT / TANCET / HITS MAT.',
    minPercentage: 50,
    requiredSubjects: ['Graduation in any discipline'],
    keySpecializations: [
      'Aviation Management',
      'Business Analytics & AI',
      'Finance & FinTech',
      'Marketing & Digital Strategy',
      'Human Resource Management',
      'Logistics & Supply Chain'
    ],
    demoFeePerYear: '₹2,40,000 / Year (Demo Estimate)',
    careerProspects: ['Business Analyst', 'Financial Consultant', 'Marketing Manager', 'Operations Lead', 'HR Business Partner'],
    description: 'Experiential MBA with case-study methodology, Harvard Business Publishing modules, live corporate consulting projects, and global university exchange options.'
  },
  {
    id: 'law-integrated',
    name: 'B.A. LL.B (Hons.) / B.B.A. LL.B (Hons.) - 5 Year Integrated',
    degree: 'LL.B',
    department: 'School of Law',
    category: 'Law',
    duration: '5 Years (10 Semesters)',
    eligibility: 'Passed 10+2 with minimum 45% aggregate (40% for SC/ST) + CLAT / LSAT / HITS Law Entrance.',
    minPercentage: 45,
    requiredSubjects: ['Any stream in 10+2'],
    keySpecializations: [
      'Corporate & Commercial Law',
      'Aviation & Maritime Law',
      'Cyber Law & Intellectual Property Rights (IPR)',
      'Constitutional & Criminal Jurisprudence'
    ],
    demoFeePerYear: '₹2,00,000 / Year (Demo Estimate)',
    careerProspects: ['Corporate Legal Counsel', 'Litigation Advocate', 'Legal Advisor', 'Arbitration Consultant', 'Judicial Services'],
    description: 'Recognized by the Bar Council of India (BCI). Features an authentic high-tech Moot Court Hall, Legal Aid Clinic, and internships with top law firms and High Courts.'
  },
  {
    id: 'bca-cyber',
    name: 'Bachelor of Computer Applications (BCA) - Cloud & Cyber Security',
    degree: 'BCA',
    department: 'School of Computing Sciences',
    category: 'Computing',
    duration: '3 Years (6 Semesters)',
    eligibility: 'Passed 10+2 with Mathematics / Computer Science / Business Maths / Statistics with min 50% aggregate.',
    minPercentage: 50,
    requiredSubjects: ['10+2 with Math/CS preferred'],
    keySpecializations: [
      'Cloud Architecture & Virtualization',
      'Cyber Threat Intelligence & Ethical Hacking',
      'Full Stack Web & Mobile App Development'
    ],
    demoFeePerYear: '₹1,25,000 / Year (Demo Estimate)',
    careerProspects: ['Software Developer', 'System Administrator', 'Cyber Security Associate', 'Cloud Support Specialist'],
    description: 'Practically grounded 3-year undergraduate computing degree with industry-led labs in virtualization, ethical hacking, and open source development.'
  },
  {
    id: 'bsc-aviation',
    name: 'B.Sc. in Aircraft Maintenance & Aviation Technology',
    degree: 'B.Sc',
    department: 'School of Aeronautical Sciences',
    category: 'Aviation',
    duration: '3 Years (6 Semesters)',
    eligibility: 'Passed 10+2 with Physics and Mathematics with minimum 50% aggregate.',
    minPercentage: 50,
    requiredSubjects: ['Physics', 'Mathematics'],
    keySpecializations: [
      'Airframe & Powerplant Systems',
      'Avionics Navigation & Radar',
      'Aircraft Structural Inspection (NDT)'
    ],
    demoFeePerYear: '₹1,60,000 / Year (Demo Estimate)',
    careerProspects: ['Aircraft Maintenance Technician', 'Aviation Quality Inspector', 'Line Maintenance Specialist', 'Avionics Technician'],
    description: 'Hands-on aviation degree covering DGCA guidelines, real airframe servicing, jet engine disassembly, and aircraft maintenance protocols.'
  }
];

export const STUDENT_SERVICES_LIST: StudentService[] = [
  {
    id: 'srv-fees',
    title: 'Fees & Payment Gateway',
    icon: 'CreditCard',
    description: 'Official tuition structures, semester installments, online ERP payment portal, and UGC refund guidelines.',
    procedure: [
      'Access the HITS ERP portal (erp.hindustanuniv.ac.in) using your Student Registration No.',
      'Select Fee Dues -> Choose Semester or Transport/Hostel Fee.',
      'Pay securely via UPI, Net Banking, or Debit/Credit Card with zero gateway delay.',
      'Download instant stamped official fee receipts for loan and records.'
    ],
    contactEmail: 'accounts@hindustanuniv.ac.in',
    turnaroundTime: 'Instant Digital Receipt',
    documentsNeeded: ['Student ID', 'Admission Confirmation Letter', 'Previous Fee Receipt']
  },
  {
    id: 'srv-lib',
    title: 'Central Library & E-Resources',
    icon: 'BookOpen',
    description: 'Dr. K.C.G. Verghese Central Library: 1,05,000+ volumes, IEEE/ScienceDirect databases. Open Mon-Fri 8:30 AM - 8:00 PM, Sat-Sun 8:30 AM - 4:00 PM.',
    procedure: [
      'Scan RFID Smart Student ID at the turnstile entrance for automated check-in.',
      'Borrow books via self-service RFID kiosk (UG: 4 books for 14 days, PG: 6 books for 30 days).',
      'Access 100+ Digital Library PCs and remote IEEE, ScienceDirect, and DELNET portals 24/7.',
      'Renew borrowed titles online via OPAC before the due date.'
    ],
    contactEmail: 'library@hindustanuniv.ac.in',
    turnaroundTime: 'Instant Access / Online OPAC',
    documentsNeeded: ['University Smart ID Card']
  },
  {
    id: 'srv-timings',
    title: 'College & Shift Timings',
    icon: 'Clock',
    description: 'Class hours: 8:30 AM – 4:10 PM. SBAS Shift I: 8:30 AM – 2:40 PM, Shift II: 1:00 PM – 6:20 PM. Office hours: 9:00 AM – 5:00 PM.',
    procedure: [
      'Check your department-specific timetable on the Student ERP before semester commencement.',
      'Day scholars should board morning university buses between 6:30 AM and 7:45 AM.',
      'Hostel residents must observe in-time curfew of 7:30 PM (Girls) & 8:30 PM (Boys).',
      'Administrative counters operate 9:00 AM to 5:00 PM (Monday to Saturday).'
    ],
    contactEmail: 'deanacademics@hindustanuniv.ac.in',
    turnaroundTime: 'Active Daily as per Academic Calendar',
    documentsNeeded: ['Class Time Table', 'Student ID Card']
  },
  {
    id: 'srv-trans',
    title: 'Transportation & Bus Routes',
    icon: 'Bus',
    description: '60+ GPS-enabled university buses across Chennai (Tambaram, Koyambedu, Central, Adyar, Avadi). Pickups from 6:30 AM, campus return at 4:30 PM & 5:30 PM.',
    procedure: [
      'Review the official Bus Route Chart and select your nearest boarding point.',
      'Submit the Bus Pass Application on the HITS Transport portal.',
      'Complete annual transport fee payment online.',
      'Collect RFID Smart Bus Pass from the Transport Office (Admin Block Ground Floor).'
    ],
    contactEmail: 'transport@hindustanuniv.ac.in',
    turnaroundTime: '2 Working Days',
    documentsNeeded: ['Student ID', 'Proof of Residence', 'Fee Receipt']
  },
  {
    id: 'srv-hostel',
    title: 'Hostel & Residential Life',
    icon: 'Home',
    description: 'Jupiter & Venus (Boys), Kasturba & Susan (Girls). AC/Non-AC 2, 3, 4 sharing & Executive suites (₹97,500 - ₹2,15,000/yr). Curfew: 7:30 PM (Girls) / 8:30 PM (Boys).',
    procedure: [
      'Submit the Hostel Accommodation Form on HITS ERP upon admission confirmation.',
      'Select room preference (Non-AC Dormitory, 3-Sharing, 2-Sharing Attached, or AC Deluxe/Suite).',
      'Pay hostel room rent & 4-meal multi-cuisine mess advance online.',
      'Report to Chief Warden for room allotment, biometric enrollment, and key handover.'
    ],
    contactEmail: 'hosteloffice@hindustanuniv.ac.in',
    turnaroundTime: '1 Working Day',
    documentsNeeded: ['Hostel Admission Slip', 'Medical Fitness Certificate', 'Parent Declaration']
  },
  {
    id: 'srv-cert',
    title: 'Certificate Procedures',
    icon: 'FileText',
    description: 'Apply online for Bonafide certificates, Medium of Instruction, Custodian certificates, and duplicate ID cards.',
    procedure: [
      'Log in to HITS Student ERP with your Student ID.',
      'Go to Service Desk -> Request New Certificate.',
      'Choose the certificate category and upload supporting reason.',
      'Digital e-certificate is generated in 48-72 hours.'
    ],
    contactEmail: 'studentaffairs@hindustanuniv.ac.in',
    turnaroundTime: '2 - 3 Working Days',
    documentsNeeded: ['Student ID Card', 'Fee Clearance Receipt', 'Application Letter']
  },
  {
    id: 'srv-schol',
    title: 'Scholarships & Aid',
    icon: 'Award',
    description: 'Dr. K.C.G. Verghese Merit waivers (up to 100%), Sports quota trials, Defence personnel concessions, and Alumni sibling waivers.',
    procedure: [
      'Submit the Scholarship Application Form during admission.',
      'Attach 12th Board / HITSEEE scorecard or National Sports certificates.',
      'Scholarship Committee reviews and issues tuition concession letter.'
    ],
    contactEmail: 'scholarships@hindustanuniv.ac.in',
    turnaroundTime: '5 - 7 Working Days',
    documentsNeeded: ['Merit Scorecard / Sports Certificates', 'Income Certificate (if applicable)']
  },
  {
    id: 'srv-place',
    title: 'Placements & Career Cell',
    icon: 'Briefcase',
    description: '300+ recruiting partners (Amazon, Airbus, Boeing, Capgemini, TCS), pre-placement bootcamps, and mock interviews.',
    procedure: [
      'Register on the HITSPAT Placement Portal in the 6th semester.',
      'Attend mandatory aptitude, coding, and soft skills bootcamps.',
      'Apply to visiting campus recruitment drives and shortlisted interview slots.'
    ],
    contactEmail: 'placement@hindustanuniv.ac.in',
    turnaroundTime: 'Active throughout final year',
    documentsNeeded: ['Updated Resume', 'Academic Transcript (No Standing Arrears)', 'ID Proof']
  }
];
