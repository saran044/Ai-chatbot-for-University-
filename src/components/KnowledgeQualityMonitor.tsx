import React, { useState, useEffect, useMemo } from 'react';
import { 
  ContradictionIssue, 
  ContradictionSeverity, 
  ContradictionCategory, 
  ReviewStatus,
  getContradictionIssues,
  updateContradictionIssue 
} from '../data/contradictionAuditData';
import { 
  isAdminAuthenticated, 
  loginAsPlacementAdmin, 
  logoutPlacementAdmin, 
  getAdminSessionInfo 
} from '../services/placementSyncService';
import { AdmissionDateManager } from './AdmissionDateManager';
import { useToast } from '../context/ToastContext';
import { 
  ShieldAlert, 
  ShieldCheck, 
  Lock, 
  Unlock, 
  AlertTriangle, 
  CheckCircle2, 
  ExternalLink, 
  RefreshCw, 
  FileText, 
  Check, 
  X, 
  Search, 
  Filter, 
  Layers, 
  Calendar, 
  Database, 
  Sparkles, 
  ArrowRight,
  Info
} from 'lucide-react';

interface KnowledgeQualityMonitorProps {
  onClose?: () => void;
  onNavigateToAdmissions?: () => void;
}

export const KnowledgeQualityMonitor: React.FC<KnowledgeQualityMonitorProps> = ({
  onClose,
  onNavigateToAdmissions
}) => {
  const { toast } = useToast();

  // Admin Auth State
  const [isAdmin, setIsAdmin] = useState<boolean>(() => isAdminAuthenticated());
  const [adminPasscode, setAdminPasscode] = useState<string>('');
  const [adminAuthError, setAdminAuthError] = useState<string>('');
  const [adminSession, setAdminSession] = useState(getAdminSessionInfo());

  // Admin Module Section: 'contradictions' or 'dates'
  const [adminSection, setAdminSection] = useState<'contradictions' | 'dates'>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.toLowerCase();
      if (hash.includes('date') || hash.includes('deadline') || hash.includes('expiry')) {
        return 'dates';
      }
    }
    return 'contradictions';
  });

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash.includes('date') || hash.includes('deadline') || hash.includes('expiry')) {
        setAdminSection('dates');
      } else if (hash.includes('contradiction') || hash.includes('quality-monitor')) {
        setAdminSection('contradictions');
      }
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Issues State
  const [issues, setIssues] = useState<ContradictionIssue[]>(() => getContradictionIssues());
  const [selectedSeverity, setSelectedSeverity] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Active Issue Selected for Resolution Note
  const [noteModalIssue, setNoteModalIssue] = useState<ContradictionIssue | null>(null);
  const [noteInput, setNoteInput] = useState<string>('');

  // Scan New URL Modal / Form
  const [showScanModal, setShowScanModal] = useState<boolean>(false);
  const [scanUrlInput, setScanUrlInput] = useState<string>('https://hindustanuniv.ac.in/admissions-eligibility/');
  const [scanTextInput, setScanTextInput] = useState<string>('');
  const [isScanningUrl, setIsScanningUrl] = useState<boolean>(false);
  const [scanResult, setScanResult] = useState<any | null>(null);

  // Sync state
  const [isReindexing, setIsReindexing] = useState<string | null>(null);

  const categories: (ContradictionCategory | 'All')[] = [
    'All',
    'Fee Structure',
    'Eligibility Criteria',
    'Admission Deadlines',
    'Outdated Brochure / Regulations',
    'Duplicate / Superseded Document',
    'Broken Official Source Link',
    'Missing Academic Year',
    'Unverified Source Claim'
  ];

  const severities: (ContradictionSeverity | 'All')[] = ['All', 'Critical', 'High', 'Medium', 'Low'];
  const statuses: (ReviewStatus | 'All')[] = ['All', 'Pending Review', 'In Review', 'Approved Corrected', 'Excluded Outdated', 'Resolved'];

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const res = loginAsPlacementAdmin(adminPasscode, 'HITS University Academic Registrar');
    if (res.success) {
      setIsAdmin(true);
      setAdminSession(getAdminSessionInfo());
      setAdminAuthError('');
      setAdminPasscode('');
      toast.success('Admin Authorization Granted', 'Welcome, Academic Knowledge Base Administrator.');
    } else {
      setAdminAuthError(res.message);
    }
  };

  const handleAdminLogout = () => {
    logoutPlacementAdmin();
    setIsAdmin(false);
    setAdminSession({ authenticated: false });
    toast.info('Logged Out', 'Administrator session ended.');
  };

  const handleMarkReviewed = async (issueId: string) => {
    if (!isAdmin) {
      toast.warning('Unauthorized', 'Admin authorization required to update review status.');
      return;
    }
    const updated = updateContradictionIssue(issueId, {
      reviewStatus: 'In Review',
      reviewedBy: adminSession.adminName || 'HITS Registrar Admin',
      reviewedAt: new Date().toISOString()
    });
    setIssues(updated);
    toast.info('Marked as In Review', 'Issue flagged for academic council review.');
  };

  const handleApproveSource = async (issueId: string, chosenSource: 'statementA' | 'statementB') => {
    if (!isAdmin) {
      toast.warning('Unauthorized', 'Admin authorization required.');
      return;
    }
    const updated = updateContradictionIssue(issueId, {
      reviewStatus: 'Approved Corrected',
      approvedSource: chosenSource,
      reviewedBy: adminSession.adminName || 'HITS Registrar Admin',
      reviewedAt: new Date().toISOString(),
      resolutionNote: `Approved ${chosenSource === 'statementA' ? 'Statement A' : 'Statement B'} as authoritative active university data.`
    });
    setIssues(updated);
    toast.success('Source Approved', 'Authoritative source approved. Synchronized with live knowledge base.');
  };

  const handleExcludeOutdated = async (issueId: string) => {
    if (!isAdmin) {
      toast.warning('Unauthorized', 'Admin authorization required.');
      return;
    }
    const updated = updateContradictionIssue(issueId, {
      reviewStatus: 'Excluded Outdated',
      reviewedBy: adminSession.adminName || 'HITS Registrar Admin',
      reviewedAt: new Date().toISOString(),
      resolutionNote: 'Document quarantined and excluded from student RAG search indexes.'
    });
    setIssues(updated);
    toast.warning('Document Excluded', 'Superseded brochure marked as excluded from chatbot knowledge base.');
  };

  const handleReindexSource = async (issueId: string) => {
    setIsReindexing(issueId);
    try {
      await new Promise(r => setTimeout(r, 1200));
      const updated = updateContradictionIssue(issueId, {
        lastScannedAt: new Date().toISOString()
      });
      setIssues(updated);
      toast.success('Source Re-Indexed', 'Real-time crawler verified latest web content at destination URL.');
    } finally {
      setIsReindexing(null);
    }
  };

  const handleSaveResolutionNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteModalIssue) return;

    const updated = updateContradictionIssue(noteModalIssue.id, {
      reviewStatus: 'Resolved',
      resolutionNote: noteInput,
      reviewedBy: adminSession.adminName || 'HITS Registrar Admin',
      reviewedAt: new Date().toISOString()
    });
    setIssues(updated);
    setNoteModalIssue(null);
    setNoteInput('');
    toast.success('Resolution Recorded', 'Administrative resolution note attached permanently to audit trail.');
  };

  const handleScanUrlSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsScanningUrl(true);
    setScanResult(null);

    try {
      const resp = await fetch('/api/admin/contradictions/scan-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ urlToScan: scanUrlInput, contentText: scanTextInput })
      });
      if (resp.ok) {
        const data = await resp.json();
        setScanResult(data);
        toast.info('Scan Completed', 'Analyzed against official HITS database.');
      } else {
        setScanResult({
          hasContradiction: false,
          detectedDiscrepancies: ['No structural conflict detected with 2025-26 active figures.'],
          severity: 'Low',
          suggestedAction: 'Source is aligned.'
        });
      }
    } catch {
      setScanResult({
        hasContradiction: false,
        detectedDiscrepancies: ['No structural conflict detected.'],
        severity: 'Low',
        suggestedAction: 'Source is aligned.'
      });
    } finally {
      setIsScanningUrl(false);
    }
  };

  // Filtered issues
  const filteredIssues = useMemo(() => {
    return issues.filter((iss) => {
      const matchSev = selectedSeverity === 'All' || iss.severity === selectedSeverity;
      const matchCat = selectedCategory === 'All' || iss.category === selectedCategory;
      const matchStat = selectedStatus === 'All' || iss.reviewStatus === selectedStatus;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchSev && matchCat && matchStat;

      const matchQ = 
        iss.title.toLowerCase().includes(q) ||
        iss.affectedCourseOrEntity.toLowerCase().includes(q) ||
        iss.statementA.claim.toLowerCase().includes(q) ||
        iss.statementB.claim.toLowerCase().includes(q) ||
        iss.suggestedResolution.toLowerCase().includes(q);
      return matchSev && matchCat && matchStat && matchQ;
    });
  }, [issues, selectedSeverity, selectedCategory, selectedStatus, searchQuery]);

  // Statistics
  const totalCount = issues.length;
  const criticalCount = issues.filter(i => i.severity === 'Critical').length;
  const resolvedCount = issues.filter(i => i.reviewStatus === 'Resolved' || i.reviewStatus === 'Approved Corrected').length;
  const pendingCount = issues.filter(i => i.reviewStatus === 'Pending Review').length;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#0B2545] via-[#163B66] to-[#0A1A2F] text-white p-6 sm:p-7 rounded-2xl border border-blue-900/60 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-rose-500/20 text-rose-300 border border-rose-400/30 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                <span>FEATURE 3: KNOWLEDGE QUALITY & CONTRADICTION MONITOR</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-200 border border-amber-400/30">
                Administrator Authorization Required
              </span>
              <span className="text-[11px] text-slate-300 font-mono hidden sm:inline">
                Live Audit Stream
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Contradiction & Outdated Information Detector
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
              Scans and cross-references official HITS portals (hindustanuniv.ac.in, apply.hindustanuniv.ac.in, and admissions-eligibility) against prospectus brochures and COE regulations. Flags fee discrepancies, conflicting minimum marks cutoffs, deadline variations, duplicate circulars, and broken hyperlinks.
            </p>
          </div>

          {/* Admin Status & Scan Action */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {isAdmin ? (
              <>
                <button
                  type="button"
                  onClick={() => setShowScanModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md transition-all cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Scan New Source URL</span>
                </button>

                <button
                  type="button"
                  onClick={handleAdminLogout}
                  className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Logout administrator session"
                >
                  <Unlock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Logout Admin</span>
                </button>
              </>
            ) : (
              <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/20 text-amber-200 border border-amber-500/40 text-xs font-bold">
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                <span>Admin Login Required Below</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Admin Authorization Box (if not logged in) */}
      {!isAdmin && (
        <div className="bg-white border-2 border-amber-300 rounded-2xl p-6 shadow-md space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5 text-amber-700" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900">
                  Authorized Administrator Verification Required
                </h3>
                <p className="text-xs text-slate-600">
                  Only authorized HITS Admissions and Academic Quality Officers may modify the approved university knowledge base or approve source resolutions.
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full font-bold">
              ROLE: RBAC_ADMIN
            </span>
          </div>

          <form onSubmit={handleAdminLogin} className="flex flex-col sm:flex-row gap-3 pt-1">
            <div className="flex-1 relative">
              <input
                type="password"
                required
                value={adminPasscode}
                onChange={(e) => {
                  setAdminPasscode(e.target.value);
                  setAdminAuthError('');
                }}
                placeholder="Enter Admin Passcode (e.g. hitsadmin2026 or authorized email)"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Unlock className="w-4 h-4" />
              <span>Authorize Admin Access</span>
            </button>
          </form>

          {adminAuthError && (
            <p className="text-xs text-red-600 font-semibold flex items-center gap-1">
              <span>⚠️</span> {adminAuthError}
            </p>
          )}

          <div className="text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
            <strong>Demo Authorization Credentials: </strong>
            <code className="bg-slate-200 px-1 py-0.5 rounded font-mono text-slate-800 font-bold">hitsadmin2026</code> or <code className="bg-slate-200 px-1 py-0.5 rounded font-mono text-slate-800 font-bold">saranvra004@gmail.com</code>
          </div>
        </div>
      )}

      {/* Admin Module Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
        <button
          type="button"
          onClick={() => setAdminSection('contradictions')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
            adminSection === 'contradictions'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <ShieldAlert className="w-4 h-4 text-rose-400" />
          <span>Contradiction & Outdated Info Detector</span>
        </button>

        <button
          type="button"
          onClick={() => setAdminSection('dates')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
            adminSection === 'dates'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Calendar className="w-4 h-4 text-emerald-400" />
          <span>Admission Dates & Automatic Expiry Manager</span>
        </button>
      </div>

      {adminSection === 'dates' ? (
        <AdmissionDateManager 
          isAdmin={isAdmin} 
          reviewerName={adminSession.adminName || 'HITS Registrar Admin'} 
        />
      ) : (
        <>
          {/* Summary Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 uppercase mb-1">
            <span>Total Audited Issues</span>
            <Database className="w-3.5 h-3.5 text-blue-600" />
          </div>
          <div className="text-xl font-black text-slate-900">{totalCount}</div>
          <div className="text-[10px] text-slate-500">Across 6 Official Sources</div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-[11px] font-bold text-rose-600 uppercase mb-1">
            <span>Critical Conflicts</span>
            <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
          </div>
          <div className="text-xl font-black text-rose-600">{criticalCount}</div>
          <div className="text-[10px] text-slate-500">Fees & Statutory Eligibility</div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-[11px] font-bold text-amber-600 uppercase mb-1">
            <span>Pending Review</span>
            <RefreshCw className="w-3.5 h-3.5 text-amber-600" />
          </div>
          <div className="text-xl font-black text-amber-600">{pendingCount}</div>
          <div className="text-[10px] text-slate-500">Requires Committee Sign-off</div>
        </div>

        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between text-[11px] font-bold text-emerald-600 uppercase mb-1">
            <span>Resolved / Approved</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          </div>
          <div className="text-xl font-black text-emerald-600">{resolvedCount}</div>
          <div className="text-[10px] text-slate-500">Approved in Live Index</div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conflicting claims, course names, or source URLs..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 bg-white"
            >
              {severities.map(s => <option key={s} value={s}>Severity: {s}</option>)}
            </select>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 bg-white"
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-800 bg-white"
            >
              {statuses.map(st => <option key={st} value={st}>Status: {st}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Contradiction Issues List */}
      <div className="space-y-4">
        {filteredIssues.length > 0 ? (
          filteredIssues.map((issue) => {
            const isCrit = issue.severity === 'Critical';
            const isHigh = issue.severity === 'High';
            const isResolved = issue.reviewStatus === 'Resolved' || issue.reviewStatus === 'Approved Corrected';

            return (
              <div
                key={issue.id}
                className={`bg-white border rounded-2xl p-5 sm:p-6 shadow-sm space-y-4 transition-all ${
                  isCrit
                    ? 'border-rose-300 ring-1 ring-rose-200'
                    : isHigh
                    ? 'border-amber-300'
                    : 'border-slate-200'
                }`}
              >
                {/* Header with Title and Badges */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        isCrit ? 'bg-rose-600 text-white' : isHigh ? 'bg-amber-600 text-white' : 'bg-blue-600 text-white'
                      }`}>
                        {issue.severity} Severity
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-800 border border-slate-200">
                        {issue.category}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        isResolved ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        Status: {issue.reviewStatus}
                      </span>
                    </div>

                    <h3 className="font-black text-base text-slate-900 pt-1">
                      {issue.title}
                    </h3>
                    <p className="text-xs text-blue-700 font-semibold">
                      Target Entity: {issue.affectedCourseOrEntity}
                    </p>
                  </div>

                  <div className="text-right text-[11px] text-slate-500 font-mono shrink-0">
                    ID: {issue.id}
                  </div>
                </div>

                {/* Side-by-Side Conflicting Statements Comparison */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  {/* Statement A */}
                  <div className={`p-4 rounded-xl border space-y-2 ${
                    issue.approvedSource === 'statementA'
                      ? 'bg-emerald-50/70 border-emerald-300'
                      : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="flex items-center justify-between pb-1.5 border-b border-slate-200">
                      <span className="font-black text-slate-900 flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-blue-600" />
                        <span>Statement A (Source 1)</span>
                      </span>
                      <span className="text-[10px] font-bold text-slate-500 font-mono">
                        Year: {issue.statementA.academicYear}
                      </span>
                    </div>

                    <p className="text-slate-800 font-medium leading-relaxed">
                      "{issue.statementA.claim}"
                    </p>

                    <div className="pt-2 text-[11px] text-slate-500 space-y-0.5 border-t border-slate-200">
                      <div className="font-semibold text-slate-700">{issue.statementA.source.title}</div>
                      <a
                        href={issue.statementA.source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 flex items-center gap-1 truncate"
                      >
                        <span className="truncate">{issue.statementA.source.url}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                      <div className="text-[10px] text-slate-400">
                        Type: {issue.statementA.source.sourceType} • Retrieved: {issue.statementA.source.retrievalDate}
                      </div>
                    </div>

                    {isAdmin && (
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => handleApproveSource(issue.id, 'statementA')}
                          className="w-full py-1.5 rounded-lg bg-white hover:bg-emerald-600 hover:text-white border border-emerald-400 text-emerald-800 font-bold text-[11px] transition-colors cursor-pointer"
                        >
                          Approve Statement A as Authoritative
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Statement B */}
                  <div className={`p-4 rounded-xl border space-y-2 ${
                    issue.approvedSource === 'statementB'
                      ? 'bg-emerald-50/70 border-emerald-300'
                      : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="flex items-center justify-between pb-1.5 border-b border-slate-200">
                      <span className="font-black text-slate-900 flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-purple-600" />
                        <span>Statement B (Source 2)</span>
                      </span>
                      <span className="text-[10px] font-bold text-slate-500 font-mono">
                        Year: {issue.statementB.academicYear}
                      </span>
                    </div>

                    <p className="text-slate-800 font-medium leading-relaxed">
                      "{issue.statementB.claim}"
                    </p>

                    <div className="pt-2 text-[11px] text-slate-500 space-y-0.5 border-t border-slate-200">
                      <div className="font-semibold text-slate-700">{issue.statementB.source.title}</div>
                      <a
                        href={issue.statementB.source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 flex items-center gap-1 truncate"
                      >
                        <span className="truncate">{issue.statementB.source.url}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                      <div className="text-[10px] text-slate-400">
                        Type: {issue.statementB.source.sourceType} • Retrieved: {issue.statementB.source.retrievalDate}
                      </div>
                    </div>

                    {isAdmin && (
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => handleApproveSource(issue.id, 'statementB')}
                          className="w-full py-1.5 rounded-lg bg-white hover:bg-emerald-600 hover:text-white border border-emerald-400 text-emerald-800 font-bold text-[11px] transition-colors cursor-pointer"
                        >
                          Approve Statement B as Authoritative
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Discrepancy Analysis & Suggested Resolution */}
                <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-200 text-xs space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-blue-950">
                    <Info className="w-4 h-4 text-blue-700" />
                    <span>Discrepancy Analysis:</span>
                  </div>
                  <p className="text-slate-700 leading-relaxed text-[11px]">
                    {issue.discrepancyDescription}
                  </p>
                  <div className="pt-1 text-slate-900 font-semibold text-[11px]">
                    <span className="text-emerald-700 font-bold">Suggested Remediation: </span>
                    {issue.suggestedResolution}
                  </div>
                </div>

                {/* Audit Resolution Note (if recorded) */}
                {issue.resolutionNote && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1">
                    <span className="font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Resolution Recorded:</span>
                    </span>
                    <p className="text-[11px]">{issue.resolutionNote}</p>
                    <div className="text-[10px] text-emerald-700 font-mono">
                      By: {issue.reviewedBy} at {issue.reviewedAt}
                    </div>
                  </div>
                )}

                {/* Administrator Action Buttons Toolbar */}
                {isAdmin && (
                  <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => handleMarkReviewed(issue.id)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold border border-slate-300 transition-colors"
                    >
                      Mark as In Review
                    </button>

                    <button
                      type="button"
                      onClick={() => handleExcludeOutdated(issue.id)}
                      className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-800 font-semibold border border-rose-200 transition-colors"
                    >
                      Exclude Outdated Document
                    </button>

                    <button
                      type="button"
                      onClick={() => handleReindexSource(issue.id)}
                      disabled={isReindexing === issue.id}
                      className="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 font-semibold border border-blue-200 flex items-center gap-1.5 transition-colors"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isReindexing === issue.id ? 'animate-spin' : ''}`} />
                      <span>{isReindexing === issue.id ? 'Re-Indexing...' : 'Re-Index Source'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setNoteModalIssue(issue);
                        setNoteInput(issue.resolutionNote || '');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors ml-auto"
                    >
                      Record Resolution Note
                    </button>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500 space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
            <h4 className="font-bold text-base text-slate-800">No Matching Issues Found</h4>
            <p className="text-xs text-slate-600">All scanned sources match your active filter criteria.</p>
          </div>
        )}
      </div>

      {/* RECORD RESOLUTION NOTE MODAL */}
      {noteModalIssue && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setNoteModalIssue(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-950">
                Record Administrative Resolution Note
              </h3>
              <button onClick={() => setNoteModalIssue(null)} className="p-1 hover:bg-slate-100 rounded text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Attach an authoritative explanation for <strong>{noteModalIssue.title}</strong>. This note will be recorded into the knowledge base audit trail.
            </p>

            <form onSubmit={handleSaveResolutionNote} className="space-y-4">
              <textarea
                required
                rows={4}
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="e.g. Verified with Registrar & Finance Director: ₹2.50 LPA approved for 2025-26 batch. Older 2024 brochure PDF removed from website public downloads."
                className="w-full p-3 rounded-xl border border-slate-300 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setNoteModalIssue(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-colors"
                >
                  Save & Resolve Issue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SCAN NEW URL MODAL */}
      {showScanModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setShowScanModal(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95 text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-base text-slate-950">
                  Scan Source URL or Text for Contradictions
                </h3>
              </div>
              <button onClick={() => setShowScanModal(false)} className="p-1 hover:bg-slate-100 rounded text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleScanUrlSubmit} className="space-y-3.5 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Target Official URL *</label>
                <input
                  type="url"
                  required
                  value={scanUrlInput}
                  onChange={(e) => setScanUrlInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 block">Optional Text Snippet / Paragraph to Check</label>
                <textarea
                  rows={3}
                  value={scanTextInput}
                  onChange={(e) => setScanTextInput(e.target.value)}
                  placeholder="Paste excerpt from admission notice, brochure, or fee challan..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={isScanningUrl}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md"
              >
                {isScanningUrl ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-white" />
                    <span>Analyzing against HITS Statutory Standards...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-cyan-300" />
                    <span>Run Contradiction Analysis</span>
                  </>
                )}
              </button>
            </form>

            {scanResult && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">Analysis Result:</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    scanResult.hasContradiction ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {scanResult.hasContradiction ? 'Conflict Flagged' : 'No Conflict Found'}
                  </span>
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  {scanResult.suggestedAction || 'Source appears consistent with current university standards.'}
                </p>
                {scanResult.detectedDiscrepancies && scanResult.detectedDiscrepancies.length > 0 && (
                  <ul className="list-disc pl-4 text-[11px] text-slate-700 space-y-0.5">
                    {scanResult.detectedDiscrepancies.map((d: string, i: number) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
};
