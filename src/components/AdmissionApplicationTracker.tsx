import React, { useState } from 'react';
import { AdmissionApplicationRecord } from '../types';
import { getAdmissionApplicationStatus } from '../services/dbService';
import { useToast } from '../context/ToastContext';
import { 
  Search, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  FileText, 
  Calendar, 
  ShieldCheck, 
  User, 
  Building2, 
  GraduationCap, 
  ArrowRight, 
  Sparkles,
  RefreshCw,
  Copy,
  ExternalLink
} from 'lucide-react';

interface AdmissionApplicationTrackerProps {
  onAskAI?: (prompt: string) => void;
  onOpenInquiry?: () => void;
}

export const AdmissionApplicationTracker: React.FC<AdmissionApplicationTrackerProps> = ({
  onAskAI,
  onOpenInquiry
}) => {
  const { toast } = useToast();
  const [appQuery, setAppQuery] = useState('HITS2025-8849');
  const [isLoading, setIsLoading] = useState(false);
  const [searchedRecord, setSearchedRecord] = useState<AdmissionApplicationRecord | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e?: React.FormEvent, customQuery?: string) => {
    if (e) e.preventDefault();
    const targetQuery = customQuery || appQuery;
    if (!targetQuery.trim()) {
      toast.warning('Input Required', 'Please enter your Application Number (e.g., HITS2025-8849) or registered email.');
      return;
    }

    setIsLoading(true);
    setHasSearched(true);

    try {
      // Small simulated latency for smooth UX
      await new Promise(r => setTimeout(r, 350));
      const record = await getAdmissionApplicationStatus(targetQuery);
      setSearchedRecord(record);

      if (record) {
        toast.info(
          `Application Found: ${record.applicationNumber}`,
          `Status: ${record.stage} (${record.stageProgress}% Completed).`,
          {
            badge: 'Live Tracker'
          }
        );
      } else {
        toast.warning(
          'Application Not Found',
          `No application found for "${targetQuery}". Please verify the application number or registered email.`
        );
      }
    } catch (err) {
      console.error('Tracker lookup error:', err);
      toast.error('Lookup Error', 'Unable to fetch status. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSampleClick = (sampleId: string) => {
    setAppQuery(sampleId);
    handleSearch(undefined, sampleId);
  };

  const copyAppId = (id: string) => {
    navigator.clipboard.writeText(id);
    toast.success('Copied to Clipboard', `Application number ${id} copied.`);
  };

  return (
    <section id="admission-tracking-system" className="space-y-6">
      {/* Tracker Card Container */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200 mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Real-Time Admission Tracking Portal</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              Track Your Admission Application Status
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-2xl">
              Enter your Application Number, Central Reference ID, or registered email address to check document verification progress, HITSEEE scoring, counseling date, and seat allotment in real time.
            </p>
          </div>

          {onOpenInquiry && (
            <button
              onClick={onOpenInquiry}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-2 shrink-0 self-start md:self-auto"
            >
              <span>Submit New Application</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* SEARCH FORM & SAMPLE IDS */}
        <div className="pt-6 space-y-4">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="input-app-tracking-query"
                type="text"
                value={appQuery}
                onChange={(e) => setAppQuery(e.target.value)}
                placeholder="Enter Application No. (e.g. HITS2025-8849) or Email"
                className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 font-semibold focus:outline-hidden focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all uppercase placeholder:normal-case"
              />
            </div>

            <button
              id="btn-track-application-submit"
              type="submit"
              disabled={isLoading}
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-blue-600 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 shrink-0 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Checking Cloud DB...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Track Application</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Previews */}
          <div className="flex items-center gap-2 flex-wrap text-xs pt-1">
            <span className="text-slate-500 font-medium text-[11px]">Quick Demo Application IDs:</span>
            <button
              onClick={() => handleSampleClick('HITS2025-8849')}
              className="px-2.5 py-1 rounded-md bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold border border-blue-200 transition-colors"
            >
              #HITS2025-8849 (Counseling Stage)
            </button>
            <button
              onClick={() => handleSampleClick('HITS2025-9102')}
              className="px-2.5 py-1 rounded-md bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold border border-emerald-200 transition-colors"
            >
              #HITS2025-9102 (Provisional Allotment)
            </button>
            <button
              onClick={() => handleSampleClick('HITS2025-6520')}
              className="px-2.5 py-1 rounded-md bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold border border-amber-200 transition-colors"
            >
              #HITS2025-6520 (Document Action Needed)
            </button>
          </div>
        </div>
      </div>

      {/* TRACKING STATUS RESULT DISPLAY */}
      {searchedRecord && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs animate-in fade-in zoom-in-95">
          {/* Top Banner Status */}
          <div className="bg-slate-900 text-white p-6 sm:p-7">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-cyan-300 border border-blue-500/30 text-[10px] font-bold uppercase tracking-wider">
                    Official HITS Admission Record
                  </span>
                  <span className="text-xs text-slate-400">
                    Last Updated: {searchedRecord.lastUpdated}
                  </span>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    {searchedRecord.applicationNumber}
                  </h3>
                  <button
                    onClick={() => copyAppId(searchedRecord.applicationNumber)}
                    className="p-1 text-slate-400 hover:text-white transition-colors"
                    title="Copy Application Number"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm text-slate-300">
                  Candidate: <strong className="text-white">{searchedRecord.candidateName}</strong> • {searchedRecord.program}
                </p>
              </div>

              {/* Status Badge */}
              <div className="text-left md:text-right bg-slate-800/80 p-4 rounded-xl border border-slate-700/80">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Current Application Stage:
                </span>
                <span className="text-sm sm:text-base font-extrabold text-cyan-400 flex items-center md:justify-end gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span>{searchedRecord.stage}</span>
                </span>
                <span className="text-xs text-slate-400 block mt-1">
                  Progress: {searchedRecord.stageProgress}% Completed
                </span>
              </div>
            </div>

            {/* Stage Progress Bar */}
            <div className="mt-6">
              <div className="flex justify-between text-xs text-slate-400 mb-1.5 font-medium">
                <span>Application Lifecycle</span>
                <span className="text-cyan-300 font-bold">{searchedRecord.stageProgress}% Completed</span>
              </div>
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-500"
                  style={{ width: `${searchedRecord.stageProgress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Details & Live Timeline Grid */}
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Col: Candidate Details & Submitted Documents */}
            <div className="space-y-6">
              {/* Candidate Bio */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2 text-xs">
                <span className="font-bold text-slate-900 text-xs flex items-center gap-1.5 text-blue-700">
                  <User className="w-3.5 h-3.5" />
                  <span>Applicant Information</span>
                </span>
                <div className="space-y-1.5 text-slate-600 pt-1">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Full Name:</span>
                    <span className="font-bold text-slate-900">{searchedRecord.candidateName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Email:</span>
                    <span className="font-medium text-slate-800">{searchedRecord.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Phone:</span>
                    <span className="font-medium text-slate-800">{searchedRecord.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Department:</span>
                    <span className="font-medium text-slate-800 text-right">{searchedRecord.department}</span>
                  </div>
                  {searchedRecord.counselingDate && (
                    <div className="pt-2 border-t border-slate-200 text-blue-900 font-bold">
                      <div className="flex items-center gap-1 text-[11px] text-blue-800 mb-0.5">
                        <Calendar className="w-3 h-3" />
                        <span>Counseling Slot:</span>
                      </div>
                      <p className="text-[11px] bg-blue-100/70 p-1.5 rounded-md text-blue-950">
                        {searchedRecord.counselingDate}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Document Verification Checklist */}
              <div className="bg-white rounded-xl p-4 border border-slate-200 space-y-3 text-xs">
                <span className="font-bold text-slate-900 text-xs flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-emerald-700">
                    <FileText className="w-3.5 h-3.5" />
                    <span>Submitted Documents</span>
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    {searchedRecord.verificationStatus}
                  </span>
                </span>

                <ul className="space-y-2">
                  {searchedRecord.documentsSubmitted.map((doc, i) => (
                    <li key={i} className="flex items-center justify-between text-[11px] pb-1.5 border-b border-slate-100 last:border-none">
                      <span className="text-slate-700 font-medium">{doc.name}</span>
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                        doc.status === 'Verified' 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}>
                        {doc.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Admissions Remarks Notice */}
              <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
                searchedRecord.verificationStatus === 'Action Required'
                  ? 'bg-amber-50 border-amber-300 text-amber-900'
                  : 'bg-blue-50 border-blue-200 text-blue-950'
              }`}>
                <span className="font-bold block mb-1 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Admissions Cell Remarks:</span>
                </span>
                <p className="text-[11px]">
                  {searchedRecord.remarks}
                </p>
              </div>
            </div>

            {/* Right 2-Cols: Step-by-Step Lifecycle Timeline */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <span>Admission Verification & Counseling Timeline</span>
                </span>
                <span className="text-[11px] text-slate-500">
                  Updated automatically via Registrar ERP
                </span>
              </div>

              {/* Timeline Steps */}
              <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                {searchedRecord.timeline.map((step, idx) => (
                  <div key={idx} className="relative">
                    {/* Circle Node */}
                    <div className={`absolute -left-6 top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-white ${
                      step.completed 
                        ? 'bg-emerald-600 ring-4 ring-emerald-50' 
                        : step.active 
                          ? 'bg-blue-600 ring-4 ring-blue-100 animate-pulse' 
                          : 'bg-slate-300'
                    }`}>
                      {step.completed ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : (
                        <span className="text-[9px] font-bold">{idx + 1}</span>
                      )}
                    </div>

                    {/* Step Card */}
                    <div className={`p-4 rounded-xl border text-xs transition-all ${
                      step.active 
                        ? 'bg-blue-50/70 border-blue-300 shadow-xs' 
                        : step.completed 
                          ? 'bg-white border-slate-200' 
                          : 'bg-slate-50/50 border-slate-200/80 opacity-60'
                    }`}>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                        <h4 className={`font-bold ${step.active ? 'text-blue-900' : 'text-slate-900'}`}>
                          {step.stage}
                        </h4>
                        <span className="text-[11px] font-medium text-slate-500">
                          {step.date}
                        </span>
                      </div>
                      <p className="text-slate-600 text-[11px] leading-relaxed">
                        {step.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* AI Guidance Assistant Prompt */}
              {onAskAI && (
                <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 p-4 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-semibold text-slate-800">
                      Have questions about your counseling date or scholarship allotment?
                    </span>
                  </div>
                  <button
                    onClick={() => onAskAI(`What are the next steps for my admission application (${searchedRecord.applicationNumber}) for ${searchedRecord.program}?`)}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors shrink-0 flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>Ask AI About This Status</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {hasSearched && !searchedRecord && !isLoading && (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-3">
          <AlertCircle className="w-8 h-8 text-amber-500 mx-auto" />
          <h3 className="text-sm font-bold text-slate-900">Application Number Not Located</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Please check that you typed your application number accurately (e.g., <span className="font-semibold text-slate-800">HITS2025-8849</span>), or click one of the demo preview buttons above.
          </p>
        </div>
      )}
    </section>
  );
};
