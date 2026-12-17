import { UniversityEvent, EventCategory } from '../types';

const STORAGE_EVENTS_KEY = 'hits_university_events_v2';
const STORAGE_ARCHIVE_KEY = 'hits_university_events_archive_v2';
const STORAGE_SIMULATED_OFFSET_KEY = 'hits_events_simulated_day_offset';
const STORAGE_AUTO_DELETE_KEY = 'hits_events_auto_delete_completed';

// Base Pool of University Events with relative offset in days from current date
export interface EventTemplate {
  idSuffix: string;
  title: string;
  category: EventCategory;
  relativeDays: number; // e.g. 0 for today, 1 for tomorrow, 4 for 4 days from now, etc.
  durationDays?: number;
  time: string;
  location: string;
  speakerOrHost: string;
  targetAudience: string;
  description: string;
  agendaItems: string[];
  registrationUrl?: string;
  meetingLink?: string;
  isFeatured?: boolean;
}

// Rich dynamic pool of HITS College Events
export const UNIVERSITY_EVENT_TEMPLATES: EventTemplate[] = [
  {
    idSuffix: 'hitseee-phase2-exam',
    title: 'HITSEEE Online Entrance Examination & Scholarship Assessment',
    category: 'Scholarship & Exam',
    relativeDays: 0, // Today
    durationDays: 3,
    time: '10:00 AM & 2:00 PM Slots (Daily)',
    location: 'Online Proctored & Chennai Campus Computer Labs',
    speakerOrHost: 'Director of Admissions & Controller of Examinations',
    targetAudience: 'Engineering & Technology (B.Tech) Aspirants',
    description: 'All India Online Entrance Examination (HITSEEE) for admissions into B.Tech, B.Arch, and Integrated B.Tech-M.Tech programs across Chennai campus.',
    agendaItems: [
      'Slot 1: Mathematics / Biology, Physics & Chemistry',
      'Slot 2: General Knowledge & English Proficiency',
      'HITSEEE 100% Merit Scholarship Ranking Assessment'
    ],
    registrationUrl: 'https://hindustanuniv.ac.in/hitseee',
    isFeatured: true
  },
  {
    idSuffix: 'webinar-ai-ds-career',
    title: 'Global Career Opportunities in AI, Data Science & Cybersecurity',
    category: 'Webinar / Info Session',
    relativeDays: 1, // Tomorrow
    time: '4:00 PM - 5:30 PM IST',
    location: 'Interactive Live Webinar (Zoom & YouTube Live)',
    speakerOrHost: 'Dr. S. Rajeswari (HOD CSE) & Industry Architects from Amazon AWS & IBM',
    targetAudience: 'Prospective Students & Parents interested in CSE & AI',
    description: 'Join faculty deans and senior industry architects to understand future skills, specialized computing labs at HITS, curriculum highlights, and top placement trends.',
    agendaItems: [
      'Future of Generative AI, MLOps, and Cloud Security',
      'Virtual walkthrough of IBM & Apple Specialized Computing Labs',
      'Live Q&A with Faculty Deans and Alumni'
    ],
    registrationUrl: 'https://zoom.us/webinar/register/hits-ai-2026',
    meetingLink: 'https://zoom.us/j/hits-ai-session',
    isFeatured: true
  },
  {
    idSuffix: 'aerohack-symposium',
    title: 'AeroHack 2026: National Aerospace & Drone Innovation Hackathon',
    category: 'Campus Event',
    relativeDays: 3,
    durationDays: 2,
    time: '9:00 AM - 6:00 PM IST',
    location: 'Aviation Hangar Block & ALSIM Flight Simulator Centre',
    speakerOrHost: 'Dean School of Aeronautical Sciences & DRDO / ISRO Scientists',
    targetAudience: 'Engineering Students, Drone Builders & Robotics Enthusiasts',
    description: '36-hour continuous aviation and robotics hackathon designing next-generation autonomous UAVs, satellite telemetry payloads, and VTOL flight control systems.',
    agendaItems: [
      'Round 1: Autonomous Flight Path & Payload Design',
      'Round 2: Wind Tunnel Aerodynamic Stability Test',
      'Grand Finale: ₹2,50,000 Cash Prize & Startup Incubation Grants'
    ],
    registrationUrl: 'https://hindustanuniv.ac.in/aerohack',
    isFeatured: true
  },
  {
    idSuffix: 'counseling-phase1',
    title: 'HITSEEE Merit Counseling & Seat Allotment (Phase 1)',
    category: 'Admission Key Date',
    relativeDays: 6,
    durationDays: 4,
    time: '9:00 AM - 4:00 PM IST',
    location: 'Central Admissions Office (Padur, OMR) & Online Hybrid Portal',
    speakerOrHost: 'Central Admissions & Counseling Committee',
    targetAudience: 'Rank Holders (HITSEEE Ranks 1 to 5,000)',
    description: 'In-person and online hybrid branch allocation, Dr. KCG Verghese Merit Scholarship verification, and provisional seat confirmation.',
    agendaItems: [
      'Ranks 1 - 1,500: Specialization choice & 100% Scholarship verification',
      'Ranks 1,501 - 3,500: Branch selection & hostel allocation',
      'Ranks 3,501 - 5,000: Merit seat confirmation & fee token submission'
    ],
    registrationUrl: 'https://hindustanuniv.ac.in/counseling',
    isFeatured: true
  },
  {
    idSuffix: 'webinar-aero-aviation',
    title: 'Aeronautical & Aerospace Engineering Masterclass: Future of Flight',
    category: 'Webinar / Info Session',
    relativeDays: 10,
    time: '5:00 PM - 6:30 PM IST',
    location: 'Online Live Broadcast (Cisco Webex)',
    speakerOrHost: 'Dr. G. Ramesh (Dean, Aeronautical Sciences) & Ex-Boeing Chief Engineers',
    targetAudience: 'Class 12th / HSC Students interested in Aeronautical, Aerospace & Avionics',
    description: 'Explore the legacy of Hindustan Aerospace, live Boeing 737 & Hawker aircraft simulators, DGCA AME approvals, and satellite payload design teams.',
    agendaItems: [
      'HITS Aviation Legacy & DGCA Certified Hangars',
      'Aero-design, Wind Tunnels & Drone Technology Research',
      'Aviation Industry Placements with Boeing, Airbus & Rolls-Royce'
    ],
    registrationUrl: 'https://hindustanuniv.ac.in/aero-webinar',
    isFeatured: false
  },
  {
    idSuffix: 'placement-conclave',
    title: 'Industry Connect & Super Dream Placements Conclave',
    category: 'Campus Event',
    relativeDays: 14,
    time: '10:00 AM - 4:00 PM IST',
    location: 'Main Auditorium (Dr. K.C.G. Verghese Hall)',
    speakerOrHost: 'Centre for Training & Placement (CTP) & Tier-1 Corporate Recruiters',
    targetAudience: 'Final Year & Pre-Final Year UG / PG Students',
    description: 'Annual corporate recruitment conclave featuring CXOs from Amazon, Airbus, Microsoft, TCS, Hyundai, and Zoho for direct campus hiring and summer internships.',
    agendaItems: [
      'Keynote: High-Paying Skills in Autonomous Systems & Enterprise AI',
      'Mock Technical Coding & System Design Interviews',
      'Direct Marquee Placement Shortlisting (>15 LPA CTC)'
    ],
    registrationUrl: 'https://hindustanuniv.ac.in/placement-conclave',
    isFeatured: true
  },
  {
    idSuffix: 'nata-arch-counseling',
    title: 'School of Planning & Architecture Portfolio Review & Allotment',
    category: 'Admission Key Date',
    relativeDays: 18,
    time: '10:00 AM - 2:00 PM IST',
    location: 'Architecture Studio Block & Online Video Evaluation',
    speakerOrHost: 'Prof. Sheeba Chander (Dean, Architecture & Design)',
    targetAudience: 'NATA / JEE Main Paper 2 Qualified Candidates',
    description: 'Counseling and creative design assessment for admissions to Council of Architecture (COA) approved 5-year B.Arch and 4-year B.Des programs.',
    agendaItems: [
      'NATA Score & Portfolio Evaluation',
      'Studio Lab Tour (Climate Responsive Lab & FabLab)',
      'Direct Seat Allocation & Scholarship Assessment'
    ],
    registrationUrl: 'https://hindustanuniv.ac.in/architecture-counseling',
    isFeatured: false
  },
  {
    idSuffix: 'webinar-management-law',
    title: 'Hindustan School of Management & Law: Executive Career Insights',
    category: 'Webinar / Info Session',
    relativeDays: 22,
    time: '6:00 PM - 7:15 PM IST',
    location: 'Interactive Webinar (Microsoft Teams)',
    speakerOrHost: 'Director SOM & Bar Council of India Eminent Jurists',
    targetAudience: 'MBA, BBA, BA LLB (Hons), BBA LLB (Hons) Aspirants',
    description: 'Overview of dual specialization MBA programs (FinTech, Aviation Mgmt, Business Analytics) and Moot Court training at School of Law.',
    agendaItems: [
      'Corporate internships and live case-study pedagogy',
      'Moot court championships and legal clinics',
      'Alumni interaction in Fortune 500 companies'
    ],
    registrationUrl: 'https://hindustanuniv.ac.in/mgmt-law-webinar',
    isFeatured: false
  },
  {
    idSuffix: 'freshers-induction',
    title: 'Freshers Orientation & Induction Program: Class of 2026 (UG & PG)',
    category: 'Orientation Schedule',
    relativeDays: 28,
    durationDays: 5,
    time: '9:30 AM - 3:30 PM IST (Daily)',
    location: 'Main University Auditorium (Dr. K.C.G. Verghese Hall), Chennai',
    speakerOrHost: 'Chancellor, Vice-Chancellor, Registrar & Academic Deans',
    targetAudience: 'Newly Admitted Freshers (B.Tech, B.Arch, B.Des, BBA, Law, BCA)',
    description: 'One-week comprehensive campus immersion, faculty interaction, club exhibitions, mentor-mentee pairing, and academic curriculum onboarding.',
    agendaItems: [
      'Day 1: Chancellor Address, Oath Ceremony & University Traditions',
      'Day 2: Departmental Lab Walkthrough & Academic Credit Regulations',
      'Day 3: Campus Life, Sports, Cultural Clubs & Hackathon Intro',
      'Day 4: Innovation Hub, Startup Incubation & Library Access Setup',
      'Day 5: Team Building, Campus Tour & Parent-Faculty Meet'
    ],
    registrationUrl: 'https://hindustanuniv.ac.in/orientation',
    isFeatured: true
  },
  {
    idSuffix: 'research-scholars-colloquium',
    title: 'Postgraduate & Ph.D Research Scholars Induction & Colloquium',
    category: 'Orientation Schedule',
    relativeDays: 35,
    time: '10:00 AM - 1:00 PM IST',
    location: 'PG Seminar Hall, Aviation Block',
    speakerOrHost: 'Dean Research & Sponsored Projects',
    targetAudience: 'M.Tech, MBA, MCA, M.Plan, Ph.D Candidates',
    description: 'Orientation for postgraduate and doctoral scholars on research publications (Scopus/SCI indexed), patent filing assistance, and international exchange programs.',
    agendaItems: [
      'Research Ethics and Scopus Publication Guidelines',
      'Sponsored Research Grants & DST/SERB Funded Labs',
      'Teaching Assistantships & Doctoral Fellowships'
    ],
    isFeatured: false
  },
  {
    idSuffix: 'yugam-cultural-fest',
    title: 'YUGAM 2026: All-India Inter-Collegiate Cultural & Arts Festival',
    category: 'Campus Event',
    relativeDays: 42,
    durationDays: 3,
    time: '10:00 AM - 9:00 PM IST (Daily)',
    location: 'Open Air Theatre (OAT) & Campus Grounds',
    speakerOrHost: 'Student Affairs Council & Celebrity Guests',
    targetAudience: 'All University Students & Inter-Collegiate Participants',
    description: 'The flagship annual youth festival featuring 50+ music, dance, theatre, fashion, and fine arts competitions with participants from 100+ institutions.',
    agendaItems: [
      'Day 1: Western & Classical Music Battle of Bands',
      'Day 2: Choreonite Dance Championship & Fashion Extravaganza',
      'Day 3: Pro-Show Celebrity Musical Night & Award Ceremony'
    ],
    registrationUrl: 'https://hindustanuniv.ac.in/yugam',
    isFeatured: true
  }
];

// Helper to format Date as YYYY-MM-DD
export function formatDateISO(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Helper to format Date nicely
export function formatDisplayDate(startDate: Date, durationDays: number = 1): string {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const startMonth = months[startDate.getMonth()];
  const startDay = startDate.getDate();
  const startYear = startDate.getFullYear();

  if (durationDays <= 1) {
    return `${startMonth} ${String(startDay).padStart(2, '0')}, ${startYear}`;
  }

  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + durationDays - 1);
  const endMonth = months[endDate.getMonth()];
  const endDay = endDate.getDate();
  const endYear = endDate.getFullYear();

  if (startMonth === endMonth && startYear === endYear) {
    return `${startMonth} ${String(startDay).padStart(2, '0')} - ${String(endDay).padStart(2, '0')}, ${startYear}`;
  }

  return `${startMonth} ${startDay} - ${endMonth} ${endDay}, ${endYear}`;
}

// Get simulated current date based on simulated day offset
export function getActiveDate(): Date {
  const offsetStr = localStorage.getItem(STORAGE_SIMULATED_OFFSET_KEY);
  const offsetDays = offsetStr ? parseInt(offsetStr, 10) : 0;
  const now = new Date();
  if (offsetDays !== 0) {
    now.setDate(now.getDate() + offsetDays);
  }
  return now;
}

// Get simulated day offset
export function getSimulatedDayOffset(): number {
  const offsetStr = localStorage.getItem(STORAGE_SIMULATED_OFFSET_KEY);
  return offsetStr ? parseInt(offsetStr, 10) : 0;
}

// Set simulated day offset
export function setSimulatedDayOffset(offsetDays: number): void {
  localStorage.setItem(STORAGE_SIMULATED_OFFSET_KEY, String(offsetDays));
  refreshEventsLifecycle();
}

// Check if auto-delete completed events is enabled
export function isAutoDeleteCompletedEnabled(): boolean {
  const val = localStorage.getItem(STORAGE_AUTO_DELETE_KEY);
  return val === null ? true : val === 'true';
}

// Toggle auto-delete setting
export function setAutoDeleteCompletedEnabled(enabled: boolean): void {
  localStorage.setItem(STORAGE_AUTO_DELETE_KEY, String(enabled));
  refreshEventsLifecycle();
}

// Compute dynamic status and time tag for an event (accounting for multi-day durations)
export function computeEventStatusAndUrgency(eventDateStr: string, activeToday: Date, durationDays: number = 1): {
  status: UniversityEvent['status'];
  urgencyLabel: string;
  daysDiff: number;
  isToday: boolean;
  isPast: boolean;
} {
  const activeDateOnly = new Date(activeToday.getFullYear(), activeToday.getMonth(), activeToday.getDate());
  const [y, m, d] = eventDateStr.split('-').map(Number);
  const startDateObj = new Date(y, m - 1, d);
  const effectiveDuration = Math.max(1, durationDays || 1);
  const endDateObj = new Date(startDateObj);
  endDateObj.setDate(endDateObj.getDate() + effectiveDuration - 1);

  const diffStartMs = startDateObj.getTime() - activeDateOnly.getTime();
  const startDaysDiff = Math.round(diffStartMs / (1000 * 60 * 60 * 24));

  const diffEndMs = endDateObj.getTime() - activeDateOnly.getTime();
  const endDaysDiff = Math.round(diffEndMs / (1000 * 60 * 60 * 24));

  // The event is over if the end date has strictly passed
  if (endDaysDiff < 0) {
    return {
      status: 'Completed',
      urgencyLabel: 'Completed',
      daysDiff: endDaysDiff,
      isToday: false,
      isPast: true
    };
  } else if (startDaysDiff <= 0 && endDaysDiff >= 0) {
    return {
      status: 'Live Now',
      urgencyLabel: effectiveDuration > 1 ? `Live (Day ${Math.abs(startDaysDiff) + 1}/${effectiveDuration})` : 'Live Today',
      daysDiff: 0,
      isToday: true,
      isPast: false
    };
  } else if (startDaysDiff === 1) {
    return {
      status: 'Registration Open',
      urgencyLabel: 'Starts Tomorrow',
      daysDiff: 1,
      isToday: false,
      isPast: false
    };
  } else if (startDaysDiff <= 3) {
    return {
      status: 'Registration Open',
      urgencyLabel: `In ${startDaysDiff} Days`,
      daysDiff: startDaysDiff,
      isToday: false,
      isPast: false
    };
  } else if (startDaysDiff <= 7) {
    return {
      status: 'Upcoming',
      urgencyLabel: `Next Week (${startDaysDiff} days)`,
      daysDiff: startDaysDiff,
      isToday: false,
      isPast: false
    };
  } else if (startDaysDiff <= 14) {
    return {
      status: 'Upcoming',
      urgencyLabel: `In 2 Weeks`,
      daysDiff: startDaysDiff,
      isToday: false,
      isPast: false
    };
  } else {
    return {
      status: 'Upcoming',
      urgencyLabel: `In ${startDaysDiff} Days`,
      daysDiff: startDaysDiff,
      isToday: false,
      isPast: false
    };
  }
}

// Generate base events from templates based on reference date
export function generateRollingEvents(baseDate: Date): UniversityEvent[] {
  return UNIVERSITY_EVENT_TEMPLATES.map((tpl) => {
    const evtDate = new Date(baseDate);
    evtDate.setDate(evtDate.getDate() + tpl.relativeDays);

    const dateStr = formatDateISO(evtDate);
    const displayDate = formatDisplayDate(evtDate, tpl.durationDays || 1);
    const { status } = computeEventStatusAndUrgency(dateStr, baseDate, tpl.durationDays || 1);

    return {
      id: `evt-${tpl.idSuffix}`,
      title: tpl.title,
      category: tpl.category,
      date: dateStr,
      durationDays: tpl.durationDays || 1,
      displayDate,
      time: tpl.time,
      location: tpl.location,
      speakerOrHost: tpl.speakerOrHost,
      targetAudience: tpl.targetAudience,
      description: tpl.description,
      agendaItems: tpl.agendaItems,
      registrationUrl: tpl.registrationUrl,
      meetingLink: tpl.meetingLink,
      isFeatured: tpl.isFeatured,
      status
    };
  });
}

// Event Change Listeners
type EventsListener = (events: UniversityEvent[], archived: UniversityEvent[]) => void;
const listeners: Set<EventsListener> = new Set();

export function subscribeToEvents(callback: EventsListener): () => void {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function notifyListeners(events: UniversityEvent[], archived: UniversityEvent[]) {
  // Defer notification so callbacks never trigger setState synchronously during any component's render phase
  setTimeout(() => {
    listeners.forEach((cb) => {
      try {
        cb(events, archived);
      } catch (e) {
        console.error('Error notifying event listener:', e);
      }
    });
  }, 0);
}

// Safely retrieve current active events from localStorage without triggering side-effects or notifying listeners
export function getStoredActiveEvents(): UniversityEvent[] {
  try {
    const rawEvents = localStorage.getItem(STORAGE_EVENTS_KEY);
    if (rawEvents) {
      const parsed = JSON.parse(rawEvents);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to parse stored events:', e);
  }
  return generateRollingEvents(getActiveDate());
}

// Safely retrieve current archived events from localStorage without triggering side-effects
export function getStoredArchivedEvents(): UniversityEvent[] {
  try {
    const rawArchive = localStorage.getItem(STORAGE_ARCHIVE_KEY);
    if (rawArchive) {
      const parsed = JSON.parse(rawArchive);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to parse stored archive:', e);
  }
  return [];
}

// Core Engine: Load, Auto-Prune Completed Events, Auto-Schedule Upcoming, and Save
export function refreshEventsLifecycle(notify: boolean = true): {
  activeEvents: UniversityEvent[];
  archivedEvents: UniversityEvent[];
  deletedCount: number;
  addedCount: number;
} {
  const activeToday = getActiveDate();
  const autoDelete = isAutoDeleteCompletedEnabled();

  let storedEvents: UniversityEvent[] = [];
  let storedArchive: UniversityEvent[] = [];

  try {
    const rawEvents = localStorage.getItem(STORAGE_EVENTS_KEY);
    if (rawEvents) {
      storedEvents = JSON.parse(rawEvents);
    }
  } catch (e) {
    console.error('Failed to parse stored events:', e);
  }

  try {
    const rawArchive = localStorage.getItem(STORAGE_ARCHIVE_KEY);
    if (rawArchive) {
      storedArchive = JSON.parse(rawArchive);
    }
  } catch (e) {
    console.error('Failed to parse stored archive:', e);
  }

  // If initial load or storage empty, seed with rolling templates
  if (!storedEvents || storedEvents.length === 0) {
    storedEvents = generateRollingEvents(activeToday);
  }

  // Check each event against activeToday - automatically remove completed events whose dates are over
  const remainingActive: UniversityEvent[] = [];
  let newlyArchived: UniversityEvent[] = [];

  storedEvents.forEach((evt) => {
    const { status, isPast } = computeEventStatusAndUrgency(evt.date, activeToday, (evt as any).durationDays || 1);
    const updatedEvt: UniversityEvent = {
      ...evt,
      status
    };

    if (isPast) {
      // Event is over / dates over: automatically remove from active list
      newlyArchived.push(updatedEvt);
    } else {
      // Only keep active / upcoming / today events
      remainingActive.push(updatedEvt);
    }
  });

  // Update archive
  if (newlyArchived.length > 0) {
    const archiveMap = new Map<string, UniversityEvent>();
    storedArchive.forEach(item => archiveMap.set(item.id, item));
    newlyArchived.forEach(item => archiveMap.set(item.id, item));
    storedArchive = Array.from(archiveMap.values());
  }

  // Next Upcoming Events Auto-Filler:
  // If active events count drops below 6, automatically roll in future templates so prospective students always have a rich calendar
  let addedCount = 0;
  if (remainingActive.length < 6) {
    const existingIds = new Set(remainingActive.map(e => e.id));
    const templates = UNIVERSITY_EVENT_TEMPLATES;

    // Find the latest date among remaining active events
    let latestDate = new Date(activeToday);
    remainingActive.forEach(e => {
      const [y, m, d] = e.date.split('-').map(Number);
      const ed = new Date(y, m - 1, d);
      if (ed > latestDate) latestDate = ed;
    });

    templates.forEach((tpl) => {
      // Create a forward rolled instance if not present
      if (!existingIds.has(`evt-${tpl.idSuffix}`)) {
        latestDate.setDate(latestDate.getDate() + 4); // Spaced out
        const dateStr = formatDateISO(latestDate);
        const displayDate = formatDisplayDate(latestDate, tpl.durationDays || 1);
        const { status } = computeEventStatusAndUrgency(dateStr, activeToday, tpl.durationDays || 1);

        const newEvt: UniversityEvent = {
          id: `evt-${tpl.idSuffix}-${dateStr}`,
          title: tpl.title,
          category: tpl.category,
          date: dateStr,
          durationDays: tpl.durationDays || 1,
          displayDate,
          time: tpl.time,
          location: tpl.location,
          speakerOrHost: tpl.speakerOrHost,
          targetAudience: tpl.targetAudience,
          description: tpl.description,
          agendaItems: tpl.agendaItems,
          registrationUrl: tpl.registrationUrl,
          meetingLink: tpl.meetingLink,
          isFeatured: tpl.isFeatured,
          status
        };

        remainingActive.push(newEvt);
        existingIds.add(newEvt.id);
        addedCount++;
      }
    });
  }

  // Sort remaining active events chronologically by date
  remainingActive.sort((a, b) => a.date.localeCompare(b.date));

  // Save back to localStorage
  try {
    localStorage.setItem(STORAGE_EVENTS_KEY, JSON.stringify(remainingActive));
    localStorage.setItem(STORAGE_ARCHIVE_KEY, JSON.stringify(storedArchive));
  } catch (e) {
    console.error('Failed to persist events:', e);
  }

  if (notify) {
    notifyListeners(remainingActive, storedArchive);
  }

  return {
    activeEvents: remainingActive,
    archivedEvents: storedArchive,
    deletedCount: newlyArchived.length,
    addedCount
  };
}

// Add a custom college event
export function addCustomCollegeEvent(eventData: Omit<UniversityEvent, 'id' | 'status' | 'displayDate'> & { date: string }): UniversityEvent {
  const activeToday = getActiveDate();
  const [y, m, d] = eventData.date.split('-').map(Number);
  const eventDateObj = new Date(y, m - 1, d);
  const displayDate = formatDisplayDate(eventDateObj, 1);
  const { status } = computeEventStatusAndUrgency(eventData.date, activeToday);

  const newEvent: UniversityEvent = {
    ...eventData,
    id: `custom-evt-${Date.now()}`,
    displayDate,
    status
  };

  const { activeEvents, archivedEvents } = refreshEventsLifecycle();
  const updatedList = [...activeEvents, newEvent];
  updatedList.sort((a, b) => a.date.localeCompare(b.date));

  try {
    localStorage.setItem(STORAGE_EVENTS_KEY, JSON.stringify(updatedList));
  } catch (e) {
    console.error('Failed to save custom event:', e);
  }

  notifyListeners(updatedList, archivedEvents);
  return newEvent;
}

// Delete an event manually
export function deleteCollegeEvent(eventId: string): boolean {
  const { activeEvents, archivedEvents } = refreshEventsLifecycle();
  const filtered = activeEvents.filter(e => e.id !== eventId);
  const filteredArchive = archivedEvents.filter(e => e.id !== eventId);

  try {
    localStorage.setItem(STORAGE_EVENTS_KEY, JSON.stringify(filtered));
    localStorage.setItem(STORAGE_ARCHIVE_KEY, JSON.stringify(filteredArchive));
  } catch (e) {
    console.error('Failed to delete event:', e);
  }

  notifyListeners(filtered, filteredArchive);
  return true;
}

// Clear archive
export function purgeCompletedEventsArchive(): void {
  try {
    localStorage.removeItem(STORAGE_ARCHIVE_KEY);
  } catch (e) {
    console.error('Failed to clear archive:', e);
  }
  const { activeEvents } = refreshEventsLifecycle();
  notifyListeners(activeEvents, []);
}

// Reset all events to fresh dynamic rolling schedule relative to active date
export function resetUniversityEventsToDefaults(): UniversityEvent[] {
  const activeToday = getActiveDate();
  const freshEvents = generateRollingEvents(activeToday);
  freshEvents.sort((a, b) => a.date.localeCompare(b.date));

  try {
    localStorage.setItem(STORAGE_EVENTS_KEY, JSON.stringify(freshEvents));
    localStorage.removeItem(STORAGE_ARCHIVE_KEY);
  } catch (e) {
    console.error('Failed to reset events:', e);
  }

  notifyListeners(freshEvents, []);
  return freshEvents;
}
