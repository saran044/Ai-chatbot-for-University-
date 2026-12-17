import React, { useState, useMemo, useEffect } from 'react';
import { PageType, Course } from '../types';
import { HITS_COURSES, STUDENT_SERVICES_LIST } from '../data/coursesData';
import { CourseCard } from '../components/CourseCard';
import { EligibilityChecker } from '../components/EligibilityChecker';
import { AdmissionTimeline } from '../components/AdmissionTimeline';
import { StudentServiceCard } from '../components/StudentServiceCard';
import { OfficialFeesDirectory } from '../components/OfficialFeesDirectory';
import { CampusTimingsAndLibrary } from '../components/CampusTimingsAndLibrary';
import { AdmissionInquiryModal } from '../components/AdmissionInquiryModal';
import { AcademicDepartmentDirectory } from '../components/AcademicDepartmentDirectory';
import { AdmissionApplicationTracker } from '../components/AdmissionApplicationTracker';
import { EventCalendar } from '../components/EventCalendar';
import { PlacementRecordDashboard } from '../components/PlacementRecordDashboard';
import { DepartmentAcademicCalendar } from '../components/DepartmentAcademicCalendar';
import { KnowledgeQualityMonitor } from '../components/KnowledgeQualityMonitor';
import { HITSLogo } from '../components/HITSLogo';
import { LiveSyncStatusBar } from '../components/LiveSyncStatusBar';
import { DeadlineRemindersCard } from '../components/DeadlineRemindersCard';
import { 
  Search, 
  GraduationCap, 
  CheckCircle2, 
  CreditCard, 
  Award, 
  ArrowRight, 
  Sparkles, 
  ShieldAlert, 
  Filter, 
  BookOpen,
  Info,
  Clock,
  ExternalLink,
  UserPlus,
  Building2,
  ShieldCheck,
  Calendar,
  TrendingUp,
  Compass,
  FileCheck
} from 'lucide-react';

interface AdmissionsProps {
  onNavigate: (page: PageType, hash?: string) => void;
  onAskPrompt: (prompt: string) => void;
}

export const Admissions: React.FC<AdmissionsProps> = ({ onNavigate, onAskPrompt }) => {
  const [courseSearch, setCourseSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [heroSearch, setHeroSearch] = useState('');
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [defaultInquiryProgram, setDefaultInquiryProgram] = useState<string>('B.Tech - Artificial Intelligence and Data Science');
  const [knowledgeMonitorOpen, setKnowledgeMonitorOpen] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.toLowerCase();
      return hash.includes('knowledge') || hash.includes('contradiction') || hash.includes('quality-monitor');
    }
    return false;
  });

  // Listen for hash changes to auto-open Knowledge Quality Monitor if navigated via URL hash
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash.includes('knowledge') || hash.includes('contradiction') || hash.includes('quality-monitor')) {
        setKnowledgeMonitorOpen(true);
        setTimeout(() => {
          document.getElementById('knowledge-quality-monitor')?.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const categories = [
    'All',
    'Computing',
    'Aviation',
    'Engineering',
    'Architecture',
    'Management',
    'Law'
  ];

  const filteredCourses = useMemo(() => {
    return HITS_COURSES.filter((course) => {
      const matchesCategory =
        selectedCategory === 'All' || course.category === selectedCategory;
      const matchesSearch =
        course.name.toLowerCase().includes(courseSearch.toLowerCase()) ||
        course.degree.toLowerCase().includes(courseSearch.toLowerCase()) ||
        course.department.toLowerCase().includes(courseSearch.toLowerCase()) ||
        course.keySpecializations.some(s => s.toLowerCase().includes(courseSearch.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [courseSearch, selectedCategory]);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      onAskPrompt(heroSearch);
    }
  };

  const handleQuickQuestionClick = (q: string) => {
    onAskPrompt(q);
  };

  const handleSelectProgramForInquiry = (programName: string) => {
    setDefaultInquiryProgram(programName);
    setInquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Sub-Header Banner */}
      <div className="bg-[#0B2545] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="font-semibold text-slate-200">
              Hindustan Institute of Technology and Science (HITS), Chennai
            </span>
            <span className="hidden md:inline text-slate-400">|</span>
            <span className="hidden md:inline text-slate-300">
              AI Admission Information Portal (Academic Hub)
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <button
              onClick={() => onNavigate('assistant')}
              className="text-cyan-300 hover:text-white font-semibold flex items-center gap-1 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI Assistant</span>
            </button>
            <a
              href="https://hindustanuniv.ac.in"
              target="_blank"
              rel="noreferrer"
              className="text-slate-300 hover:text-white flex items-center gap-1 transition-colors"
            >
              <span>HITS Official Site</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* Real-time official sync status banner */}
        <LiveSyncStatusBar variant="full" />

        {/* HERO SECTION */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 shadow-xs">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 text-blue-800 text-xs font-bold border border-blue-100">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Admissions Academic Catalog 2025–2026</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-tight">
              Everything You Need to Know About HITS Admissions
            </h1>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              “Explore courses, eligibility requirements, admission procedures, fees, scholarships and student services in one place.”
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => setInquiryModalOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
              >
                <UserPlus className="w-4 h-4" />
                <span>Register Admission Inquiry</span>
              </button>
              <button
                onClick={() => onNavigate('assistant', 'journey-simulator')}
                className="px-4 py-2.5 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-cyan-800 border border-cyan-200 font-bold text-xs transition-colors flex items-center gap-1.5"
              >
                <Compass className="w-3.5 h-3.5 text-cyan-600" />
                <span>Admission Roadmap Simulator</span>
              </button>
              <button
                onClick={() => onNavigate('assistant', 'certificate-detector')}
                className="px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs transition-colors flex items-center gap-1.5"
              >
                <FileCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Certificate Error Detector</span>
              </button>
              <button
                onClick={() => {
                  setKnowledgeMonitorOpen(true);
                  setTimeout(() => {
                    document.getElementById('knowledge-quality-monitor')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 font-bold text-xs transition-colors flex items-center gap-1.5"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                <span>Knowledge Quality Monitor (Admin)</span>
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('official-fees-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors flex items-center gap-1.5"
              >
                <CreditCard className="w-3.5 h-3.5 text-blue-600" />
                <span>View Fee Schedules</span>
              </button>
            </div>
          </div>

          {/* Large Search Bar with Instant AI Prompting */}
          <div className="mt-8 max-w-3xl">
            <form onSubmit={handleHeroSearchSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Search HITS admission information, courses, deadlines, fees..."
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 font-medium focus:ring-2 focus:ring-blue-600 focus:outline-none text-sm shadow-inner"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-sm shadow-xs transition-colors shrink-0 flex items-center gap-2"
              >
                <span>Search</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Example Questions Chips */}
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-500 font-semibold">Suggested Inquiries:</span>
              <button
                onClick={() => handleQuickQuestionClick('What is the eligibility for B.Tech CSE at HITS?')}
                className="bg-slate-100 hover:bg-blue-50 hover:text-blue-800 text-slate-700 px-3 py-1 rounded-md border border-slate-200 transition-colors"
              >
                “What is the eligibility for B.Tech CSE?”
              </button>
              <button
                onClick={() => handleQuickQuestionClick('What documents are required for HITS admission verification?')}
                className="bg-slate-100 hover:bg-blue-50 hover:text-blue-800 text-slate-700 px-3 py-1 rounded-md border border-slate-200 transition-colors"
              >
                “What documents are required?”
              </button>
              <button
                onClick={() => handleQuickQuestionClick('How do I apply for admission at HITS Chennai?')}
                className="bg-slate-100 hover:bg-blue-50 hover:text-blue-800 text-slate-700 px-3 py-1 rounded-md border border-slate-200 transition-colors"
              >
                “How do I apply for admission?”
              </button>
            </div>
          </div>
        </div>

        {/* 4+2 CLEAN OVERVIEW CARDS */}
        <div>
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Core Admissions Hub
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950 mt-0.5">
              Explore Admissions & Academic Faculties
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Card 1: Academic Departments Directory */}
            <div 
              onClick={() => {
                const el = document.getElementById('academic-departments-directory');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white border border-slate-200 rounded-xl p-6 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center mb-3 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-slate-900 group-hover:text-indigo-700 transition-colors">
                  Academic Departments
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Searchable faculties across computing, aeronautics, architecture, management, and law with interactive hover-cards.
                </p>
              </div>
              <div className="pt-4 text-xs font-bold text-indigo-700 flex items-center gap-1">
                <span>Browse Departments</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Card 2: Application Tracking */}
            <div 
              onClick={() => {
                const el = document.getElementById('admission-tracking-system');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-slate-900 group-hover:text-emerald-700 transition-colors">
                  Admission Tracking
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Track live status of document verification, HITSEEE scoring, counseling date, and seat allotment.
                </p>
              </div>
              <div className="pt-4 text-xs font-bold text-emerald-700 flex items-center gap-1">
                <span>Track Application</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Card 3: Eligibility */}
            <div 
              onClick={() => {
                const el = document.getElementById('eligibility-checker-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white border border-slate-200 rounded-xl p-6 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-slate-900 group-hover:text-blue-700 transition-colors">
                  Eligibility Checker
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Check eligibility based on academic details. 50% in PCM for B.Tech, NATA for B.Arch, and graduation norms.
                </p>
              </div>
              <div className="pt-4 text-xs font-bold text-blue-700 flex items-center gap-1">
                <span>Test Eligibility</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Card 4: Fees */}
            <div 
              onClick={() => {
                const el = document.getElementById('official-fees-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white border border-slate-200 rounded-xl p-6 hover:border-amber-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center mb-3 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  <CreditCard className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-slate-900 group-hover:text-amber-700 transition-colors">
                  Official Fees & Hostel
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Program tuition breakdown, residential hostel tiers, mess plans, ERP payment modes, and UGC refund matrix.
                </p>
              </div>
              <div className="pt-4 text-xs font-bold text-amber-700 flex items-center gap-1">
                <span>Explore Fees</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Card 5: Admission Events & Webinars Calendar */}
            <div 
              onClick={() => {
                const el = document.getElementById('admissions-event-calendar');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white border border-slate-200 rounded-xl p-6 hover:border-purple-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center mb-3 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <Calendar className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-slate-900 group-hover:text-purple-700 transition-colors">
                  Events & Key Dates
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  HITSEEE exam schedule, counseling deadlines, freshers orientation, and online faculty masterclasses.
                </p>
              </div>
              <div className="pt-4 text-xs font-bold text-purple-700 flex items-center gap-1">
                <span>View Event Calendar</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Card 6: Library & Timings */}
            <div 
              onClick={() => {
                const el = document.getElementById('campus-timings-library-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white border border-slate-200 rounded-xl p-6 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-cyan-50 text-cyan-700 flex items-center justify-center mb-3 group-hover:bg-cyan-600 group-hover:text-white transition-colors">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-slate-900 group-hover:text-cyan-700 transition-colors">
                  Library & Timings
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Central Library hours (Mon-Fri 8:30 AM-8:00 PM), class shifts, university bus schedules, and hostel curfews.
                </p>
              </div>
              <div className="pt-4 text-xs font-bold text-cyan-700 flex items-center gap-1">
                <span>View Timings</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Card: 5-Year Placement Records & Highest Packages */}
            <div 
              onClick={() => {
                const el = document.getElementById('placement-records-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-slate-900 group-hover:text-emerald-700 transition-colors">
                  Placement Records & Packages
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  5-year strictly increasing placement growth graph, highest student packages from each department, and 365+ recruiters.
                </p>
              </div>
              <div className="pt-4 text-xs font-bold text-emerald-700 flex items-center gap-1">
                <span>View Placements</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Card: Department Academic Calendar, Reopening & Exams */}
            <div 
              onClick={() => {
                const el = document.getElementById('department-academic-calendar');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white border border-slate-200 rounded-xl p-6 hover:border-purple-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center mb-3 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <Calendar className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-slate-900 group-hover:text-purple-700 transition-colors">
                  Academic Calendar & Exams
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Year-wise college reopening dates, CAT-1/CAT-2 assessments, COE end-sem exams, and university holidays across all 13 departments.
                </p>
              </div>
              <div className="pt-4 text-xs font-bold text-purple-700 flex items-center gap-1">
                <span>View Academic Calendar</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Card: AI Admission Journey Simulator */}
            <div 
              onClick={() => onNavigate('assistant', 'journey-simulator')}
              className="bg-white border border-slate-200 rounded-xl p-6 hover:border-cyan-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-cyan-50 text-cyan-700 flex items-center justify-center mb-3 group-hover:bg-cyan-600 group-hover:text-white transition-colors">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-slate-900 group-hover:text-cyan-700 transition-colors">
                  Admission Journey Simulator
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Personalized admission planning with eligibility assessment, PCM cutoff evaluation, scholarships, and progress tracker.
                </p>
              </div>
              <div className="pt-4 text-xs font-bold text-cyan-700 flex items-center gap-1">
                <span>Simulate Roadmap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Card: Smart Certificate Error Detector */}
            <div 
              onClick={() => onNavigate('assistant', 'certificate-detector')}
              className="bg-white border border-slate-200 rounded-xl p-6 hover:border-emerald-400 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <FileCheck className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-slate-900 group-hover:text-emerald-700 transition-colors">
                  Smart Certificate Detector
                </h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Upload PDF or images of marks sheets and ID proof to detect scan blurriness, missing seals, and cross-check name/DOB spelling.
                </p>
              </div>
              <div className="pt-4 text-xs font-bold text-emerald-700 flex items-center gap-1">
                <span>Inspect Documents</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Card: AI Admission Assistant */}
            <div 
              onClick={() => onNavigate('assistant')}
              className="bg-gradient-to-br from-blue-900 to-indigo-950 border border-blue-800 text-white rounded-xl p-6 hover:border-cyan-400 hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-white/10 text-cyan-300 flex items-center justify-center mb-3 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-colors">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-base text-white group-hover:text-cyan-300 transition-colors">
                  Ask AI Assistant
                </h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  24/7 intelligent conversational RAG assistant answering any questions regarding HITS admissions.
                </p>
              </div>
              <div className="pt-4 text-xs font-bold text-cyan-300 flex items-center gap-1">
                <span>Launch Assistant</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>

        {/* REAL-TIME ADMISSION APPLICATION TRACKING PROCESS */}
        <AdmissionApplicationTracker
          onAskAI={(prompt) => onAskPrompt(prompt)}
          onOpenInquiry={() => setInquiryModalOpen(true)}
        />

        {/* SEARCHABLE ACADEMIC DEPARTMENTS DIRECTORY (Degree Level & Specialization Filter + Hover-Cards) */}
        <AcademicDepartmentDirectory
          onSelectForInquiry={handleSelectProgramForInquiry}
          onAskAI={(prompt) => onAskPrompt(prompt)}
        />

        {/* 5-YEAR PLACEMENT RECORD DASHBOARD & DEPARTMENT HIGHEST PACKAGES */}
        <PlacementRecordDashboard
          onAskAI={(prompt) => onAskPrompt(prompt)}
          onOpenInquiry={() => setInquiryModalOpen(true)}
          onOpenKnowledgeMonitor={() => setKnowledgeMonitorOpen(prev => !prev)}
        />

        {/* FEATURE 3: KNOWLEDGE QUALITY & CONTRADICTION MONITOR (ADMIN CONTROL HUB) */}
        {knowledgeMonitorOpen && (
          <div id="knowledge-quality-monitor" className="pt-2 animate-in fade-in">
            <KnowledgeQualityMonitor
              onClose={() => setKnowledgeMonitorOpen(false)}
              onNavigateToAdmissions={() => onNavigate('admissions')}
            />
          </div>
        )}

        {/* DEPARTMENT-WISE ACADEMIC CALENDAR, REOPENING & COE EXAMINATION SCHEDULES */}
        <DepartmentAcademicCalendar
          onAskAI={(prompt) => onAskPrompt(prompt)}
        />


        {/* COURSE EXPLORER */}
        <div id="courses" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Academic Offerings
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mt-0.5">
                Course Explorer
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Search accredited undergraduate and postgraduate programs across HITS schools.
              </p>
            </div>

            {/* Search Input for courses */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={courseSearch}
                onChange={(e) => setCourseSearch(e.target.value)}
                placeholder="Filter by course, degree, branch..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-blue-600 focus:outline-none font-medium"
              />
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 shrink-0 mr-1">
              <Filter className="w-3.5 h-3.5" />
              <span>Category:</span>
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-blue-700 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onAskCourseAI={(courseName) =>
                  onAskPrompt(`Tell me the complete details, eligibility, duration, and fee structure for ${courseName} at HITS.`)
                }
              />
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border border-slate-200 text-slate-500 space-y-2">
              <p className="font-semibold text-slate-800">No courses match your filter.</p>
              <p className="text-xs">Try selecting 'All' or searching for another keyword.</p>
            </div>
          )}
        </div>

        {/* INTERACTIVE ELIGIBILITY CHECKER */}
        <EligibilityChecker
          onAskAI={(prompt) => onAskPrompt(prompt)}
        />

        {/* OFFICIAL FEES DIRECTORY & HOSTEL TARIFFS */}
        <OfficialFeesDirectory
          onAskAI={(prompt) => onAskPrompt(prompt)}
        />

        {/* EVENT CALENDAR: KEY ADMISSION DATES, ORIENTATION SCHEDULES & WEBINARS */}
        <EventCalendar
          onAskAI={(prompt) => onAskPrompt(prompt)}
          onOpenInquiry={() => setInquiryModalOpen(true)}
        />

        {/* LOCAL ADMISSION DEADLINE REMINDER NOTIFICATIONS */}
        <div id="deadline-reminders-section">
          <DeadlineRemindersCard />
        </div>

        {/* CAMPUS TIMINGS & CENTRAL LIBRARY DIRECTORY */}
        <CampusTimingsAndLibrary
          onAskAI={(prompt) => onAskPrompt(prompt)}
        />

        {/* 6-STEP ADMISSION PROCESS TIMELINE */}
        <AdmissionTimeline />

        {/* STUDENT SERVICES SECTION */}
        <div className="space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Campus Facilities & Welfare
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mt-0.5">
              Student Services & Amenities
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Official protocols for certificates, hostel life, library, transportation, and placements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STUDENT_SERVICES_LIST.map((srv) => (
              <StudentServiceCard key={srv.id} service={srv} />
            ))}
          </div>
        </div>

        {/* OFFICIAL INFORMATION NOTICE */}
        <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-6 text-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-xs sm:text-sm text-amber-950 uppercase tracking-wide">
                Official Information Accuracy Notice
              </h4>
              <p className="text-xs text-amber-900/80 mt-1 leading-relaxed max-w-3xl">
                “Admission rules, fees, eligibility criteria, deadlines and university procedures may change. This platform should use verified information from official HITS sources.”
              </p>
            </div>
          </div>

          <div className="shrink-0 bg-white/80 border border-amber-200 px-3 py-1.5 rounded-md text-[11px] font-semibold text-amber-900 flex items-center gap-1.5 self-start sm:self-auto">
            <Info className="w-3.5 h-3.5 text-amber-700" />
            <span>Source: HITS Official Information</span>
          </div>
        </div>

        {/* ADMISSION INQUIRY PERSISTENCE MODAL */}
        <AdmissionInquiryModal
          isOpen={inquiryModalOpen}
          onClose={() => setInquiryModalOpen(false)}
          defaultProgram={defaultInquiryProgram}
        />
      </div>
    </div>
  );
};
