import React, { useState, useMemo, useEffect } from 'react';
import { PageType, UniversityEvent } from '../types';
import { HITSLogo } from '../components/HITSLogo';
import { LiveSyncStatusBar } from '../components/LiveSyncStatusBar';
import { refreshEventsLifecycle, subscribeToEvents, getStoredActiveEvents } from '../services/eventLifecycleService';
import { 
  Bot, 
  ArrowRight, 
  Sparkles, 
  GraduationCap, 
  BookOpen, 
  CheckCircle2, 
  CreditCard, 
  Award, 
  FileText, 
  Home as HomeIcon, 
  Briefcase, 
  Search, 
  ShieldCheck, 
  ChevronRight,
  Compass,
  FileCheck,
  Calendar,
  X,
  Zap,
  Layers,
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  Clock
} from 'lucide-react';

interface HomeProps {
  onNavigate: (page: PageType, hash?: string) => void;
  onAskPrompt?: (prompt: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate, onAskPrompt }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeEvents, setActiveEvents] = useState<UniversityEvent[]>(() => {
    return getStoredActiveEvents();
  });

  // Subscribe to live events lifecycle so completed events disappear automatically
  useEffect(() => {
    const init = refreshEventsLifecycle();
    setActiveEvents(init.activeEvents);

    const unsubscribe = subscribeToEvents((live) => {
      setActiveEvents(live);
    });
    return () => unsubscribe();
  }, []);

  const quickStats = [
    { title: '50+ Programs', subtitle: 'UG & PG Courses', icon: BookOpen },
    { title: '24/7 AI Guidance', subtitle: 'Verified Answers', icon: Bot },
    { title: 'Instant Eligibility', subtitle: 'Cutoffs & Criteria', icon: CheckCircle2 },
    { title: 'Direct Portals', subtitle: 'Fees, Hostel & Aid', icon: Sparkles }
  ];

  const categories = [
    'All',
    'Admissions & Exams',
    'Courses & Degrees',
    'Fees & Hostels',
    'Eligibility',
    'Scholarships',
    'Certificates',
    'Placements'
  ];

  const featureCards = [
    {
      id: 'admissions',
      category: 'Admissions & Exams',
      icon: GraduationCap,
      title: 'Admissions & HITSEEE',
      desc: 'HITSEEE entrance exam, online registration, merit counseling, international NRI admissions, and step-by-step guidance.',
      prompt: 'What is the complete admission process and HITSEEE exam details at HITS?',
      targetHash: 'admissions-timeline',
      tag: 'Admissions & Entrance'
    },
    {
      id: 'courses',
      category: 'Courses & Degrees',
      icon: BookOpen,
      title: 'Academic Programs',
      desc: 'Top-ranked programs in Computing (AI/ML, Data Science, Cyber), Aeronautical, Aerospace, B.Arch, Management, and Law.',
      prompt: 'What undergraduate engineering and architecture courses are offered at HITS?',
      targetHash: 'courses',
      tag: '50+ Degrees'
    },
    {
      id: 'eligibility',
      category: 'Eligibility',
      icon: CheckCircle2,
      title: 'Eligibility Checker',
      desc: 'Interactive qualification calculator for 10+2 marks (PCM/PCB), NATA scores, and national entrance percentiles.',
      prompt: 'What is the eligibility criteria for B.Tech CSE and B.Arch programs at HITS?',
      targetHash: 'eligibility-calculator',
      tag: 'Interactive Tool'
    },
    {
      id: 'fees',
      category: 'Fees & Hostels',
      icon: CreditCard,
      title: 'Tuition & College Fees',
      desc: 'Transparent semester tuition fee structures, lab deposits, installment options, and official UGC refund guidelines.',
      prompt: 'What is the fee structure and installment payment options at HITS?',
      targetHash: 'official-fees-section',
      tag: 'Official Schedule'
    },
    {
      id: 'hostel',
      category: 'Fees & Hostels',
      icon: HomeIcon,
      title: 'Hostel & Residential Life',
      desc: 'Jupiter & Venus (Boys), Kasturba & Susan (Girls) student residences with AC/Non-AC rooms, Wi-Fi, laundry, and 4-meal buffet dining.',
      prompt: 'What are the hostel facilities, room types, and mess fees at HITS?',
      targetHash: 'official-fees-section',
      tag: 'Jupiter / Venus / Susan'
    },
    {
      id: 'scholarships',
      category: 'Scholarships',
      icon: Award,
      title: 'Scholarships & Waivers',
      desc: 'Dr. K.C.G. Verghese Merit Scholarships up to 100% tuition waiver, Sports quota, Defence ward concessions, and merit awards.',
      prompt: 'What scholarships and fee waivers are available at HITS Chennai?',
      targetHash: 'scholarships',
      tag: 'Up to 100% Waiver'
    },
    {
      id: 'certificates',
      category: 'Certificates',
      icon: FileText,
      title: 'Student Certificates & Services',
      desc: 'Procedures for obtaining Bonafide certificates, Medium of Instruction, Transfer Certificates, and duplicate ID cards.',
      prompt: 'How do I apply for a Bonafide Certificate or Medium of Instruction at HITS?',
      targetHash: 'student-services',
      tag: 'Fast Approvals'
    },
    {
      id: 'placements',
      category: 'Placements',
      icon: Briefcase,
      title: 'Placements & Campus Drives',
      desc: 'Top recruiters including Airbus, Boeing, Amazon, Caterpillar, L&T, Zoho, and final-year campus drives.',
      prompt: 'What are the companies recruiting final year students and what packages are offered at HITS?',
      targetHash: 'placement-statistics',
      tag: 'Final Year Drives'
    },
    {
      id: 'journey-simulator-card',
      category: 'Admissions',
      icon: Compass,
      title: 'AI Admission Journey Simulator',
      desc: 'Plan your personalized step-by-step admission roadmap with academic eligibility, subject cutoffs, fee breakdown, and scholarship evaluation.',
      prompt: 'Simulate my admission journey and personalized roadmap for HITS',
      targetHash: 'journey-simulator',
      tag: 'Interactive Roadmap'
    },
    {
      id: 'certificate-detector-card',
      category: 'Certificates',
      icon: FileCheck,
      title: 'Smart Certificate Error Detector',
      desc: 'Upload PDF and image scans of marks sheets and ID proof to detect blurriness, cropped edges, missing seals, and cross-check name/DOB spelling.',
      prompt: 'How do I check my certificates and mark sheets for errors before admission?',
      targetHash: 'certificate-detector',
      tag: 'AI Document OCR'
    }
  ];

  const quickSearchPrompts = [
    'Admission Roadmap Simulator',
    'Check Certificate for Errors',
    'Aviation Hangar & Boeing 737',
    'B.Tech CSE Fees & Scholarships',
    'Jupiter & Susan Hostel Fees',
    'HITSEEE Entrance & Counseling Dates',
    'Final Year Campus Recruitment Drives'
  ];

  const filteredCards = useMemo(() => {
    return featureCards.filter((card) => {
      const matchesCat = selectedCategory === 'All' || card.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCat;
      const matchesSearch = 
        card.title.toLowerCase().includes(q) ||
        card.desc.toLowerCase().includes(q) ||
        card.tag.toLowerCase().includes(q) ||
        card.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const handleFeatureClick = (prompt: string) => {
    if (onAskPrompt) {
      onAskPrompt(prompt);
    } else {
      onNavigate('assistant');
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      if (onAskPrompt) {
        onAskPrompt(searchQuery.trim());
      } else {
        onNavigate('assistant');
      }
    }
  };

  // Only show active and ongoing milestones (completed events are automatically removed)
  const displayMilestones = useMemo(() => {
    return activeEvents.slice(0, 2);
  }, [activeEvents]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900 pb-20">
      {/* ========================================================================= */}
      {/* OFFICIAL UNIVERSITY HEADER STRIP (Matching Admissions Page) */}
      {/* ========================================================================= */}
      <div className="bg-[#0B2545] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-200 border border-blue-400/30 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>NAAC A+ Accredited</span>
              </span>
              <span className="text-slate-300 hidden md:inline">
                Category-II Deemed-to-be University | NIRF Top 100 Engineering
              </span>
            </div>

            <div className="flex items-center gap-4 text-slate-300">
              <a 
                href="tel:+914427474262" 
                className="hover:text-white transition-colors flex items-center gap-1 font-medium"
              >
                <Phone className="w-3.5 h-3.5 text-blue-400" />
                <span>+91-44-2747 4262</span>
              </a>
              <span className="text-slate-600 hidden sm:inline">|</span>
              <a 
                href="mailto:admission@hindustanuniv.ac.in" 
                className="hover:text-white transition-colors flex items-center gap-1 font-medium hidden sm:flex"
              >
                <Mail className="w-3.5 h-3.5 text-blue-400" />
                <span>admission@hindustanuniv.ac.in</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6 sm:space-y-8">
        {/* ========================================================================= */}
        {/* HERO SECTION: CLEAN INSTITUTIONAL CARD (Matching Admissions Theme) */}
        {/* ========================================================================= */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Left Hero Content */}
            <div className="space-y-3 text-center lg:text-left max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Hindustan Institute of Technology and Science</span>
                <span className="w-1 h-1 rounded-full bg-blue-600" />
                <span className="text-blue-900 font-bold">Chennai, India</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950 leading-tight">
                HITS AI <span className="text-blue-600">ADMISSION & CAMPUS</span> HUB
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Official verified university guidance for undergraduate & postgraduate admissions, HITSEEE entrance exams, 50+ accredited degree programs, hostel accommodations, tuition fees, and campus placements.
              </p>
            </div>

            {/* Right Action Launcher Buttons */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full sm:w-auto">
              <button
                id="btn-hero-ask-ai"
                onClick={() => onNavigate('assistant')}
                className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md shadow-blue-600/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Bot className="w-4 h-4 text-white" />
                <span className="text-xs sm:text-sm">Ask AI Admission Assistant</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>

              <button
                id="btn-hero-journey-simulator"
                onClick={() => onNavigate('assistant', 'journey-simulator')}
                className="px-5 py-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <Compass className="w-4 h-4 text-cyan-200" />
                <span>Admission Roadmap</span>
              </button>

              <button
                id="btn-hero-certificate-detector"
                onClick={() => onNavigate('assistant', 'certificate-detector')}
                className="px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <FileCheck className="w-4 h-4 text-emerald-200" />
                <span>Check Certificates</span>
              </button>

              <button
                id="btn-hero-explore-admissions"
                onClick={() => onNavigate('admissions')}
                className="px-6 py-3 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl font-bold text-xs sm:text-sm text-slate-800 transition-all flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <GraduationCap className="w-4 h-4 text-blue-600" />
                <span>Admissions Directory</span>
              </button>
            </div>
          </div>

          {/* ======================================================================= */}
          {/* UNIFIED HORIZONTAL SEARCH BAR */}
          {/* ======================================================================= */}
          <div className="mt-6 pt-6 border-t border-slate-100">
            <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-center gap-2.5">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search anything: 'B.Tech CSE fees', 'Jupiter hostel AC room', 'HITSEEE dates', 'Final year recruitment'..."
                  className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="submit"
                  className="flex-1 sm:flex-none px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors shrink-0 shadow-xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>Search AI</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (onAskPrompt) onAskPrompt(searchQuery || 'Give me a summary of HITS Admissions, Courses, Fees, and Hostel.');
                    else onNavigate('assistant');
                  }}
                  className="px-4 py-3 bg-[#0B2545] hover:bg-[#123769] text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors shrink-0"
                  title="Open in Chat"
                >
                  <Bot className="w-3.5 h-3.5 text-blue-300" />
                  <span className="hidden sm:inline">Ask in Chat</span>
                </button>
              </div>
            </form>

            {/* Horizontal Prompt Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pt-3 pb-1 scrollbar-thin">
              <span className="text-[11px] font-bold text-blue-700 shrink-0 uppercase tracking-wider flex items-center gap-1">
                <Zap className="w-3 h-3 text-amber-500" />
                <span>Popular:</span>
              </span>
              {quickSearchPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setSearchQuery(prompt);
                    handleFeatureClick(prompt);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-800 border border-slate-200 text-slate-700 text-[11px] font-medium transition-all shrink-0 whitespace-nowrap"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* HORIZONTAL COMMAND BAR: LIVE SYNC STATUS & 4 METRIC STATS */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Live Sync Status Pill */}
          <div className="lg:col-span-4">
            <LiveSyncStatusBar variant="compact" className="w-full justify-between" />
          </div>

          {/* 4 Key Metric Stats Horizontally Aligned */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {quickStats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={idx} 
                  className="px-3.5 py-3 rounded-xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors flex items-center gap-2.5"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">{stat.title}</div>
                    <div className="text-[10px] text-slate-500 font-medium truncate">{stat.subtitle}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* HORIZONTAL CATEGORY NAVIGATION STRIP */}
        {/* ========================================================================= */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider shrink-0 flex items-center gap-1.5 mr-1">
              <Layers className="w-3.5 h-3.5 text-blue-600" />
              <span>Explore:</span>
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#0B2545] text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="text-xs text-slate-500 shrink-0 hidden md:block">
            Showing <span className="font-bold text-blue-700">{filteredCards.length}</span> verified modules
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MAIN HORIZONTAL MULTI-COLUMN DASHBOARD */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* ----------------------------------------------------------------------- */}
          {/* LEFT / CENTER PANEL: KNOWLEDGE & SERVICES DIRECTORY CARDS (7 cols) */}
          {/* ----------------------------------------------------------------------- */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <Compass className="w-4 h-4 text-blue-600" />
                <span>Knowledge & Services Directory</span>
              </h2>
              <span className="text-[11px] text-slate-500">
                Click to Ask AI or Open Portal
              </span>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {filteredCards.length > 0 ? (
                filteredCards.map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <div
                      key={feat.id}
                      className="bg-white rounded-2xl border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all p-4 flex flex-col justify-between group cursor-pointer shadow-xs"
                      onClick={() => handleFeatureClick(feat.prompt)}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 group-hover:bg-[#0B2545] group-hover:text-white transition-all">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-blue-800 border border-slate-200">
                            {feat.tag}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                            {feat.title}
                          </h3>
                          <p className="text-xs text-slate-600 leading-relaxed mt-1 line-clamp-2">
                            {feat.desc}
                          </p>
                        </div>
                      </div>

                      <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span className="font-semibold text-blue-600 group-hover:text-blue-800 flex items-center gap-1 text-[11px]">
                          <Bot className="w-3 h-3" />
                          <span>Ask Assistant</span>
                        </span>
                        
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onNavigate('admissions', feat.targetHash);
                          }}
                          className="text-[11px] text-slate-500 hover:text-slate-900 flex items-center gap-1 font-medium hover:underline"
                        >
                          <span>Portal</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="col-span-2 p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 shadow-xs">
                  <Search className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm font-bold text-slate-900">No topics match &quot;{searchQuery}&quot;</p>
                  <p className="text-xs text-slate-500 mt-1">Try searching for &quot;hostel&quot;, &quot;fees&quot;, &quot;CSE&quot;, or &quot;HITSEEE&quot;.</p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                    }}
                    className="mt-3 px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold shadow-xs"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* ----------------------------------------------------------------------- */}
          {/* RIGHT PANEL: LIVE EVENTS & TRENDING INQUIRIES (5 cols) */}
          {/* ----------------------------------------------------------------------- */}
          <div className="lg:col-span-5 space-y-4">
            {/* Live Events & Calendar Card - DYNAMICALLY SOURCED (Completed auto-removed) */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <h3 className="font-extrabold text-slate-900 text-sm">
                    Upcoming University Milestones
                  </h3>
                </div>
                <span className="text-[10px] font-bold uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Live Feed
                </span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                Counseling schedules, academic sessions, and campus drives. Overdue and completed dates are automatically updated.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {displayMilestones.length > 0 ? (
                  displayMilestones.map((evt) => (
                    <div key={evt.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                      <div className="text-[10px] text-blue-600 font-bold uppercase truncate">{evt.category}</div>
                      <div className="font-semibold text-slate-900 mt-0.5 truncate">{evt.title}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="truncate">{evt.displayDate}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 text-center">
                    All upcoming events updated. Next schedule loading.
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('admissions', 'admissions-event-calendar')}
                className="w-full py-2.5 rounded-xl bg-[#0B2545] hover:bg-[#123769] text-white font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-2"
              >
                <Calendar className="w-3.5 h-3.5 text-blue-300" />
                <span>Open Live Event & Academic Calendar</span>
                <ChevronRight className="w-3.5 h-3.5 text-blue-300" />
              </button>
            </div>

            {/* Trending Student Queries Launcher */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 text-xs sm:text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Trending Inquiries</span>
                </h3>
                <span className="text-[10px] text-slate-500 font-medium">1-Click Ask</span>
              </div>

              <div className="space-y-1.5">
                {[
                  { q: 'What is the total fee for B.Tech CSE AI & Data Science?', tag: 'Fees' },
                  { q: 'What are the Jupiter & Kasturba hostel room rates with mess?', tag: 'Hostel' },
                  { q: 'How to get Dr. KCG Verghese Merit Scholarship at HITS?', tag: 'Scholarship' },
                  { q: 'What companies are recruiting final year students this year?', tag: 'Placements' }
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleFeatureClick(item.q)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-left text-xs text-slate-700 hover:text-blue-900 transition-all flex items-center justify-between group"
                  >
                    <span className="truncate pr-2">{item.q}</span>
                    <span className="text-[10px] font-semibold text-blue-700 bg-blue-100/70 px-2 py-0.5 rounded-md shrink-0">
                      {item.tag}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Official University Guidance Protocol (Clean student-facing protocol, no technical jargon) */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Verified University Guidance</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-blue-700 text-xs">01. Inquire</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Ask any query</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-slate-800 text-xs">02. Verified</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">HITS Official</div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-bold text-emerald-700 text-xs">03. Connect</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Admission Deans</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* HORIZONTAL QUICK ACCESS STRIP TO ADMISSION DIRECTORY SECTIONS */}
        {/* ========================================================================= */}
        <div className="pt-2">
          <div className="border border-slate-200 rounded-2xl p-5 bg-white shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">
                  Direct Access to HITS Academic Portals
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Jump directly to verified fee schedules, eligibility calculator, department calendars, and placement records.
                </p>
              </div>

              <button
                onClick={() => onNavigate('admissions')}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-colors shrink-0 self-start sm:self-auto inline-flex items-center gap-1.5 shadow-xs"
              >
                <span>View Full Portal</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Horizontal Jump Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { title: 'Official Fee Schedule', sub: 'Tuition & Hostel Tariff', hash: 'official-fees-section', icon: CreditCard },
                { title: 'Eligibility Calculator', sub: '10+2 PCM/PCB & NATA', hash: 'eligibility-calculator', icon: CheckCircle2 },
                { title: 'Academic Departments', sub: '13 Schools & Deans', hash: 'department-academic-calendar', icon: BookOpen },
                { title: 'Placement Records', sub: 'Final Year Drives & CTC', hash: 'placement-statistics', icon: Briefcase }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onNavigate('admissions', item.hash)}
                    className="p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-left transition-all group"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
                      <span className="font-bold text-slate-900 text-xs truncate group-hover:text-blue-700">{item.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 truncate">{item.sub}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
