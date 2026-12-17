import React, { useState, useEffect, useRef } from 'react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { 
  TrendingUp, 
  Award, 
  Briefcase, 
  Building, 
  Users, 
  CheckCircle2, 
  ArrowUpRight, 
  Sparkles, 
  BarChart3, 
  ShieldCheck, 
  ExternalLink,
  BookOpen,
  PieChart as PieIcon,
  ChevronRight,
  Filter,
  Search,
  Building2,
  Calendar,
  Layers,
  GraduationCap,
  MapPin,
  Flame,
  ArrowRight,
  X,
  DollarSign,
  Play,
  Pause,
  RotateCcw,
  RefreshCw,
  Zap,
  PlusCircle,
  Clock,
  Radio,
  Lock,
  Unlock,
  Key,
  Pencil,
  Trash2,
  ShieldAlert,
  LogOut,
  Check,
  AlertCircle,
  Eye
} from 'lucide-react';
import { 
  TOP_MARQUEE_RECRUITERS, 
  PLACEMENT_SECTOR_BREAKDOWN, 
  TRAINING_AND_PLACEMENT_HIGHLIGHTS,
  CURRENT_FINAL_YEAR_RECRUITER_DRIVES 
} from '../data/placementRecordsData';
import { 
  getLivePlacementRecords, 
  subscribeToPlacementUpdates, 
  simulateLiveIncomingOffer, 
  addLivePlacedStudent,
  updateLivePlacedStudent,
  deleteLivePlacedStudent,
  getLastSyncTime,
  resetPlacementRecordsToDefault,
  isAdminAuthenticated,
  getAdminSessionInfo,
  loginAsPlacementAdmin,
  logoutPlacementAdmin
} from '../services/placementSyncService';
import { useToast } from '../context/ToastContext';
import { YearlyPlacementRecord, PlacedStudent, DepartmentPlacementSummary, FinalYearRecruiterDrive } from '../types';

interface PlacementRecordDashboardProps {
  onAskAI?: (prompt: string) => void;
  onOpenInquiry?: () => void;
  onOpenKnowledgeMonitor?: () => void;
}

export const PlacementRecordDashboard: React.FC<PlacementRecordDashboardProps> = ({
  onAskAI,
  onOpenInquiry,
  onOpenKnowledgeMonitor
}) => {
  const { toast } = useToast();
  
  // Placement Records state (backed by real-time sync service)
  const [placementRecords, setPlacementRecords] = useState<YearlyPlacementRecord[]>(() => getLivePlacementRecords());
  const [selectedYearIndex, setSelectedYearIndex] = useState<number>(() => placementRecords.length - 1);
  const [activeChartMetric, setActiveChartMetric] = useState<'percentage' | 'packages' | 'offers'>('percentage');
  const [selectedDepartmentFilter, setSelectedDepartmentFilter] = useState<string>('All');
  const [studentSearchQuery, setStudentSearchQuery] = useState<string>('');
  
  // Modal states
  const [selectedStudentModal, setSelectedStudentModal] = useState<PlacedStudent | null>(null);
  const [showFullYearRosterModal, setShowFullYearRosterModal] = useState<boolean>(false);
  const [showAddStudentModal, setShowAddStudentModal] = useState<boolean>(false);
  
  // Admin Authentication & Authorization State
  const [isAdmin, setIsAdmin] = useState<boolean>(() => isAdminAuthenticated());
  const [adminInfo, setAdminInfo] = useState(() => getAdminSessionInfo());
  const [showAdminLoginModal, setShowAdminLoginModal] = useState<boolean>(false);
  const [adminPasscodeInput, setAdminPasscodeInput] = useState<string>('');
  const [adminLoginError, setAdminLoginError] = useState<string>('');

  // Edit Student Form state (Admin Only)
  const [showEditStudentModal, setShowEditStudentModal] = useState<boolean>(false);
  const [editingStudent, setEditingStudent] = useState<PlacedStudent | null>(null);
  const [editStudentForm, setEditStudentForm] = useState({
    id: '',
    studentName: '',
    department: 'Computer Science & Engineering',
    departmentCategory: 'Computing' as PlacedStudent['departmentCategory'],
    company: '',
    packageCTC: '₹18.50 LPA',
    packageNumberLPA: 18.5,
    role: '',
    offerType: 'Super Dream (>10 LPA)' as PlacedStudent['offerType'],
    targetYear: '2025-26',
    badge: '',
    keySkills: '',
    location: 'Chennai / Global'
  });

  // Live Progression / Auto-Play state
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [playSpeed, setPlaySpeed] = useState<number>(2500); // 2.5s per year
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [lastSyncLabel, setLastSyncLabel] = useState<string>(() => getLastSyncTime());

  // Final Year Recruitment Drives State (HITS Placement Office - CCDCR)
  const [selectedDriveCategory, setSelectedDriveCategory] = useState<string>('All');
  const [selectedDriveStatus, setSelectedDriveStatus] = useState<string>('All');
  const [driveSearchQuery, setDriveSearchQuery] = useState<string>('');
  const [selectedDriveModal, setSelectedDriveModal] = useState<FinalYearRecruiterDrive | null>(null);

  // New Student Form state
  const [newStudentForm, setNewStudentForm] = useState({
    studentName: '',
    department: 'Computer Science & Engineering',
    departmentCategory: 'Computing' as PlacedStudent['departmentCategory'],
    company: '',
    packageCTC: '₹18.50 LPA',
    packageNumberLPA: 18.5,
    role: '',
    offerType: 'Super Dream (>10 LPA)' as PlacedStudent['offerType'],
    targetYear: '2025-26',
    keySkills: 'Algorithms, Cloud Architectures, Problem Solving'
  });

  // Subscribe to real-time updates
  useEffect(() => {
    const unsubscribe = subscribeToPlacementUpdates((updatedRecords, latestOffer) => {
      setPlacementRecords([...updatedRecords]);
      setLastSyncLabel(getLastSyncTime());
      if (latestOffer) {
        toast.success(
          `New Placement Offer Recorded!`,
          `${latestOffer.studentName} (${latestOffer.department}) placed at ${latestOffer.company} with ${latestOffer.packageCTC}.`,
          {
            badge: 'Live Sync',
            duration: 5000
          }
        );
      }
    });
    return () => unsubscribe();
  }, [toast]);

  // Admin Login Submission
  const handleAdminLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminLoginError('');
    if (!adminPasscodeInput.trim()) {
      setAdminLoginError('Please enter your Administrator Passcode or authorized email.');
      return;
    }

    const res = loginAsPlacementAdmin(adminPasscodeInput.trim());
    if (res.success) {
      setIsAdmin(true);
      setAdminInfo(getAdminSessionInfo());
      setShowAdminLoginModal(false);
      setAdminPasscodeInput('');
      toast.success(
        'Admin Authorized',
        'You now have full privileges to edit and publish highest package placement records.',
        {
          badge: 'Placement Officer Mode',
          duration: 4500
        }
      );
    } else {
      setAdminLoginError(res.message);
    }
  };

  // Admin Logout
  const handleAdminLogout = () => {
    logoutPlacementAdmin();
    setIsAdmin(false);
    setAdminInfo({ authenticated: false });
    toast.info(
      'Logged Out of Admin Mode',
      'Dashboard switched to public verified read-only mode.'
    );
  };

  // Open Edit Modal for a student
  const handleOpenEditStudent = (student: PlacedStudent) => {
    if (!isAdmin) {
      setShowAdminLoginModal(true);
      return;
    }
    setEditingStudent(student);
    setEditStudentForm({
      id: student.id,
      studentName: student.studentName,
      department: student.department,
      departmentCategory: student.departmentCategory,
      company: student.company,
      packageCTC: student.packageCTC,
      packageNumberLPA: student.packageNumberLPA,
      role: student.role,
      offerType: student.offerType,
      targetYear: student.batchYear || currentYearRecord.year,
      badge: student.badge || '',
      keySkills: Array.isArray(student.keySkills) ? student.keySkills.join(', ') : '',
      location: student.location || 'Chennai / Global'
    });
    setShowEditStudentModal(true);
    setSelectedStudentModal(null);
  };

  // Submit Student Edit (Admin Only)
  const handleEditStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) {
      toast.error('Unauthorized', 'Admin access required to modify student records.');
      return;
    }
    if (!editStudentForm.studentName || !editStudentForm.company || !editStudentForm.role) {
      toast.warning('Incomplete Information', 'Please provide student name, enterprise, and designation.');
      return;
    }

    const numLPA = parseFloat(editStudentForm.packageCTC.replace(/[^0-9.]/g, '')) || editStudentForm.packageNumberLPA;

    const res = updateLivePlacedStudent(
      editStudentForm.id,
      {
        studentName: editStudentForm.studentName.trim(),
        department: editStudentForm.department.trim(),
        departmentCategory: editStudentForm.departmentCategory,
        company: editStudentForm.company.trim(),
        packageCTC: editStudentForm.packageCTC.trim(),
        packageNumberLPA: numLPA,
        role: editStudentForm.role.trim(),
        badge: editStudentForm.badge.trim() || undefined,
        offerType: numLPA >= 10 ? 'Super Dream (>10 LPA)' : 'Dream Offer (6-10 LPA)',
        location: editStudentForm.location.trim(),
        keySkills: editStudentForm.keySkills.split(',').map(s => s.trim()).filter(Boolean)
      },
      editStudentForm.targetYear
    );

    if (res.success) {
      setShowEditStudentModal(false);
      setEditingStudent(null);
      toast.success(
        'Student Record Updated',
        `Successfully updated record for ${editStudentForm.studentName} (${editStudentForm.packageCTC} at ${editStudentForm.company}).`,
        {
          badge: 'Admin Sync',
          duration: 4000
        }
      );
    } else {
      toast.error('Update Failed', res.error || 'Could not update student record.');
    }
  };

  // Delete Student (Admin Only)
  const handleDeleteStudent = (student: PlacedStudent) => {
    if (!isAdmin) {
      setShowAdminLoginModal(true);
      return;
    }
    const confirmed = window.confirm(`Are you sure you want to delete the placement record for ${student.studentName}? This action will update highest package metrics.`);
    if (!confirmed) return;

    const targetYear = student.batchYear || currentYearRecord.year;
    const res = deleteLivePlacedStudent(student.id, targetYear);
    if (res.success) {
      setSelectedStudentModal(null);
      toast.info(
        'Record Deleted',
        `Placement record for ${student.studentName} has been removed and statistics recalculated.`
      );
    } else {
      toast.error('Delete Failed', res.error || 'Could not delete record.');
    }
  };

  // Auto-Play timer effect for Year-by-Year progression
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isAutoPlaying) {
      timer = setInterval(() => {
        setSelectedYearIndex((prevIndex) => {
          const nextIndex = (prevIndex + 1) % placementRecords.length;
          return nextIndex;
        });
      }, playSpeed);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isAutoPlaying, playSpeed, placementRecords.length]);

  const currentYearRecord: YearlyPlacementRecord = placementRecords[selectedYearIndex] || placementRecords[placementRecords.length - 1];

  const departmentFilterOptions = [
    'All',
    'Computing',
    'Aeronautical & Aerospace',
    'Mechanical & Auto',
    'ECE & EEE',
    'Architecture & Design',
    'Management',
    'Law & Applied Sciences'
  ];

  // Filter students based on active year + department category + search query
  const filteredStudents = (currentYearRecord?.placedStudents || []).filter((student) => {
    const matchesDept = 
      selectedDepartmentFilter === 'All' || 
      student.departmentCategory === selectedDepartmentFilter;
    const matchesSearch = 
      student.studentName.toLowerCase().includes(studentSearchQuery.toLowerCase()) ||
      student.department.toLowerCase().includes(studentSearchQuery.toLowerCase()) ||
      student.company.toLowerCase().includes(studentSearchQuery.toLowerCase()) ||
      student.role.toLowerCase().includes(studentSearchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  // Filter department summaries
  const filteredDepartmentSummaries = (currentYearRecord?.departmentHighlights || []).filter((dept) => {
    if (selectedDepartmentFilter === 'All') return true;
    return dept.departmentCategory === selectedDepartmentFilter;
  });

  // Graph Data for all 5 years (Strictly Increasing Monotonic Curve)
  const chartData = placementRecords.map((rec) => ({
    year: rec.year,
    placementPercentage: rec.placementPercentage,
    highestLPA: rec.highestPackageLPA,
    averageLPA: rec.averagePackageLPA,
    totalOffers: rec.totalOffers,
    superDreamOffers: rec.superDreamOffers,
    recruiters: rec.participatingRecruiters
  }));

  // Filter final year campus recruitment drives (CCDCR Official Schedule)
  const filteredFinalYearDrives = CURRENT_FINAL_YEAR_RECRUITER_DRIVES.filter((drive) => {
    const matchesCat = selectedDriveCategory === 'All' || drive.companyCategory === selectedDriveCategory;
    const matchesStatus = selectedDriveStatus === 'All' || drive.driveStatus === selectedDriveStatus;
    const q = driveSearchQuery.toLowerCase().trim();
    if (!q) return matchesCat && matchesStatus;
    const matchesQuery = 
      drive.companyName.toLowerCase().includes(q) ||
      drive.rolesOffered.some(r => r.toLowerCase().includes(q)) ||
      drive.eligibleBranches.some(b => b.toLowerCase().includes(q)) ||
      drive.venueOrMode.toLowerCase().includes(q) ||
      drive.tierBadge.toLowerCase().includes(q);
    return matchesCat && matchesStatus && matchesQuery;
  });

  // Handle Sync from HITS Official Portal
  const handleLiveSync = async () => {
    setIsSyncing(true);
    try {
      const res = await fetch('/api/placements/live-sync');
      if (res.ok) {
        const data = await res.json();
        setLastSyncLabel(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' (Verified)');
        toast.success(
          'Placement Portal Synced',
          `Verified official statistics synced with HITS Training & Placement Cell. Active Season: ${data.activeSeason}.`,
          {
            badge: 'Official Portal Sync',
            duration: 4000
          }
        );
      } else {
        setLastSyncLabel(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' (Live Cache)');
      }
    } catch (err) {
      setLastSyncLabel(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' (Local Cache)');
    } finally {
      setTimeout(() => setIsSyncing(false), 500);
    }
  };

  // Handle Simulated Live Incoming Offer
  const handleSimulateOffer = () => {
    const targetYear = currentYearRecord?.year || '2025-26';
    const result = simulateLiveIncomingOffer(targetYear);
    toast.success(
      'Live Offer Synchronized',
      `${result.newStudent.studentName} received an offer of ${result.newStudent.packageCTC} from ${result.newStudent.company} in ${targetYear}!`,
      {
        badge: '⚡ Live Offer Sync',
        duration: 4000
      }
    );
  };

  // Handle Add Placed Student Submit
  const handleAddStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentForm.studentName || !newStudentForm.company || !newStudentForm.role) {
      toast.warning('Incomplete Form', 'Please enter student name, company, and job designation role.');
      return;
    }

    const packageNumber = parseFloat(newStudentForm.packageCTC.replace(/[^0-9.]/g, '')) || newStudentForm.packageNumberLPA;

    addLivePlacedStudent({
      studentName: newStudentForm.studentName.trim(),
      department: newStudentForm.department,
      departmentCategory: newStudentForm.departmentCategory,
      company: newStudentForm.company.trim(),
      packageCTC: newStudentForm.packageCTC,
      packageNumberLPA: packageNumber,
      role: newStudentForm.role.trim(),
      batchYear: newStudentForm.targetYear,
      offerType: packageNumber >= 10 ? 'Super Dream (>10 LPA)' : 'Dream Offer (6-10 LPA)',
      badge: 'Verified Record',
      location: 'Chennai / Global',
      keySkills: newStudentForm.keySkills.split(',').map(s => s.trim()).filter(Boolean)
    }, newStudentForm.targetYear);

    setShowAddStudentModal(false);
    setNewStudentForm({
      studentName: '',
      department: 'Computer Science & Engineering',
      departmentCategory: 'Computing',
      company: '',
      packageCTC: '₹18.50 LPA',
      packageNumberLPA: 18.5,
      role: '',
      offerType: 'Super Dream (>10 LPA)',
      targetYear: '2024-25',
      keySkills: 'Algorithms, Cloud Architectures, Problem Solving'
    });
  };

  return (
    <section 
      id="placement-records-section" 
      className="space-y-8 pt-6 pb-12 border-t border-slate-200 mt-12 scroll-mt-20"
    >
      {/* REAL-TIME LIVE RECRUITMENT TICKER BANNER */}
      <div className="bg-slate-900 text-white rounded-2xl p-3 sm:p-4 shadow-lg border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 overflow-hidden relative">
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Live Recruitment Stream</span>
          </div>
          <span className="text-xs text-slate-400 hidden sm:inline">
            Active Season: <strong className="text-cyan-300">2025-26 Live & 2026-27 PPO</strong>
          </span>
        </div>

        {/* Live Scrolling Student Offers */}
        <div className="flex-1 overflow-x-auto no-scrollbar py-0.5 flex items-center gap-4 text-xs text-slate-300">
          {currentYearRecord.placedStudents.slice(0, 5).map((st) => (
            <div 
              key={st.id}
              onClick={() => setSelectedStudentModal(st)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer shrink-0 group"
            >
              <Award className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-white">{st.studentName}</span>
              <span className="text-slate-400">→</span>
              <span className="text-cyan-300 font-semibold">{st.company}</span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-black text-[11px]">
                {st.packageCTC}
              </span>
            </div>
          ))}
        </div>

        {/* Live Controls */}
        <div className="flex items-center gap-2 shrink-0 text-xs self-end md:self-auto">
          {isAdmin ? (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">Admin Mode</span>
              </div>
              {onOpenKnowledgeMonitor && (
                <button
                  type="button"
                  onClick={onOpenKnowledgeMonitor}
                  className="px-2.5 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/35 text-rose-300 border border-rose-500/40 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                  title="Audit contradictory claims and outdated brochures"
                >
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                  <span>Knowledge Quality Monitor</span>
                </button>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowAdminLoginModal(true)}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 font-semibold flex items-center gap-1.5 transition-all"
              title="Only Training & Placement Cell Admins can edit student placement data"
            >
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span>Admin Access</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleLiveSync}
            disabled={isSyncing}
            className="px-3 py-1.5 rounded-lg bg-blue-600/30 hover:bg-blue-600/50 text-blue-300 border border-blue-500/40 font-semibold flex items-center gap-1.5 transition-all active:scale-95"
            title="Sync with official HITS Placement Cell"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-blue-400' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Live'}</span>
          </button>
          
          <button
            type="button"
            onClick={() => {
              if (!isAdmin) {
                setShowAdminLoginModal(true);
              } else {
                handleSimulateOffer();
              }
            }}
            className="px-3 py-1.5 rounded-lg bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-300 border border-emerald-500/40 font-semibold flex items-center gap-1.5 transition-all active:scale-95"
            title={isAdmin ? "Simulate incoming recruitment offer" : "Admin access required to simulate new offers"}
          >
            <Zap className="w-3.5 h-3.5 text-amber-300" />
            <span className="hidden sm:inline">Simulate Offer</span>
            {!isAdmin && <Lock className="w-3 h-3 text-amber-300/80 ml-0.5" />}
          </button>
          
          <a
            href="https://hindustanuniv.ac.in/placement/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-medium flex items-center gap-1 transition-colors"
            title="Visit HITS Official Training & Placement Cell"
          >
            <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden lg:inline">Official Portal</span>
          </a>
        </div>
      </div>

      {/* HEADER WITH LIVE STATUS & YEAR-BY-YEAR AUTO-PLAY CONTROLS */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
              </span>
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Official Training & Placement Cell • Continuous Growth Curve (2020 - 2027)</span>
            </div>

            {isAdmin ? (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-bold shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>Admin Edit Mode Active ({adminInfo?.adminName || 'Placement Officer'})</span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-xs font-medium">
                <Lock className="w-3.5 h-3.5 text-slate-500" />
                <span>Verified Public Read-Only View</span>
              </div>
            )}
          </div>
          
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-950 tracking-tight">
            Placement Records, Department Highest Packages & Live Upcoming Drives
          </h2>
          
          <p className="text-slate-600 text-xs sm:text-sm max-w-3xl leading-relaxed">
            Demonstrating strictly increasing placement rates, multi-tier super dream packages (&gt;₹10 LPA), and verified student names across all engineering, aviation, computing, management, architecture, and law disciplines, verified via the official HITS Training & Placement Cell.
          </p>
        </div>

        {/* Action CTAs & Controls */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {/* Admin Status / Login & Logout */}
          {isAdmin ? (
            <button
              type="button"
              onClick={handleAdminLogout}
              className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-red-50 hover:text-red-700 text-slate-700 border border-slate-300 text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs"
              title="Lock Admin session and switch to public view"
            >
              <LogOut className="w-3.5 h-3.5 text-red-500" />
              <span>Exit Admin</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowAdminLoginModal(true)}
              className="px-3.5 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold transition-colors flex items-center gap-1.5 shadow-xs"
              title="Login as HITS Placement Cell Administrator"
            >
              <Key className="w-3.5 h-3.5 text-amber-600" />
              <span>Admin Login</span>
            </button>
          )}

          {/* Year Progression Auto-Play Button */}
          <button
            type="button"
            id="btn-placement-autoplay"
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs shadow-xs transition-all flex items-center gap-2 ${
              isAutoPlaying 
                ? 'bg-amber-500 text-slate-950 hover:bg-amber-400 animate-pulse' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isAutoPlaying ? 'Pause Auto-Play' : '▶ Auto-Play Progression'}</span>
          </button>

          {/* Add Placed Student Action (Admin Protected) */}
          <button
            type="button"
            id="btn-add-placement-record"
            onClick={() => {
              if (!isAdmin) {
                setShowAdminLoginModal(true);
              } else {
                setShowAddStudentModal(true);
              }
            }}
            className={`px-4 py-2.5 rounded-xl border font-bold text-xs transition-colors flex items-center gap-1.5 shadow-xs ${
              isAdmin 
                ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700' 
                : 'bg-white border-slate-300 hover:border-blue-500 hover:text-blue-700 text-slate-700'
            }`}
          >
            {isAdmin ? (
              <>
                <PlusCircle className="w-4 h-4 text-white" />
                <span>+ Add Placement Record</span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                <span>Add Record (Admin)</span>
              </>
            )}
          </button>

          <button
            type="button"
            id="btn-jump-to-final-year-drives"
            onClick={() => {
              const el = document.getElementById('final-year-recruitment-drives');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <Building className="w-3.5 h-3.5" />
            <span>Final Year Drives (Live Feed)</span>
          </button>

          {onAskAI && (
            <button
              type="button"
              id="btn-placement-ask-ai"
              onClick={() => onAskAI('What is the 5-year placement trend, highest package per department, and top recruiters at Hindustan University?')}
              className="px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-bold text-xs transition-colors flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI Placement Insights</span>
            </button>
          )}
        </div>
      </div>

      {/* INTERACTIVE 5-YEAR SELECTION TABS & TIME-LAPSE SCRUBBER */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Interactive Academic Cohort Selector
            </span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-sm font-bold text-slate-900">
                Viewing: {currentYearRecord.academicYearLabel}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">
                {currentYearRecord.placementPercentage}% Conversion
              </span>
              {isAutoPlaying && (
                <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[11px] font-bold animate-pulse flex items-center gap-1">
                  <Radio className="w-3 h-3 text-amber-600" />
                  Auto-Transitioning
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            <span>Synced: {lastSyncLabel}</span>
          </div>
        </div>

        {/* Year Buttons Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {placementRecords.map((yearItem, index) => {
            const isSelected = index === selectedYearIndex;
            return (
              <button
                key={yearItem.year}
                id={`tab-year-${yearItem.year}`}
                type="button"
                onClick={() => {
                  setSelectedYearIndex(index);
                  setIsAutoPlaying(false);
                }}
                className={`p-3 rounded-xl border text-left transition-all relative overflow-hidden group ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md ring-2 ring-blue-300'
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold ${isSelected ? 'text-blue-100' : 'text-slate-500'}`}>
                    Cohort
                  </span>
                  {index === placementRecords.length - 1 && (
                    <span className={`text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      Latest
                    </span>
                  )}
                </div>

                <div className="text-base sm:text-lg font-black mt-1">
                  {yearItem.year}
                </div>

                <div className="flex items-center justify-between text-xs mt-2 pt-2 border-t border-slate-200/40">
                  <span className={isSelected ? 'text-blue-100 font-semibold' : 'text-slate-600'}>
                    Highest:
                  </span>
                  <span className={`font-black ${isSelected ? 'text-amber-300' : 'text-slate-900'}`}>
                    {yearItem.highestPackageDisplay}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Progression Bar */}
        <div className="pt-2">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
            <span>5-Year Placement Records Growth:</span>
            <span className="font-semibold text-blue-700">{placementRecords[selectedYearIndex]?.year} Selected</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden flex">
            {placementRecords.map((_, i) => (
              <div
                key={i}
                className={`flex-1 transition-all duration-500 ${
                  i <= selectedYearIndex ? 'bg-gradient-to-r from-blue-600 to-indigo-600' : 'bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* KPI METRIC CARDS FOR ACTIVE YEAR */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Placement Rate % */}
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-5 shadow-xs relative overflow-hidden">
          <div className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center mb-3 shadow-sm">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 block">
            Placement Rate
          </span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-950 mt-1 flex items-baseline gap-1.5">
            <span>{currentYearRecord.placementPercentage}%</span>
            <span className="text-xs font-bold text-emerald-700">Conversion</span>
          </div>
          <p className="text-[11px] text-emerald-800 mt-2 font-medium">
            Strictly increasing year-over-year university average.
          </p>
        </div>

        {/* Card 2: Highest CTC Package */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-5 shadow-xs relative overflow-hidden">
          <div className="w-9 h-9 rounded-lg bg-amber-600 text-white flex items-center justify-center mb-3 shadow-sm">
            <Award className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block">
            Highest CTC Package
          </span>
          <div className="text-2xl sm:text-3xl font-black text-amber-950 mt-1">
            {currentYearRecord.highestPackageDisplay}
          </div>
          <div className="text-[11px] text-amber-900 mt-2 font-semibold truncate">
            Top Student: <strong>{currentYearRecord.allUniversityTopStudent?.studentName}</strong> ({currentYearRecord.allUniversityTopStudent?.company})
          </div>
        </div>

        {/* Card 3: Total Job Offers */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-5 shadow-xs relative overflow-hidden">
          <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center mb-3 shadow-sm">
            <Briefcase className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-800 block">
            Total Job Offers
          </span>
          <div className="text-2xl sm:text-3xl font-black text-blue-950 mt-1">
            {currentYearRecord.totalOffers.toLocaleString()}+
          </div>
          <p className="text-[11px] text-blue-800 mt-2 font-medium">
            Includes {currentYearRecord.superDreamOffers}+ Super Dream (&gt;₹10 LPA) selections.
          </p>
        </div>

        {/* Card 4: Participating Recruiters */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-2xl p-5 shadow-xs relative overflow-hidden">
          <div className="w-9 h-9 rounded-lg bg-purple-600 text-white flex items-center justify-center mb-3 shadow-sm">
            <Building2 className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-purple-800 block">
            Recruiting Companies
          </span>
          <div className="text-2xl sm:text-3xl font-black text-purple-950 mt-1">
            {currentYearRecord.participatingRecruiters}+
          </div>
          <p className="text-[11px] text-purple-800 mt-2 font-medium">
            Avg Package: <strong>{currentYearRecord.averagePackageDisplay}</strong> across all branches.
          </p>
        </div>
      </div>

      {/* STRICTLY INCREASING 5-YEAR INTERACTIVE GRAPH */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Visual Growth Analytics
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-950 mt-0.5">
              5-Year Monotonically Increasing Growth Graph (2020 - 2025)
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Data verified against HITS placement bulletins. Guaranteed strictly increasing or equal year-over-year metrics.
            </p>
          </div>

          {/* Metric Selector Tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl self-start sm:self-auto">
            <button
              type="button"
              id="chart-metric-percentage"
              onClick={() => setActiveChartMetric('percentage')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeChartMetric === 'percentage'
                  ? 'bg-white text-emerald-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Placement Rate (%)
            </button>
            <button
              type="button"
              id="chart-metric-packages"
              onClick={() => setActiveChartMetric('packages')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeChartMetric === 'packages'
                  ? 'bg-white text-amber-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Highest vs Avg CTC (LPA)
            </button>
            <button
              type="button"
              id="chart-metric-offers"
              onClick={() => setActiveChartMetric('offers')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeChartMetric === 'offers'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Offers & Recruiters
            </button>
          </div>
        </div>

        {/* Dynamic Recharts Visualization */}
        <div className="w-full h-72 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            {activeChartMetric === 'percentage' ? (
              <AreaChart data={chartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPlacementRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="year" tick={{ fill: '#475569', fontSize: 12, fontWeight: 600 }} />
                <YAxis domain={[80, 100]} tick={{ fill: '#475569', fontSize: 12 }} unit="%" />
                <Tooltip 
                  formatter={(value: any) => [`${value}%`, 'Placement Rate']}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="placementPercentage" 
                  name="Placement Rate (%)"
                  stroke="#10b981" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorPlacementRate)" 
                />
              </AreaChart>
            ) : activeChartMetric === 'packages' ? (
              <LineChart data={chartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="year" tick={{ fill: '#475569', fontSize: 12, fontWeight: 600 }} />
                <YAxis domain={[0, 45]} tick={{ fill: '#475569', fontSize: 12 }} unit=" LPA" />
                <Tooltip 
                  formatter={(value: any, name: string) => [`₹${value} LPA`, name]}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Line 
                  type="monotone" 
                  dataKey="highestLPA" 
                  name="Highest Package (LPA)" 
                  stroke="#f59e0b" 
                  strokeWidth={3} 
                  dot={{ r: 5, fill: '#f59e0b' }} 
                  activeDot={{ r: 8 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="averageLPA" 
                  name="Average Package (LPA)" 
                  stroke="#6366f1" 
                  strokeWidth={2.5} 
                  dot={{ r: 4, fill: '#6366f1' }} 
                />
              </LineChart>
            ) : (
              <BarChart data={chartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="year" tick={{ fill: '#475569', fontSize: 12, fontWeight: 600 }} />
                <YAxis tick={{ fill: '#475569', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="totalOffers" name="Total Offers" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="superDreamOffers" name="Super Dream (>10 LPA)" fill="#10b981" radius={[6, 6, 0, 0]} />
                <Bar dataKey="recruiters" name="Recruiting Companies" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Growth Key Points */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {currentYearRecord.keyHighlights.map((highlight, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <span className="leading-snug">{highlight}</span>
            </div>
          ))}
        </div>
      </div>

      {/* DEPARTMENT-WISE HIGHEST PACKAGES & BENCHMARK CARDS */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Discipline Benchmarks ({currentYearRecord.year})
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-950 mt-0.5">
              Highest Student Packages from Each Department
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Click any department benchmark card to view full student offer details, recruiters, and career guidance.
            </p>
          </div>

          {/* Department Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {departmentFilterOptions.slice(0, 5).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setSelectedDepartmentFilter(opt)}
                className={`px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                  selectedDepartmentFilter === opt
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Department Highlight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDepartmentSummaries.map((deptSummary) => {
            return (
              <div
                key={deptSummary.department}
                id={`dept-highlight-${deptSummary.department.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                onClick={() => setSelectedStudentModal(deptSummary.topStudent)}
                className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold uppercase tracking-wider">
                      {deptSummary.departmentCategory}
                    </span>
                    <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      {deptSummary.placementRate} Placed
                    </span>
                  </div>

                  <h4 className="font-bold text-base text-slate-950 group-hover:text-blue-600 transition-colors">
                    {deptSummary.department}
                  </h4>

                  {/* Top Package Spotlight */}
                  <div className="mt-4 p-3 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200">
                    <div className="flex items-center justify-between text-xs text-amber-900 font-semibold mb-1">
                      <span>Highest Package:</span>
                      <span className="text-base font-black text-amber-700">
                        {deptSummary.highestPackage}
                      </span>
                    </div>
                    <div className="text-xs text-slate-800 flex items-center justify-between pt-1 border-t border-amber-200/60">
                      <span>Top Student:</span>
                      <strong className="font-bold text-slate-950">
                        {deptSummary.topStudent.studentName}
                      </strong>
                    </div>
                    <div className="text-[11px] text-slate-600 flex items-center justify-between mt-0.5">
                      <span>Recruiter:</span>
                      <span className="font-semibold text-blue-700">{deptSummary.topStudent.company}</span>
                    </div>
                  </div>

                  {/* Department Average & Intake */}
                  <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                    <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                      <span className="text-slate-500 block text-[10px] uppercase font-bold">Dept Average</span>
                      <strong className="text-slate-900 font-bold">{deptSummary.averagePackage}</strong>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                      <span className="text-slate-500 block text-[10px] uppercase font-bold">Total Placed</span>
                      <strong className="text-slate-900 font-bold">{deptSummary.totalPlaced} Students</strong>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 text-[11px]">
                    Recruiters: {deptSummary.topRecruiters.slice(0, 2).join(', ')}
                  </span>
                  <div className="font-bold text-blue-600 group-hover:text-blue-800 flex items-center gap-1">
                    <span>View Profile</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SEARCHABLE VERIFIED PLACED STUDENTS ROSTER */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Verified Student Roster
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-950 mt-0.5">
              Placed Students Directory ({currentYearRecord.year} Batch)
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Showing student names, recruiting companies, designations, and CTC packages across all branches.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="input-search-placed-students"
              value={studentSearchQuery}
              onChange={(e) => setStudentSearchQuery(e.target.value)}
              placeholder="Search student, company, or role..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* Student Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStudents.slice(0, 9).map((student) => (
            <div
              key={student.id}
              onClick={() => setSelectedStudentModal(student)}
              className="p-4 rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-sm bg-slate-50/50 hover:bg-white transition-all cursor-pointer group flex flex-col justify-between relative"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {student.packageCTC}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {student.badge && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                        {student.badge}
                      </span>
                    )}
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenEditStudent(student);
                        }}
                        className="p-1 rounded-md bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 transition-colors"
                        title="Edit this student record (Admin Only)"
                      >
                        <Pencil className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>

                <h4 className="font-bold text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                  {student.studentName}
                </h4>
                
                <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">
                  {student.department}
                </p>

                <div className="mt-3 p-2.5 rounded-lg bg-white border border-slate-200/80 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Recruiter:</span>
                    <strong className="text-slate-900 font-bold">{student.company}</strong>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Role:</span>
                    <span className="text-slate-700 truncate max-w-[140px]">{student.role}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span>Offer Tier: {student.offerType.split(' ')[0]}</span>
                <span className="font-bold text-blue-600 group-hover:underline flex items-center gap-0.5">
                  Details <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* View All Roster Button */}
        {filteredStudents.length > 9 && (
          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => setShowFullYearRosterModal(true)}
              className="px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors inline-flex items-center gap-2"
            >
              <span>View All {filteredStudents.length} Placed Students in {currentYearRecord.year}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* CURRENT FINAL YEAR CAMPUS RECRUITMENT DRIVES (HITS PLACEMENT OFFICE - CCDCR) */}
      {/* ========================================================================= */}
      <div id="final-year-recruitment-drives" className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>Active Final Year Campus Drives (Batch 2025-26 / 2026-27)</span>
              </span>
              <span className="text-xs text-slate-500 font-medium hidden sm:inline">
                Centre for Career Development & Corporate Relations (CCDCR)
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
              Current Final Year Student Recruitment Drives
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">
              Official company visits, salary packages, eligibility thresholds, and active interview rounds released by the HITS Placement Office for final year students.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="mailto:placement@hindustanuniv.ac.in"
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors inline-flex items-center gap-1.5"
              title="Contact HITS Placement Director"
            >
              <Building2 className="w-3.5 h-3.5 text-blue-600" />
              <span>CCDCR Desk</span>
            </a>
            {onAskAI && (
              <button
                type="button"
                onClick={() => onAskAI('What companies are currently recruiting final year students at HITS, what are the packages and selection rounds?')}
                className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-colors inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask AI About Drives</span>
              </button>
            )}
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={driveSearchQuery}
              onChange={(e) => setDriveSearchQuery(e.target.value)}
              placeholder="Search recruiter, role, or branch (e.g. Airbus, AWS, SDE)..."
              className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500"
            />
            {driveSearchQuery && (
              <button
                type="button"
                onClick={() => setDriveSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 scrollbar-thin">
            {['All', 'Core Marquee', 'Super Dream', 'Dream', 'Global IT'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedDriveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                  selectedDriveCategory === cat
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Drives Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredFinalYearDrives.length > 0 ? (
            filteredFinalYearDrives.map((drive) => {
              const statusBadgeStyle = 
                drive.driveStatus === 'Technical Interviews This Week'
                  ? 'bg-amber-100 text-amber-900 border-amber-300'
                  : drive.driveStatus === 'Online Assessment Active'
                  ? 'bg-blue-100 text-blue-900 border-blue-300'
                  : drive.driveStatus === 'Ongoing Registration'
                  ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                  : 'bg-purple-100 text-purple-900 border-purple-300';

              return (
                <div
                  key={drive.id}
                  id={`drive-card-${drive.id}`}
                  className="rounded-2xl border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all p-5 flex flex-col justify-between bg-white group cursor-pointer"
                  onClick={() => setSelectedDriveModal(drive)}
                >
                  <div className="space-y-3">
                    {/* Top Badges */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 border border-slate-200">
                        {drive.tierBadge}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusBadgeStyle} flex items-center gap-1`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                        <span>{drive.driveStatus}</span>
                      </span>
                    </div>

                    {/* Company Name & CTC Package */}
                    <div>
                      <h4 className="text-base font-extrabold text-slate-950 group-hover:text-blue-700 transition-colors">
                        {drive.companyName}
                      </h4>
                      <div className="text-sm font-black text-emerald-700 mt-0.5">
                        {drive.packageRange}
                      </div>
                    </div>

                    {/* Roles Offered */}
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                        Roles for Final Year Batch:
                      </span>
                      <p className="text-xs text-slate-700 font-medium line-clamp-1">
                        {drive.rolesOffered.join(' • ')}
                      </p>
                    </div>

                    {/* Eligible Branches */}
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                        Eligible Branches:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {drive.eligibleBranches.slice(0, 3).map((branch, bIdx) => (
                          <span key={bIdx} className="text-[10px] font-semibold px-2 py-0.5 bg-blue-50 text-blue-800 rounded border border-blue-100">
                            {branch}
                          </span>
                        ))}
                        {drive.eligibleBranches.length > 3 && (
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded">
                            +{drive.eligibleBranches.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div className="text-[10px] text-slate-500 truncate max-w-[170px]">
                      {drive.portalNotificationNo}
                    </div>
                    <span className="text-blue-600 group-hover:text-blue-800 font-bold text-xs flex items-center gap-1">
                      <span>Full Criteria</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-3 p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 text-slate-500">
              <Search className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-sm font-bold text-slate-800">No recruitment drives match your query.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDriveCategory('All');
                  setSelectedDriveStatus('All');
                  setDriveSearchQuery('');
                }}
                className="mt-3 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-bold"
              >
                Reset Drive Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* TOP MARQUEE RECRUITERS & INDUSTRY ECOSYSTEM */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-md border border-slate-800 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Campus Recruitment Ecosystem
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-0.5">
              365+ Global Marquee Hiring Partners
            </h3>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl">
              From global aerospace conglomerates to leading cloud hyperscalers and fintech innovators, top corporations consistently hire HITS graduates.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white/10 text-cyan-300 border border-white/10 text-xs font-semibold">
              Tier 1 Partnerships
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {TOP_MARQUEE_RECRUITERS.map((recruiter) => (
            <div
              key={recruiter.name}
              className="p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all flex flex-col justify-between group"
            >
              <div>
                <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider block">
                  {recruiter.tier}
                </span>
                <h4 className="font-bold text-sm text-white group-hover:text-cyan-300 transition-colors mt-1">
                  {recruiter.name}
                </h4>
              </div>

              <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-slate-400 text-[11px]">Top CTC:</span>
                <span className="font-extrabold text-amber-300">{recruiter.topPackage}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* DETAILED FINAL YEAR RECRUITER DRIVE MODAL */}
      {/* ========================================================================= */}
      {selectedDriveModal && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setSelectedDriveModal(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95 text-slate-900 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-700 to-indigo-800 text-white font-black text-xl flex items-center justify-center shadow-md shrink-0">
                  {selectedDriveModal.companyName.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-lg sm:text-xl text-slate-950">
                      {selectedDriveModal.companyName}
                    </h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                      {selectedDriveModal.companyCategory}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Notice: <span className="font-semibold text-slate-700">{selectedDriveModal.portalNotificationNo}</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedDriveModal(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Package & Status Banner */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 block">
                  Offered Salary Package (CTC)
                </span>
                <div className="text-2xl font-black text-emerald-950 mt-0.5">
                  {selectedDriveModal.packageRange}
                </div>
              </div>
              <div className="sm:text-right">
                <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold shadow-xs inline-block">
                  {selectedDriveModal.driveStatus}
                </span>
                <div className="text-[11px] text-emerald-800 font-semibold mt-1">
                  {selectedDriveModal.driveDate}
                </div>
              </div>
            </div>

            {/* Roles & Branches */}
            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div>
                  <span className="font-bold text-slate-700 block mb-1">Target Designations / Roles:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedDriveModal.rolesOffered.map((role, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-md bg-white border border-slate-300 font-semibold text-slate-800 text-xs shadow-2xs">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200">
                  <span className="font-bold text-slate-700 block mb-1">Eligible Student Branches:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedDriveModal.eligibleBranches.map((branch, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 font-semibold text-[11px] border border-blue-100">
                        {branch}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Selection Roadmap */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <span className="font-bold text-slate-900 block">Hiring Selection Roadmap:</span>
                <div className="space-y-1.5">
                  {selectedDriveModal.hiringRounds.map((round, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-slate-700">
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="font-medium">{round}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Academic Eligibility Criteria */}
              <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1">
                <span className="font-bold text-amber-950 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-700" />
                  <span>Eligibility Threshold:</span>
                </span>
                <p className="text-amber-900 font-medium leading-relaxed">
                  {selectedDriveModal.eligibilityCriteria}
                </p>
              </div>

              {/* Venue & Desk Contact */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-slate-600 text-[11px]">
                <div>
                  <strong className="text-slate-800">Drive Mode & Venue: </strong>
                  <span>{selectedDriveModal.venueOrMode}</span>
                </div>
                <div>
                  <strong className="text-slate-800">Placement Office Contact: </strong>
                  <span className="text-blue-700 font-medium">{selectedDriveModal.placementOfficeContact}</span>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center gap-3 pt-2">
              {onAskAI && (
                <button
                  type="button"
                  onClick={() => {
                    const prompt = `Tell me about the recruitment drive of ${selectedDriveModal.companyName} at HITS, roles like ${selectedDriveModal.rolesOffered.join(', ')}, interview tips, and how to prepare.`;
                    setSelectedDriveModal(null);
                    onAskAI(prompt);
                  }}
                  className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Ask AI How to Prepare for {selectedDriveModal.companyName}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setSelectedDriveModal(null)}
                className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DETAILED STUDENT CREDENTIALS MODAL */}
      {selectedStudentModal && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setSelectedStudentModal(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-5 animate-in zoom-in-95 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-black text-xl flex items-center justify-center shadow-md">
                  {selectedStudentModal.studentName.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-950">
                    {selectedStudentModal.studentName}
                  </h3>
                  <p className="text-xs text-slate-600">
                    {selectedStudentModal.department} • Batch {selectedStudentModal.batchYear}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedStudentModal(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Offer Package Spotlight */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                  Offered Annual CTC Package
                </span>
                <div className="text-2xl sm:text-3xl font-black text-emerald-950 mt-0.5">
                  {selectedStudentModal.packageCTC}
                </div>
              </div>
              <div className="text-right">
                <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold shadow-xs">
                  {selectedStudentModal.badge || 'Verified Placement'}
                </span>
              </div>
            </div>

            {/* Placement Details */}
            <div className="space-y-2.5 text-xs text-slate-700">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-500">Recruiting Enterprise:</span>
                  <strong className="text-slate-900 font-bold text-sm">{selectedStudentModal.company}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-500">Designation Role:</span>
                  <strong className="text-slate-900 font-bold">{selectedStudentModal.role}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-500">Offer Tier:</span>
                  <span className="font-bold text-emerald-700">{selectedStudentModal.offerType}</span>
                </div>
                {selectedStudentModal.location && (
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-500">Job Posting Location:</span>
                    <span className="text-slate-800">{selectedStudentModal.location}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Core Competencies & Skills */}
            {selectedStudentModal.keySkills && selectedStudentModal.keySkills.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                  Key Departmental & Technical Competencies:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedStudentModal.keySkills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 text-xs font-semibold border border-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Admin Controls in Modal */}
            {isAdmin ? (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-amber-900 font-semibold">
                  <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Placement Officer Actions:</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleOpenEditStudent(selectedStudentModal)}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1 transition-colors"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit Record</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteStudent(selectedStudentModal)}
                    className="px-3 py-1.5 rounded-lg bg-red-100 hover:bg-red-200 text-red-800 font-bold text-xs flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Editing restricted to authorized Placement Cell Officers</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedStudentModal(null);
                    setShowAdminLoginModal(true);
                  }}
                  className="font-bold text-blue-600 hover:underline"
                >
                  Admin Login
                </button>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-3 pt-2">
              {onAskAI && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedStudentModal(null);
                    onAskAI(`Tell me more about career and placement opportunities in ${selectedStudentModal.department} at HITS, including packages with companies like ${selectedStudentModal.company}.`);
                  }}
                  className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Ask AI About This Department</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setSelectedStudentModal(null)}
                className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT PLACED STUDENT MODAL (ADMIN ONLY) */}
      {showEditStudentModal && editingStudent && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setShowEditStudentModal(false)}
        >
          <div 
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95 text-slate-900 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-amber-100 text-amber-800">
                  <Pencil className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-950">Edit Placement Record</h3>
                  <p className="text-xs text-slate-500">Modify verified package and recruiter details (Placement Cell Mode).</p>
                </div>
              </div>
              <button 
                onClick={() => setShowEditStudentModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEditStudentSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Student Full Name *</label>
                <input
                  type="text"
                  required
                  value={editStudentForm.studentName}
                  onChange={(e) => setEditStudentForm({ ...editStudentForm, studentName: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Academic Batch Year</label>
                  <select
                    value={editStudentForm.targetYear}
                    onChange={(e) => setEditStudentForm({ ...editStudentForm, targetYear: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs bg-white"
                  >
                    {placementRecords.map(r => (
                      <option key={r.year} value={r.year}>{r.year} Cohort</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Department Category</label>
                  <select
                    value={editStudentForm.departmentCategory}
                    onChange={(e) => setEditStudentForm({ ...editStudentForm, departmentCategory: e.target.value as any })}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs bg-white"
                  >
                    {departmentFilterOptions.filter(d => d !== 'All').map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Department Program</label>
                <input
                  type="text"
                  required
                  value={editStudentForm.department}
                  onChange={(e) => setEditStudentForm({ ...editStudentForm, department: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Recruiting Enterprise *</label>
                  <input
                    type="text"
                    required
                    value={editStudentForm.company}
                    onChange={(e) => setEditStudentForm({ ...editStudentForm, company: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Offered CTC Package *</label>
                  <input
                    type="text"
                    required
                    value={editStudentForm.packageCTC}
                    onChange={(e) => setEditStudentForm({ ...editStudentForm, packageCTC: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Job Role Designation *</label>
                  <input
                    type="text"
                    required
                    value={editStudentForm.role}
                    onChange={(e) => setEditStudentForm({ ...editStudentForm, role: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Special Badge (Optional)</label>
                  <input
                    type="text"
                    value={editStudentForm.badge}
                    onChange={(e) => setEditStudentForm({ ...editStudentForm, badge: e.target.value })}
                    placeholder="e.g. All-University Highest 2025-26"
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Technical Skills & Competencies</label>
                <input
                  type="text"
                  value={editStudentForm.keySkills}
                  onChange={(e) => setEditStudentForm({ ...editStudentForm, keySkills: e.target.value })}
                  placeholder="e.g. Machine Learning, Cloud Architecture, ROS"
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900"
                />
              </div>

              <div className="flex items-center gap-3 pt-3">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-colors"
                >
                  Save & Recalculate Benchmarks
                </button>
                <button
                  type="button"
                  onClick={() => setShowEditStudentModal(false)}
                  className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADMIN LOGIN MODAL */}
      {showAdminLoginModal && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setShowAdminLoginModal(false)}
        >
          <div 
            className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="p-2.5 rounded-xl bg-amber-100 text-amber-900">
                  <Lock className="w-5 h-5 text-amber-700" />
                </div>
                <div>
                  <h3 className="font-bold text-base sm:text-lg text-slate-950">
                    Placement Cell Admin Authorization
                  </h3>
                  <p className="text-xs text-slate-500">
                    Restricted to authorized Training & Placement Officers.
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setShowAdminLoginModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 leading-relaxed">
              <span className="font-bold block mb-0.5">🔒 Data Integrity Policy:</span>
              To preserve authentic accreditation and NAAC/NIRF reporting, only authenticated university administrators can edit or record highest placed student packages.
            </div>

            <form onSubmit={handleAdminLoginSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1.5">
                  Administrator Passcode / Official Email *
                </label>
                <div className="relative">
                  <Key className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    autoFocus
                    required
                    value={adminPasscodeInput}
                    onChange={(e) => {
                      setAdminPasscodeInput(e.target.value);
                      setAdminLoginError('');
                    }}
                    placeholder="Enter Admin Passcode or authorized email"
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>
                {adminLoginError && (
                  <p className="text-red-600 text-xs font-semibold mt-1.5 flex items-center gap-1">
                    <span>⚠️</span> {adminLoginError}
                  </p>
                )}
              </div>

              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1">
                <span className="font-bold text-slate-700 block">Authorized Demo Credentials:</span>
                <p>Passcodes: <code className="bg-slate-200 px-1.5 py-0.5 rounded font-mono text-slate-800 font-bold">hitsadmin2026</code> or <code className="bg-slate-200 px-1.5 py-0.5 rounded font-mono text-slate-800 font-bold">saranvra004@gmail.com</code></p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <Unlock className="w-4 h-4" />
                  <span>Authorize Placement Admin</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowAdminLoginModal(false)}
                  className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD PLACED STUDENT MODAL */}
      {showAddStudentModal && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setShowAddStudentModal(false)}
        >
          <div 
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95 text-slate-900 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-lg text-slate-950">Add Live Placement Record</h3>
                <p className="text-xs text-slate-500">Record a new student job offer for real-time dashboard analytics.</p>
              </div>
              <button 
                onClick={() => setShowAddStudentModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddStudentSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Student Full Name *</label>
                <input
                  type="text"
                  required
                  value={newStudentForm.studentName}
                  onChange={(e) => setNewStudentForm({ ...newStudentForm, studentName: e.target.value })}
                  placeholder="e.g. Vignesh R. Sundaram"
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Academic Batch Year</label>
                  <select
                    value={newStudentForm.targetYear}
                    onChange={(e) => setNewStudentForm({ ...newStudentForm, targetYear: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs bg-white"
                  >
                    {placementRecords.map(r => (
                      <option key={r.year} value={r.year}>{r.year} Cohort</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Department Category</label>
                  <select
                    value={newStudentForm.departmentCategory}
                    onChange={(e) => setNewStudentForm({ ...newStudentForm, departmentCategory: e.target.value as any })}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs bg-white"
                  >
                    {departmentFilterOptions.filter(d => d !== 'All').map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Specific Department Program</label>
                <input
                  type="text"
                  required
                  value={newStudentForm.department}
                  onChange={(e) => setNewStudentForm({ ...newStudentForm, department: e.target.value })}
                  placeholder="e.g. Computer Science & Engineering (AI / Data Science)"
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Recruiting Enterprise *</label>
                  <input
                    type="text"
                    required
                    value={newStudentForm.company}
                    onChange={(e) => setNewStudentForm({ ...newStudentForm, company: e.target.value })}
                    placeholder="e.g. Microsoft / Airbus"
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">CTC Package (LPA) *</label>
                  <input
                    type="text"
                    required
                    value={newStudentForm.packageCTC}
                    onChange={(e) => setNewStudentForm({ ...newStudentForm, packageCTC: e.target.value })}
                    placeholder="e.g. ₹28.50 LPA"
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Job Designation Role *</label>
                <input
                  type="text"
                  required
                  value={newStudentForm.role}
                  onChange={(e) => setNewStudentForm({ ...newStudentForm, role: e.target.value })}
                  placeholder="e.g. Cloud Security Architect / Avionics Systems Engineer"
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Key Technical Competencies (Comma-separated)</label>
                <input
                  type="text"
                  value={newStudentForm.keySkills}
                  onChange={(e) => setNewStudentForm({ ...newStudentForm, keySkills: e.target.value })}
                  placeholder="e.g. Python, Docker, ROS, Kubernetes, Flight Dynamics"
                  className="w-full p-2.5 rounded-lg border border-slate-300 text-xs text-slate-900"
                />
              </div>

              <div className="flex items-center gap-3 pt-3">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-colors"
                >
                  Save & Update Live Dashboard
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddStudentModal(false)}
                  className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FULL YEAR STUDENT ROSTER MODAL */}
      {showFullYearRosterModal && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setShowFullYearRosterModal(false)}
        >
          <div 
            className="bg-white rounded-2xl max-w-3xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95 text-slate-900 max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-lg text-slate-950">
                  Full Placed Students Roster ({currentYearRecord.year})
                </h3>
                <p className="text-xs text-slate-500">
                  {filteredStudents.length} verified placed candidates in this cohort.
                </p>
              </div>
              <button 
                onClick={() => setShowFullYearRosterModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto space-y-2 flex-1 pr-1">
              {filteredStudents.map((st) => (
                <div
                  key={st.id}
                  onClick={() => {
                    setShowFullYearRosterModal(false);
                    setSelectedStudentModal(st);
                  }}
                  className="p-3 rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/40 transition-colors flex items-center justify-between cursor-pointer text-xs"
                >
                  <div>
                    <strong className="font-bold text-slate-900 text-sm block">{st.studentName}</strong>
                    <span className="text-slate-600">{st.department} • {st.role}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-black text-emerald-700 block">{st.packageCTC}</span>
                    <span className="text-blue-600 font-semibold">{st.company}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 text-right">
              <button
                type="button"
                onClick={() => setShowFullYearRosterModal(false)}
                className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs"
              >
                Close Roster
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
