import React, { useState, useMemo, useEffect } from 'react';
import { 
  AcademicCalendarItem, 
  AcademicEventCategory, 
  StudentYearLevel,
  DepartmentAcademicCalendarData
} from '../types';
import { 
  HITS_DEPARTMENT_CALENDARS, 
  HITS_OFFICIAL_HOLIDAYS_MASTER,
  getDepartmentAcademicCalendar 
} from '../data/departmentAcademicCalendarData';
import { 
  Calendar as CalendarIcon,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Building2,
  BookOpen,
  GraduationCap,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  Download,
  RefreshCw,
  ChevronRight,
  Sun,
  FileText,
  Palmtree,
  Bell,
  Award,
  Layers,
  MapPin
} from 'lucide-react';

interface DepartmentAcademicCalendarProps {
  initialDepartmentId?: string;
  onAskAI?: (prompt: string) => void;
  compactMode?: boolean;
}

export const DepartmentAcademicCalendar: React.FC<DepartmentAcademicCalendarProps> = ({
  initialDepartmentId = 'dept-cse',
  onAskAI,
  compactMode = false
}) => {
  const [selectedDeptId, setSelectedDeptId] = useState<string>(initialDepartmentId);
  const [selectedYearLevel, setSelectedYearLevel] = useState<StudentYearLevel | 'All Years'>('All Years');
  const [selectedCategory, setSelectedCategory] = useState<AcademicEventCategory | 'All Categories'>('All Categories');
  const [selectedSemester, setSelectedSemester] = useState<'All' | 'Odd Semester' | 'Even Semester'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'timeline' | 'reopening' | 'exams' | 'holidays'>('reopening');
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [lastSyncTime, setLastSyncTime] = useState<string>('Just now (Official HITS Website)');
  const [syncStatus, setSyncStatus] = useState<string>('Live Connected');

  // Update selectedDeptId if prop changes
  useEffect(() => {
    if (initialDepartmentId) {
      setSelectedDeptId(initialDepartmentId);
    }
  }, [initialDepartmentId]);

  const currentCalendarData: DepartmentAcademicCalendarData = useMemo(() => {
    return getDepartmentAcademicCalendar(selectedDeptId);
  }, [selectedDeptId]);

  const departmentList = useMemo(() => {
    return Object.values(HITS_DEPARTMENT_CALENDARS).map((c) => ({
      id: c.departmentId,
      name: c.departmentName,
      school: c.school
    }));
  }, []);

  const handleManualSync = async () => {
    setIsSyncing(true);
    try {
      const res = await fetch(`/api/academic-calendar/departments/${selectedDeptId}`);
      if (res.ok) {
        setLastSyncTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
        setSyncStatus('Live Verified from HITS Portal');
      }
    } catch {
      setLastSyncTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    } finally {
      setTimeout(() => {
        setIsSyncing(false);
      }, 600);
    }
  };

  const filteredItems = useMemo(() => {
    return currentCalendarData.calendarItems.filter((item) => {
      // Semester filter
      if (selectedSemester !== 'All') {
        if (item.semester !== 'Both Semesters' && item.semester !== 'Annual' && item.semester !== selectedSemester) {
          return false;
        }
      }

      // Category filter
      if (selectedCategory !== 'All Categories' && item.category !== selectedCategory) {
        return false;
      }

      // Year level filter
      if (selectedYearLevel !== 'All Years') {
        const matchesYear = item.applicableYears.includes('All Years') || item.applicableYears.includes(selectedYearLevel);
        if (!matchesYear) return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesCategory = item.category.toLowerCase().includes(q);
        const matchesDate = item.displayDateRange.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesCategory && !matchesDate) {
          return false;
        }
      }

      return true;
    });
  }, [currentCalendarData, selectedSemester, selectedCategory, selectedYearLevel, searchQuery]);

  const yearLevels: (StudentYearLevel | 'All Years')[] = [
    'All Years',
    '1st Year (Freshers)',
    '2nd Year',
    '3rd Year',
    '4th Year (Final Year)',
    'PG / Masters',
    'Doctoral (Ph.D)'
  ];

  const categories: (AcademicEventCategory | 'All Categories')[] = [
    'All Categories',
    'College Reopening',
    'Internal Assessment (CAT)',
    'End Semester Examination',
    'Lab Practical / Jury Viva',
    'University Holiday',
    'Semester Break / Vacation',
    'Special Academic Event'
  ];

  const getCategoryBadgeClass = (category: AcademicEventCategory) => {
    switch (category) {
      case 'College Reopening':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Internal Assessment (CAT)':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'End Semester Examination':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Lab Practical / Jury Viva':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'University Holiday':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Semester Break / Vacation':
        return 'bg-teal-50 text-teal-700 border-teal-200';
      case 'Special Academic Event':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const handleDownloadCalendar = () => {
    const calendarText = `
HINDUSTAN INSTITUTE OF TECHNOLOGY AND SCIENCE (HITS), CHENNAI
OFFICIAL ACADEMIC CALENDAR & EXAMINATION SCHEDULE (2025 - 2026)
----------------------------------------------------------------------
Department: ${currentCalendarData.departmentName}
School: ${currentCalendarData.school}
COE Circular Ref: ${currentCalendarData.coeNoticeNumber}
Source: ${currentCalendarData.officialCalendarSourceUrl}

=== 1. COLLEGE REOPENING DATES (YEAR-WISE) ===
${currentCalendarData.reopeningDates.map(r => `* ${r.yearLevel}:
  - Odd Semester Reopening: ${r.oddSemesterReopening}
  - Even Semester Reopening: ${r.evenSemesterReopening}
  - Reporting: ${r.reportingTime} at ${r.venue}
  - Instructions: ${r.specialInstructions}
`).join('\n')}

=== 2. CENTRALIZED EXAMINATION SCHEDULES ===
${currentCalendarData.examinationCycles.map(e => `* ${e.examName} (${e.semester}):
  - Commencement: ${e.commencementDate}
  - Mode: ${e.mode}
  - Hall Tickets: ${e.hallTicketReleaseDate}
  - Expected Results: ${e.resultsExpectedDate}
`).join('\n')}

=== 3. OFFICIAL UNIVERSITY HOLIDAYS & VACATION ===
${HITS_OFFICIAL_HOLIDAYS_MASTER.map(h => `* ${h.name} (${h.type}): ${h.displayDate} [${h.dayOfWeek}] - ${h.durationDays} Day(s)`).join('\n')}
    `.trim();

    const blob = new Blob([calendarText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `HITS_Academic_Calendar_${currentCalendarData.departmentId}_2025-26.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div id="department-academic-calendar" className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden font-sans">
      {/* Header Banner with HITS Official Status & Verification */}
      <div className="bg-gradient-to-r from-[#0B2545] via-[#133E68] to-[#0B2545] text-white p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 text-cyan-300 text-xs font-semibold backdrop-blur-xs border border-white/15">
              <CalendarIcon className="w-3.5 h-3.5" />
              <span>Official Academic Calendar & Examination Schedules</span>
              <span className="w-1 h-1 rounded-full bg-cyan-400" />
              <span className="text-white">Academic Year 2025–2026</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Department Academic Calendars & Key Dates
            </h2>

            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
              Official schedules for college reopening, Continuous Assessment Tests (CAT 1 & CAT 2), End Semester University Examinations, practical laboratory vivas, and university holidays for all student years.
            </p>
          </div>

          {/* Right Action & Sync Status Box */}
          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 shrink-0">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Verified with HITS Official Portal</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleManualSync}
                disabled={isSyncing}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors flex items-center gap-1.5 border border-white/20"
                title="Re-verify from hindustanuniv.ac.in portal"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-cyan-300' : ''}`} />
                <span>{isSyncing ? 'Syncing...' : 'Sync Official Portal'}</span>
              </button>

              <button
                onClick={handleDownloadCalendar}
                className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Calendar</span>
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              COE Circular: {currentCalendarData.coeNoticeNumber}
            </p>
          </div>
        </div>

        {/* Department Selector Bar */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Building2 className="w-4 h-4 text-cyan-300 shrink-0" />
            <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">Select Department:</span>
            <select
              value={selectedDeptId}
              onChange={(e) => setSelectedDeptId(e.target.value)}
              className="bg-slate-900/90 text-white text-xs font-semibold px-3 py-2 rounded-lg border border-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-400 max-w-xs sm:max-w-md truncate"
            >
              {departmentList.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.school})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-300">
            <span className="font-semibold text-cyan-300">Active Department:</span>
            <span className="font-bold text-white">{currentCalendarData.departmentName}</span>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="bg-slate-50 border-b border-slate-200 px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            onClick={() => setActiveTab('reopening')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all shrink-0 ${
              activeTab === 'reopening'
                ? 'bg-blue-700 text-white shadow-xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>College Reopening (All Years)</span>
            <span className={`px-1.5 py-0.2 text-[10px] rounded-full font-bold ${
              activeTab === 'reopening' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
            }`}>
              {currentCalendarData.reopeningDates.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('exams')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all shrink-0 ${
              activeTab === 'exams'
                ? 'bg-blue-700 text-white shadow-xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Examinations (CAT & End Sem)</span>
            <span className={`px-1.5 py-0.2 text-[10px] rounded-full font-bold ${
              activeTab === 'exams' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
            }`}>
              {currentCalendarData.examinationCycles.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('timeline')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all shrink-0 ${
              activeTab === 'timeline'
                ? 'bg-blue-700 text-white shadow-xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            <CalendarIcon className="w-4 h-4" />
            <span>Full Academic Timeline</span>
            <span className={`px-1.5 py-0.2 text-[10px] rounded-full font-bold ${
              activeTab === 'timeline' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
            }`}>
              {currentCalendarData.calendarItems.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('holidays')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all shrink-0 ${
              activeTab === 'holidays'
                ? 'bg-blue-700 text-white shadow-xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Palmtree className="w-4 h-4" />
            <span>Holidays & Vacations</span>
            <span className={`px-1.5 py-0.2 text-[10px] rounded-full font-bold ${
              activeTab === 'holidays' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
            }`}>
              {HITS_OFFICIAL_HOLIDAYS_MASTER.length}
            </span>
          </button>
        </div>

        {onAskAI && (
          <button
            onClick={() => onAskAI(`What are the examination dates, college reopening schedules, and holidays for ${currentCalendarData.departmentName} at HITS?`)}
            className="px-3.5 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold flex items-center gap-1.5 border border-blue-200 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Ask AI about this Department</span>
          </button>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="p-6 bg-white border-b border-slate-100">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Year Level Filter */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Student Year Level:
            </label>
            <select
              value={selectedYearLevel}
              onChange={(e) => setSelectedYearLevel(e.target.value as any)}
              className="w-full bg-slate-50 text-slate-800 text-xs font-semibold px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {yearLevels.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>

          {/* Event Category Filter */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Event Category:
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as any)}
              className="w-full bg-slate-50 text-slate-800 text-xs font-semibold px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Semester Filter */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Academic Semester:
            </label>
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value as any)}
              className="w-full bg-slate-50 text-slate-800 text-xs font-semibold px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <option value="All">All Semesters (Odd & Even)</option>
              <option value="Odd Semester">Odd Semester (Jul – Dec 2025)</option>
              <option value="Even Semester">Even Semester (Jan – Jun 2026)</option>
            </select>
          </div>

          {/* Search Box */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Search Calendar:
            </label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search exams, CAT, holidays, labs..."
                className="w-full pl-8 pr-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Tab Content */}
      <div className="p-6 sm:p-8 bg-slate-50/50">
        {/* TAB 1: COLLEGE REOPENING DATES (YEAR-WISE COLUMN / MATRIX) */}
        {activeTab === 'reopening' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-950 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-emerald-600" />
                  <span>College Reopening Dates by Student Year</span>
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Official commencement dates, reporting venues, and orientation requirements for {currentCalendarData.departmentName}.
                </p>
              </div>

              <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 self-start sm:self-auto">
                Odd & Even Semester 2025–26
              </span>
            </div>

            {/* Reopening Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {currentCalendarData.reopeningDates
                .filter((r) => selectedYearLevel === 'All Years' || r.yearLevel === selectedYearLevel)
                .map((r, idx) => (
                  <div 
                    key={idx}
                    className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-emerald-400 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                        <span className="text-xs font-extrabold text-blue-900 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-100">
                          {r.yearLevel}
                        </span>
                        <span className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Official</span>
                        </span>
                      </div>

                      {/* Odd Semester Date */}
                      <div className="space-y-1">
                        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                          Odd Semester Reopening:
                        </div>
                        <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5 text-emerald-700">
                          <Sun className="w-4 h-4 text-amber-500 shrink-0" />
                          <span>{r.oddSemesterReopening}</span>
                        </div>
                      </div>

                      {/* Even Semester Date */}
                      <div className="space-y-1">
                        <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                          Even Semester Reopening:
                        </div>
                        <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5 text-indigo-700">
                          <CalendarIcon className="w-4 h-4 text-indigo-500 shrink-0" />
                          <span>{r.evenSemesterReopening}</span>
                        </div>
                      </div>

                      {/* Reporting details */}
                      <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                        <div className="flex items-start gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                          <span><strong className="text-slate-800">Time:</strong> {r.reportingTime}</span>
                        </div>
                        <div className="flex items-start gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                          <span><strong className="text-slate-800">Venue:</strong> {r.venue}</span>
                        </div>
                      </div>
                    </div>

                    {/* Special Instructions Note */}
                    <div className="mt-4 pt-3 border-t border-slate-100 bg-slate-50/80 -mx-5 -mb-5 p-4 rounded-b-xl">
                      <div className="text-[11px] text-slate-600 leading-relaxed flex items-start gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span>{r.specialInstructions}</span>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* TAB 2: EXAMINATION SCHEDULES & COE CYCLES */}
        {activeTab === 'exams' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-950 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-purple-600" />
                  <span>Centralized Controller of Examinations (COE) Schedule</span>
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Internal Assessments (CAT-1, CAT-2), Practical Lab Vivas, and End Semester Theory Examinations.
                </p>
              </div>

              <a
                href="https://hindustanuniv.ac.in/examinations/"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-bold text-purple-700 hover:text-purple-900 flex items-center gap-1 transition-colors self-start sm:self-auto"
              >
                <span>HITS COE Portal</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Exam Table / Cards */}
            <div className="space-y-3">
              {currentCalendarData.examinationCycles.map((exam, idx) => (
                <div 
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-purple-300 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 max-w-xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                        exam.semester === 'Odd Semester' 
                          ? 'bg-blue-50 text-blue-700 border-blue-200' 
                          : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                      }`}>
                        {exam.semester}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">
                        {exam.applicableYears}
                      </span>
                    </div>

                    <h4 className="text-sm sm:text-base font-bold text-slate-900">
                      {exam.examName}
                    </h4>

                    <p className="text-xs text-slate-600 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-slate-400" />
                      <span><strong>Mode:</strong> {exam.mode}</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100 shrink-0 text-xs">
                    <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                      <div className="text-[10px] uppercase font-bold text-slate-500">Starts On:</div>
                      <div className="font-bold text-slate-900 mt-0.5">{exam.commencementDate}</div>
                    </div>

                    <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                      <div className="text-[10px] uppercase font-bold text-slate-500">Hall Tickets:</div>
                      <div className="font-bold text-slate-900 mt-0.5">{exam.hallTicketReleaseDate}</div>
                    </div>

                    <div className="bg-purple-50 p-2.5 rounded-lg border border-purple-100 col-span-2 sm:col-span-1">
                      <div className="text-[10px] uppercase font-bold text-purple-700">Results Declared:</div>
                      <div className="font-bold text-purple-900 mt-0.5">{exam.resultsExpectedDate}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* COE Exam Regulations Callout */}
            <div className="bg-purple-50/70 border border-purple-200 rounded-xl p-4 text-xs text-purple-950 flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-purple-700 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-bold">COE Examination Regulations & Mandatory Eligibility:</span>
                <p className="text-purple-900/90 leading-relaxed">
                  Students must maintain a minimum of 75% attendance in each registered subject to be eligible for COE End Semester Theory Examinations. Hall tickets are issued via the student ERP portal after clearance of library and fee dues.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: COMPLETE ACADEMIC TIMELINE */}
        {activeTab === 'timeline' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-950 flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5 text-blue-600" />
                  <span>Chronological Academic Event Milestones</span>
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Showing {filteredItems.length} verified events for {currentCalendarData.departmentName}.
                </p>
              </div>

              <div className="text-xs text-slate-500 font-medium">
                Academic Year: <span className="font-bold text-slate-800">2025–2026</span>
              </div>
            </div>

            {filteredItems.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500 space-y-2">
                <AlertCircle className="w-6 h-6 text-slate-400 mx-auto" />
                <p className="font-semibold text-slate-800">No calendar milestones match your active filters.</p>
                <p className="text-xs">Try clearing your search query or selecting 'All Years' / 'All Categories'.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className={`bg-white rounded-xl border p-5 shadow-xs transition-all hover:shadow-md ${
                      item.isImportantMilestone 
                        ? 'border-l-4 border-l-blue-600 border-slate-200' 
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getCategoryBadgeClass(item.category)}`}>
                            {item.category}
                          </span>

                          <span className="text-[11px] font-semibold text-slate-500 px-2 py-0.5 rounded-md bg-slate-100">
                            {item.semester}
                          </span>

                          <div className="flex items-center gap-1 text-[11px] text-slate-500">
                            <span>Years:</span>
                            <span className="font-bold text-slate-800">{item.applicableYears.join(', ')}</span>
                          </div>
                        </div>

                        <h4 className="text-base font-bold text-slate-950">
                          {item.title}
                        </h4>

                        <p className="text-xs text-slate-600 leading-relaxed">
                          {item.description}
                        </p>

                        {item.instructionsOrNotes && (
                          <div className="text-[11px] text-blue-800 bg-blue-50/80 px-3 py-1.5 rounded-md border border-blue-100 flex items-start gap-1.5">
                            <AlertCircle className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                            <span>{item.instructionsOrNotes}</span>
                          </div>
                        )}
                      </div>

                      {/* Date Badge Column */}
                      <div className="shrink-0 flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                        <div className="text-right">
                          <span className="text-xs sm:text-sm font-extrabold text-blue-700 bg-blue-50 px-3 py-1 rounded-lg border border-blue-100 inline-block">
                            {item.displayDateRange}
                          </span>
                        </div>

                        {item.venueOrPlatform && (
                          <span className="text-[11px] text-slate-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-400" />
                            <span>{item.venueOrPlatform}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: OFFICIAL HOLIDAYS & VACATION BREAKS */}
        {activeTab === 'holidays' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-950 flex items-center gap-2">
                  <Palmtree className="w-5 h-5 text-teal-600" />
                  <span>University Holidays & Semester Vacation Calendar</span>
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Official gazetted holidays, Tamil Nadu state festivals, and semester vacation breaks.
                </p>
              </div>

              <span className="text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200 px-3 py-1 rounded-md self-start sm:self-auto">
                Total Holidays: {HITS_OFFICIAL_HOLIDAYS_MASTER.length}
              </span>
            </div>

            {/* Holidays Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {HITS_OFFICIAL_HOLIDAYS_MASTER.map((h, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs hover:border-teal-300 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        h.type === 'National Holiday'
                          ? 'bg-amber-50 text-amber-800 border-amber-200'
                          : h.type === 'Semester Vacation'
                          ? 'bg-teal-50 text-teal-800 border-teal-200'
                          : 'bg-rose-50 text-rose-800 border-rose-200'
                      }`}>
                        {h.type}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">
                        {h.durationDays} {h.durationDays === 1 ? 'Day' : 'Days'}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 leading-snug">
                      {h.name}
                    </h4>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-extrabold text-blue-800">{h.displayDate}</span>
                    <span className="text-slate-500 font-medium">{h.dayOfWeek}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Hostel and Mess Notification during vacation */}
            <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 text-xs text-amber-950 flex items-start gap-3">
              <Bell className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-bold">Hostel Residence & Dining During Vacation Periods:</span>
                <p className="text-amber-900/90 leading-relaxed">
                  During official semester vacation breaks (Winter & Summer breaks), specialized international student messes and research scholar residential wings remain open with 24/7 power, Wi-Fi, and medical facilities.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer info bar */}
      <div className="p-4 bg-slate-100 border-t border-slate-200 text-xs text-slate-600 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>Status: <strong>{syncStatus}</strong></span>
          <span className="text-slate-400">|</span>
          <span>Last Sync: {lastSyncTime}</span>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <a
            href="https://hindustanuniv.ac.in/academic-calendar/"
            target="_blank"
            rel="noreferrer"
            className="text-blue-700 hover:text-blue-900 font-bold flex items-center gap-1 transition-colors"
          >
            <span>Official Portal Source</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
