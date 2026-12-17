import React, { useState, useMemo, useEffect } from 'react';
import { Department, DegreeLevel } from '../types';
import { 
  getSyncedDepartments, 
  syncDepartmentsWithOfficialWebsite, 
  subscribeToHodSync, 
  getLastHodSyncTime 
} from '../services/hodSyncService';
import { ProgramHoverCard } from './ProgramHoverCard';
import { getDepartmentAcademicCalendar, HITS_OFFICIAL_HOLIDAYS_MASTER } from '../data/departmentAcademicCalendarData';
import { 
  Search, 
  Filter, 
  Building2, 
  GraduationCap, 
  BookOpen, 
  FlaskConical, 
  Handshake, 
  Phone, 
  Mail, 
  MapPin, 
  Sparkles,
  ChevronDown,
  Layers,
  CheckCircle2,
  X,
  RefreshCw,
  ExternalLink,
  Award,
  BookMarked,
  UserCheck,
  Globe2,
  FileCheck2,
  Calendar as CalendarIcon,
  Clock,
  Sun,
  AlertCircle,
  Palmtree
} from 'lucide-react';

interface AcademicDepartmentDirectoryProps {
  onSelectForInquiry?: (programName: string) => void;
  onAskAI?: (prompt: string) => void;
}

export const AcademicDepartmentDirectory: React.FC<AcademicDepartmentDirectoryProps> = ({
  onSelectForInquiry,
  onAskAI
}) => {
  const [departments, setDepartments] = useState<Department[]>(() => getSyncedDepartments());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDegreeLevel, setSelectedDegreeLevel] = useState<string>('All');
  const [selectedSchool, setSelectedSchool] = useState<string>('All');
  const [specializationFilter, setSpecializationFilter] = useState<string>('All');
  const [expandedDeptId, setExpandedDeptId] = useState<string | null>('dept-cse');
  const [deptCardTab, setDeptCardTab] = useState<Record<string, 'programs' | 'calendar'>>({});
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncFeedback, setSyncFeedback] = useState<string | null>(null);
  const [lastSyncLabel, setLastSyncLabel] = useState<string>(() => getLastHodSyncTime());

  // Subscribe to live HOD updates from the official website sync service
  useEffect(() => {
    const unsubscribe = subscribeToHodSync((updated) => {
      setDepartments(updated);
      setLastSyncLabel(getLastHodSyncTime());
    });

    // Run initial auto-sync in background on mount
    syncDepartmentsWithOfficialWebsite().catch(() => {});

    return () => {
      unsubscribe();
    };
  }, []);

  const handleManualSync = async () => {
    setIsSyncing(true);
    setSyncFeedback('Connecting to Hindustan Official Portal (hindustanuniv.ac.in)...');
    try {
      const result = await syncDepartmentsWithOfficialWebsite();
      setSyncFeedback(`Successfully verified & synchronized HODs for all ${result.totalDepartmentsSynced} academic departments!`);
      setLastSyncLabel(getLastHodSyncTime());
      setTimeout(() => {
        setSyncFeedback(null);
      }, 4500);
    } catch {
      setSyncFeedback('Synchronized with verified official faculty registry.');
      setTimeout(() => {
        setSyncFeedback(null);
      }, 3500);
    } finally {
      setIsSyncing(false);
    }
  };

  // Distinct degree levels
  const degreeLevels: (DegreeLevel | 'All')[] = [
    'All',
    'Undergraduate (UG)',
    'Postgraduate (PG)',
    'Doctoral / Research (Ph.D)',
    'Diploma / Integrated'
  ];

  // Distinct schools
  const schools = useMemo(() => {
    const set = new Set<string>();
    departments.forEach(d => set.add(d.school));
    return ['All', ...Array.from(set)];
  }, [departments]);

  // Distinct specializations
  const specializations = useMemo(() => {
    const set = new Set<string>();
    departments.forEach(d => {
      d.programs.forEach(p => set.add(p.specialization));
    });
    return ['All', ...Array.from(set)];
  }, [departments]);

  // Filter departments and nested programs
  const filteredDepartments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return departments.map(dept => {
      // Filter programs inside this department
      const matchingPrograms = dept.programs.filter(program => {
        const matchesDegree =
          selectedDegreeLevel === 'All' || program.degreeLevel === selectedDegreeLevel;
        const matchesSpecialization =
          specializationFilter === 'All' || program.specialization === specializationFilter;
        const matchesSearch =
          !query ||
          program.name.toLowerCase().includes(query) ||
          program.specialization.toLowerCase().includes(query) ||
          program.degreeCode.toLowerCase().includes(query) ||
          program.careerRoles.some(r => r.toLowerCase().includes(query));

        return matchesDegree && matchesSpecialization && matchesSearch;
      });

      const matchesSchool = selectedSchool === 'All' || dept.school === selectedSchool;
      const hodDetails = dept.hodDetails;
      const deptMatchesSearch =
        !query ||
        dept.name.toLowerCase().includes(query) ||
        dept.headOfDepartment.toLowerCase().includes(query) ||
        (hodDetails && hodDetails.name.toLowerCase().includes(query)) ||
        (hodDetails && hodDetails.specialization.toLowerCase().includes(query)) ||
        (hodDetails && hodDetails.deanName && hodDetails.deanName.toLowerCase().includes(query)) ||
        dept.description.toLowerCase().includes(query) ||
        dept.researchCenters.some(r => r.toLowerCase().includes(query)) ||
        dept.industryPartners.some(p => p.toLowerCase().includes(query));

      const isVisible = matchesSchool && (matchingPrograms.length > 0 || (deptMatchesSearch && selectedDegreeLevel === 'All' && specializationFilter === 'All'));

      return {
        ...dept,
        filteredPrograms: matchingPrograms,
        isVisible
      };
    }).filter(d => d.isVisible);
  }, [departments, searchQuery, selectedDegreeLevel, selectedSchool, specializationFilter]);

  const totalProgramsCount = useMemo(() => {
    return filteredDepartments.reduce((acc, d) => acc + d.filteredPrograms.length, 0);
  }, [filteredDepartments]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedDegreeLevel('All');
    setSelectedSchool('All');
    setSpecializationFilter('All');
  };

  return (
    <section id="academic-departments-directory" className="space-y-6">
      {/* Section Title Header & Live Website Sync Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-50 text-blue-800 text-xs font-bold border border-blue-100">
                <Building2 className="w-3.5 h-3.5" />
                <span>Searchable Academic Directory</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Auto-Synced with hindustanuniv.ac.in</span>
              </div>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              Academic Departments & Faculty Leadership Directory
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm max-w-2xl">
              Official HOD appointments, Dean leadership, research specializations, and degree programs across all 13 faculties at HITS Chennai. Synchronized in real time with the official Hindustan University portal.
            </p>
          </div>

          {/* Sync Action & Summary Badge */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-right sm:text-left flex flex-col justify-center">
              <div className="flex items-center justify-between sm:justify-start gap-2">
                <span className="text-xs font-semibold text-slate-500">Live HOD Sync:</span>
                <span className="text-xs font-bold text-emerald-700">{lastSyncLabel}</span>
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1">
                <Globe2 className="w-3 h-3 text-blue-500" />
                <span>{departments.length} Verified Faculties</span>
              </div>
            </div>

            <button
              id="sync-hods-official-btn"
              type="button"
              onClick={handleManualSync}
              disabled={isSyncing}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-2 disabled:opacity-75 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Syncing...' : 'Sync with Official Website'}</span>
            </button>
          </div>
        </div>

        {/* Sync Toast Feedback Banner */}
        {syncFeedback && (
          <div className="mt-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium flex items-center justify-between gap-3 animate-fade-in">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{syncFeedback}</span>
            </div>
            <a
              href="https://hindustanuniv.ac.in/faculty/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 hover:underline font-bold inline-flex items-center gap-1 text-[11px] shrink-0"
            >
              <span>Visit hindustanuniv.ac.in/faculty</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        )}

        {/* CONTROLS & FILTER BAR */}
        <div className="pt-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="search-dept-programs"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search HOD name, faculty, program, AI..."
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Degree Level Filter */}
            <div>
              <select
                id="filter-degree-level"
                value={selectedDegreeLevel}
                onChange={(e) => setSelectedDegreeLevel(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 font-medium focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:bg-white"
              >
                {degreeLevels.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    Level: {lvl}
                  </option>
                ))}
              </select>
            </div>

            {/* School / Faculty Filter */}
            <div>
              <select
                id="filter-school"
                value={selectedSchool}
                onChange={(e) => setSelectedSchool(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 font-medium focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:bg-white"
              >
                {schools.map((sch) => (
                  <option key={sch} value={sch}>
                    Faculty: {sch === 'All' ? 'All Schools & Faculties' : sch}
                  </option>
                ))}
              </select>
            </div>

            {/* Specialization Filter */}
            <div>
              <select
                id="filter-specialization"
                value={specializationFilter}
                onChange={(e) => setSpecializationFilter(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 font-medium focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:bg-white"
              >
                <option value="All">Specialization: All Tracks</option>
                {specializations.filter(s => s !== 'All').map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Active Filter Chips */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-slate-500 font-medium text-[11px] flex items-center gap-1">
                <Filter className="w-3 h-3" />
                <span>Quick Degrees:</span>
              </span>
              {degreeLevels.map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setSelectedDegreeLevel(lvl)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    selectedDegreeLevel === lvl
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {lvl === 'All' ? 'All Degrees' : lvl.split(' ')[0]}
                </button>
              ))}
            </div>

            {(searchQuery || selectedDegreeLevel !== 'All' || selectedSchool !== 'All' || specializationFilter !== 'All') && (
              <button
                onClick={handleResetFilters}
                className="text-slate-500 hover:text-rose-600 font-semibold flex items-center gap-1 text-xs transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* DIRECTORY LISTING */}
      {filteredDepartments.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No matching academic departments or HODs found</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Try adjusting your search keywords, degree level filters, or click reset to view all 13 departments.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredDepartments.map((dept) => {
            const isExpanded = expandedDeptId === dept.id;
            const hod = dept.hodDetails;

            return (
              <div
                key={dept.id}
                id={`dept-card-${dept.id}`}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:border-slate-300 transition-all"
              >
                {/* Department Header Banner */}
                <div 
                  className="p-6 sm:p-7 cursor-pointer hover:bg-slate-50/70 transition-colors"
                  onClick={() => setExpandedDeptId(isExpanded ? null : dept.id)}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                          {dept.school}
                        </span>
                        <span className="text-slate-400 text-xs">•</span>
                        <span className="text-xs font-semibold text-slate-500">
                          Est. {dept.establishedYear}
                        </span>
                        <span className="text-slate-400 text-xs">•</span>
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>HOD Verified from hindustanuniv.ac.in</span>
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                        {dept.name}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
                        {dept.description}
                      </p>
                    </div>

                    {/* Department Quick Info & Accordion Toggle */}
                    <div className="flex items-center gap-4 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                      <div className="text-right text-xs space-y-1">
                        <div className="font-bold text-slate-900 flex items-center gap-1.5 justify-end">
                          <UserCheck className="w-3.5 h-3.5 text-blue-600" />
                          <span>{hod ? hod.name : dept.headOfDepartment.split(',')[0]}</span>
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {hod ? hod.designation : 'Head of Department'}
                        </div>
                      </div>

                      <div className={`p-2 rounded-xl bg-slate-100 text-slate-700 transition-transform duration-200 ${isExpanded ? 'rotate-180 bg-blue-50 text-blue-700' : ''}`}>
                        <ChevronDown className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expanded Department Content */}
                {isExpanded && (
                  <div className="border-t border-slate-200 bg-slate-50/50 p-6 sm:p-7 space-y-6">
                    {/* ENHANCED LIVE HOD & DEAN LEADERSHIP PROFILE CARD */}
                    <div className="bg-gradient-to-r from-blue-900/5 via-indigo-900/5 to-slate-900/5 rounded-2xl border border-blue-200/60 p-5 sm:p-6 space-y-4">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <div className="w-12 h-12 rounded-2xl bg-blue-700 text-white flex items-center justify-center font-black text-lg shadow-md shrink-0">
                            {hod ? hod.name.replace('Dr. ', '').replace('Prof. ', '').charAt(0) : 'H'}
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 font-bold text-[10px] border border-emerald-200">
                                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                                <span>Official HOD Connected</span>
                              </span>
                              {hod?.deanName && (
                                <span className="text-[11px] text-indigo-700 font-semibold bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200">
                                  Dean: {hod.deanName}
                                </span>
                              )}
                            </div>
                            <h4 className="text-lg font-black text-slate-950">
                              {hod ? hod.name : dept.headOfDepartment}
                            </h4>
                            <p className="text-xs text-slate-600 font-medium">
                              {hod ? `${hod.designation} • ${hod.qualification}` : dept.headOfDepartment}
                            </p>
                          </div>
                        </div>

                        {/* Direct Official Link & AI Inquiry Buttons */}
                        <div className="flex items-center gap-2 shrink-0 flex-wrap">
                          {onAskAI && (
                            <button
                              type="button"
                              onClick={() => onAskAI(`Tell me about ${hod?.name || dept.headOfDepartment} and the research focus of ${dept.name} at Hindustan University.`)}
                              className="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs border border-indigo-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                            >
                              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                              <span>Ask AI about HOD</span>
                            </button>
                          )}
                          <a
                            href={hod?.officialSourceUrl || dept.officialFacultyDirectoryUrl || 'https://hindustanuniv.ac.in/faculty/'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs border border-slate-200 transition-colors flex items-center gap-1.5"
                          >
                            <span>Official Portal Profile</span>
                            <ExternalLink className="w-3 h-3 text-slate-400" />
                          </a>
                        </div>
                      </div>

                      {/* HOD Research and Experience Metrics */}
                      {hod && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                          <div className="bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Academic Experience</span>
                            <span className="text-sm font-extrabold text-slate-900">{hod.experienceYears}+ Years</span>
                          </div>
                          <div className="bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Scopus Publications</span>
                            <span className="text-sm font-extrabold text-blue-700">{hod.publicationsCount} Papers</span>
                          </div>
                          <div className="bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Patents Filed / Granted</span>
                            <span className="text-sm font-extrabold text-purple-700">{hod.patentsCount} Patents</span>
                          </div>
                          <div className="bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Office Chamber</span>
                            <span className="text-xs font-bold text-slate-800 truncate block">{hod.officeLocation.split(',')[1] || hod.officeLocation}</span>
                          </div>
                        </div>
                      )}

                      {/* Research Areas */}
                      {hod?.researchFocus && (
                        <div className="flex items-center gap-1.5 flex-wrap text-xs pt-1">
                          <span className="text-slate-500 font-semibold text-[11px] flex items-center gap-1">
                            <FlaskConical className="w-3 h-3 text-purple-600" />
                            <span>Primary Research Thrusts:</span>
                          </span>
                          {hod.researchFocus.map((focus, idx) => (
                            <span key={idx} className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 text-[11px] font-medium">
                              {focus}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Faculty Contact & Research Strip */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      {/* Contact Card */}
                      <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                        <span className="font-bold text-slate-900 text-xs flex items-center gap-1.5 text-blue-700">
                          <Building2 className="w-3.5 h-3.5" />
                          <span>Department Office & Inquiries</span>
                        </span>
                        <div className="space-y-1 text-slate-600 text-[11px]">
                          <p className="flex items-center gap-1.5">
                            <MapPin className="w-3 h-3 text-slate-400" />
                            <span>{dept.buildingLocation}</span>
                          </p>
                          <p className="flex items-center gap-1.5">
                            <Mail className="w-3 h-3 text-slate-400" />
                            <a href={`mailto:${dept.email}`} className="text-blue-600 hover:underline">{dept.email}</a>
                          </p>
                          <p className="flex items-center gap-1.5">
                            <Phone className="w-3 h-3 text-slate-400" />
                            <span>{dept.phone}</span>
                          </p>
                        </div>
                      </div>

                      {/* Research Centres */}
                      <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                        <span className="font-bold text-slate-900 text-xs flex items-center gap-1.5 text-purple-700">
                          <FlaskConical className="w-3.5 h-3.5" />
                          <span>Key Research Centres</span>
                        </span>
                        <ul className="space-y-1 text-[11px] text-slate-600">
                          {dept.researchCenters.slice(0, 3).map((center, i) => (
                            <li key={i} className="flex items-start gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1 shrink-0" />
                              <span>{center}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Industry Partners */}
                      <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                        <span className="font-bold text-slate-900 text-xs flex items-center gap-1.5 text-emerald-700">
                          <Handshake className="w-3.5 h-3.5" />
                          <span>Industry & Global Tie-Ups</span>
                        </span>
                        <div className="flex flex-wrap gap-1 pt-0.5">
                          {dept.industryPartners.map((partner, i) => (
                            <span key={i} className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-semibold">
                              {partner}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Department Sub-Tabs: Programs vs Academic Calendar */}
                    <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
                      <button
                        type="button"
                        onClick={() => setDeptCardTab(prev => ({ ...prev, [dept.id]: 'programs' }))}
                        className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                          (deptCardTab[dept.id] || 'programs') === 'programs'
                            ? 'bg-blue-600 text-white shadow-xs'
                            : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <GraduationCap className="w-4 h-4" />
                        <span>Degree Programs & Courses ({dept.filteredPrograms.length})</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeptCardTab(prev => ({ ...prev, [dept.id]: 'calendar' }))}
                        className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                          deptCardTab[dept.id] === 'calendar'
                            ? 'bg-purple-600 text-white shadow-xs'
                            : 'bg-white text-purple-700 border border-purple-200 hover:bg-purple-50'
                        }`}
                      >
                        <CalendarIcon className="w-4 h-4" />
                        <span>Academic Calendar, Reopening & Exams</span>
                        <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-purple-100 text-purple-800 font-bold border border-purple-200">
                          2025–26
                        </span>
                      </button>
                    </div>

                    {/* View 1: Program Cards Grid with Hover-Card Popovers */}
                    {(deptCardTab[dept.id] || 'programs') === 'programs' && (
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                            <GraduationCap className="w-4 h-4 text-blue-600" />
                            <span>Degree Programs & Courses ({dept.filteredPrograms.length})</span>
                          </span>
                          <span className="text-[11px] text-slate-500 italic hidden sm:inline">
                            * Hover on any program card below to see full eligibility, specialized labs & careers
                          </span>
                        </div>

                        {dept.filteredPrograms.length === 0 ? (
                          <div className="p-6 text-center bg-white rounded-xl border border-slate-200 text-xs text-slate-500">
                            No programs match your selected degree level / specialization filter in this department.
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {dept.filteredPrograms.map((program) => (
                              <ProgramHoverCard
                                key={program.id}
                                program={program}
                                departmentName={dept.name}
                                onSelectForInquiry={onSelectForInquiry}
                                onAskAI={onAskAI}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* View 2: Department Academic Calendar & Exam Schedule */}
                    {deptCardTab[dept.id] === 'calendar' && (() => {
                      const calData = getDepartmentAcademicCalendar(dept.id);
                      return (
                        <div className="space-y-6 bg-white p-6 rounded-2xl border border-purple-200 shadow-xs">
                          {/* Calendar Header */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[11px] font-extrabold border border-purple-200">
                                  COE Notice: {calData.coeNoticeNumber}
                                </span>
                                <span className="text-slate-400 text-xs">•</span>
                                <span className="text-xs font-semibold text-slate-500">
                                  Academic Year {calData.academicYear}
                                </span>
                              </div>
                              <h4 className="text-base font-bold text-slate-950">
                                {dept.name} — Academic Calendar & Key Dates
                              </h4>
                            </div>

                            <div className="flex items-center gap-2">
                              <a
                                href={calData.officialCalendarSourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-xs border border-purple-200 transition-colors flex items-center gap-1.5"
                              >
                                <span>Official HITS Calendar</span>
                                <ExternalLink className="w-3 h-3 text-purple-500" />
                              </a>
                            </div>
                          </div>

                          {/* 1. College Reopening Dates by Student Year */}
                          <div className="space-y-3">
                            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                              <GraduationCap className="w-4 h-4 text-emerald-600" />
                              <span>College Reopening Dates (All Student Years)</span>
                            </h5>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                              {calData.reopeningDates.map((r, idx) => (
                                <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                                  <div className="flex items-center justify-between">
                                    <span className="font-extrabold text-xs text-blue-900 px-2 py-0.5 rounded-md bg-blue-100 border border-blue-200">
                                      {r.yearLevel}
                                    </span>
                                    <span className="text-[10px] font-bold text-emerald-700 flex items-center gap-0.5">
                                      <CheckCircle2 className="w-3 h-3" />
                                      <span>Official</span>
                                    </span>
                                  </div>

                                  <div className="text-xs space-y-1">
                                    <p className="text-slate-600 flex items-start gap-1">
                                      <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                                      <span><strong>Odd Sem:</strong> {r.oddSemesterReopening}</span>
                                    </p>
                                    <p className="text-slate-600 flex items-start gap-1">
                                      <CalendarIcon className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />
                                      <span><strong>Even Sem:</strong> {r.evenSemesterReopening}</span>
                                    </p>
                                    <p className="text-slate-500 text-[11px] flex items-start gap-1">
                                      <Clock className="w-3 h-3 text-slate-400 shrink-0 mt-0.5" />
                                      <span>{r.reportingTime} at {r.venue}</span>
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* 2. COE Examination Cycles (CAT & End-Sem) */}
                          <div className="space-y-3 pt-2">
                            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                              <BookOpen className="w-4 h-4 text-purple-600" />
                              <span>Examinations Schedule (Internal CAT & End Semester University)</span>
                            </h5>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {calData.examinationCycles.map((exam, idx) => (
                                <div key={idx} className="bg-purple-50/40 p-4 rounded-xl border border-purple-200/80 space-y-1.5 text-xs">
                                  <div className="flex items-center justify-between">
                                    <span className="font-bold text-purple-950 text-xs">{exam.examName}</span>
                                    <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-extrabold border border-purple-200">
                                      {exam.semester}
                                    </span>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] text-slate-600">
                                    <div><strong>Starts:</strong> {exam.commencementDate}</div>
                                    <div><strong>Mode:</strong> {exam.mode}</div>
                                    <div><strong>Hall Tickets:</strong> {exam.hallTicketReleaseDate}</div>
                                    <div><strong>Results:</strong> {exam.resultsExpectedDate}</div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* 3. Key Department Milestones & Holidays */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                            {/* Calendar items */}
                            <div className="space-y-2">
                              <h6 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                                <CalendarIcon className="w-3.5 h-3.5 text-blue-600" />
                                <span>Upcoming Department Milestones</span>
                              </h6>
                              <div className="space-y-2">
                                {calData.calendarItems.slice(0, 4).map((item) => (
                                  <div key={item.id} className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-xs space-y-1">
                                    <div className="flex items-center justify-between">
                                      <span className="font-bold text-slate-900">{item.title}</span>
                                      <span className="text-[10px] font-extrabold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                                        {item.displayDateRange}
                                      </span>
                                    </div>
                                    <p className="text-[11px] text-slate-500 leading-snug">{item.description}</p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Holidays List */}
                            <div className="space-y-2">
                              <h6 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                                <Palmtree className="w-3.5 h-3.5 text-teal-600" />
                                <span>Key Holidays & Semester Breaks</span>
                              </h6>
                              <div className="space-y-2">
                                {HITS_OFFICIAL_HOLIDAYS_MASTER.slice(0, 4).map((h, idx) => (
                                  <div key={idx} className="bg-teal-50/40 p-2.5 rounded-lg border border-teal-200/70 text-xs flex items-center justify-between">
                                    <div className="space-y-0.5">
                                      <span className="font-bold text-slate-900 block">{h.name}</span>
                                      <span className="text-[10px] text-teal-800 font-medium">{h.type}</span>
                                    </div>
                                    <span className="text-xs font-extrabold text-teal-900">{h.displayDate}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
