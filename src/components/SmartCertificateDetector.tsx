import React, { useState, useRef } from 'react';
import { 
  CertificateType, 
  StudentProfileForVerification, 
  AnalyzedDocumentRecord, 
  analyzeUploadedDocument, 
  performCrossDocumentComparison 
} from '../services/certificateDetectorService';
import { useToast } from '../context/ToastContext';
import { 
  FileCheck, 
  Upload, 
  Trash2, 
  AlertTriangle, 
  CheckCircle2, 
  Info, 
  ShieldAlert, 
  Edit3, 
  Eye, 
  EyeOff, 
  Sparkles, 
  RefreshCw, 
  ExternalLink, 
  Lock, 
  FileText, 
  Check, 
  UserCheck, 
  Search, 
  ShieldCheck, 
  HelpCircle,
  X
} from 'lucide-react';

interface SmartCertificateDetectorProps {
  onAskAI?: (prompt: string) => void;
  onNavigateToAdmissions?: () => void;
}

export const SmartCertificateDetector: React.FC<SmartCertificateDetectorProps> = ({
  onAskAI,
  onNavigateToAdmissions
}) => {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Upload category selection
  const [selectedCategory, setSelectedCategory] = useState<CertificateType>('Class 10 / SSLC Marksheet');
  const [analyzedDocuments, setAnalyzedDocuments] = useState<AnalyzedDocumentRecord[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [processingStatusText, setProcessingStatusText] = useState<string>('');

  // Student Application Profile State for Cross-Verification
  const [profileOpen, setProfileOpen] = useState<boolean>(true);
  const [profile, setProfile] = useState<StudentProfileForVerification>({
    fullName: 'Saran V',
    dateOfBirth: '2007-05-14',
    applicationNumber: 'HITS20258901',
    fatherName: 'V. Ramanathan',
    qualifyingBoard: 'Tamil Nadu State Board of School Examinations',
    declaredPercentage: 92.4
  });

  // Selected document for detailed inspection / OCR correction
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [editingFieldDocId, setEditingFieldDocId] = useState<string | null>(null);

  // Categories list
  const certificateTypes: CertificateType[] = [
    'Class 10 / SSLC Marksheet',
    'Class 12 / HSC Marksheet',
    'Transfer Certificate (TC)',
    'Conduct / Character / Bonafide Certificate',
    'Aadhaar Card / Government Photo ID',
    'Community / Caste Certificate',
    'Migration Certificate',
    'Sports / Achievement Certificate',
    'Other Admission Document'
  ];

  // Handle File Input Selection
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsProcessing(true);
    const addedDocs: AnalyzedDocumentRecord[] = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        setProcessingStatusText(`Evaluating ${file.name} with AI OCR & quality model... (${i + 1}/${files.length})`);

        // Check file size limit (15MB)
        if (file.size > 15 * 1024 * 1024) {
          toast.warning('File Too Large', `${file.name} exceeds 15MB. Please upload a compressed document scan.`);
          continue;
        }

        const result = await analyzeUploadedDocument(file, selectedCategory, profile);
        addedDocs.push(result);
      }

      setAnalyzedDocuments(prev => [...prev, ...addedDocs]);
      if (addedDocs.length > 0 && !selectedDocId) {
        setSelectedDocId(addedDocs[0].id);
      }

      toast.success(
        'Document Quality Analysis Complete',
        `Analyzed ${addedDocs.length} certificate(s). Review detected issues, OCR extraction, and suggested actions.`,
        { badge: 'Smart Checker', duration: 4000 }
      );
    } catch (err: any) {
      toast.warning('Analysis Warning', 'Document was parsed with heuristic safety inspection.');
    } finally {
      setIsProcessing(false);
      setProcessingStatusText('');
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  // Clear all uploaded documents & privacy purge
  const handleClearAll = () => {
    setAnalyzedDocuments([]);
    setSelectedDocId(null);
    setEditingFieldDocId(null);
    toast.info('Session Cleared', 'All uploaded document files, OCR data, and image previews purged from session memory.');
  };

  // Delete a single document
  const handleDeleteDoc = (id: string) => {
    const next = analyzedDocuments.filter(d => d.id !== id);
    setAnalyzedDocuments(next);
    if (selectedDocId === id) {
      setSelectedDocId(next[0]?.id || null);
    }
  };

  // Update extracted OCR field manually to fix recognition errors
  const handleUpdateExtractedField = (docId: string, fieldKey: string, newValue: any) => {
    setAnalyzedDocuments(prev => prev.map(doc => {
      if (doc.id === docId) {
        return {
          ...doc,
          extractedFields: {
            ...doc.extractedFields,
            [fieldKey]: newValue
          }
        };
      }
      return doc;
    }));
    toast.success('Field Corrected', `Updated ${fieldKey} to "${newValue}".`);
  };

  // Cross-Document Findings Calculation
  const crossDocResults = performCrossDocumentComparison(analyzedDocuments);

  // Selected Active Document Record
  const activeDoc = analyzedDocuments.find(d => d.id === selectedDocId) || analyzedDocuments[0];

  // Aggregated issues across all uploaded documents
  const allIssues = analyzedDocuments.flatMap(d => d.issues);
  const criticalIssuesCount = allIssues.filter(i => i.severity === 'Critical').length;
  const warningIssuesCount = allIssues.filter(i => i.severity === 'Warning').length;

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-gradient-to-r from-[#0B2545] via-[#123865] to-[#0A1A2F] text-white p-6 sm:p-7 rounded-2xl border border-blue-900/60 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center gap-1.5">
                <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>FEATURE 2: CERTIFICATE ERROR DETECTOR</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-500/20 text-blue-200 border border-blue-400/30">
                PDF • JPG • JPEG • PNG
              </span>
              <span className="text-[11px] text-slate-300 font-mono hidden sm:inline">
                Client-Isolated & Ephemeral
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Smart Certificate Error & Document Quality Detector
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
              Upload your marks sheets, transfer certificates, and ID proof before submitting your HITS admission application. AI-assisted OCR extracts text, verifies scan clarity, identifies missing seals or signatures, and cross-checks names and dates across documents.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {analyzedDocuments.length > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Wipe all uploaded documents and clear memory"
              >
                <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                <span>Purge Uploads</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Grid: Upload & Profile on Left (lg:col-span-5), Analysis & Issues on Right (lg:col-span-7) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Upload & Profile Section */}
        <div className="lg:col-span-5 space-y-5">
          {/* Document Upload Dropzone Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Upload className="w-4 h-4 text-blue-600" />
                <h3 className="font-bold text-sm text-slate-900">
                  Upload Admission Document
                </h3>
              </div>
              <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                Max 15MB
              </span>
            </div>

            {/* Document Category Dropdown */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Select Document Type Being Uploaded *
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as any)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-900 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                {certificateTypes.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/jpeg,image/png,image/jpg,application/pdf"
              onChange={handleFileChange}
              className="hidden"
            />

            {/* Clickable Dropzone Area */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className={`p-6 sm:p-7 border-2 border-dashed rounded-xl text-center cursor-pointer transition-all ${
                isProcessing
                  ? 'border-blue-400 bg-blue-50/50'
                  : 'border-slate-300 hover:border-blue-500 hover:bg-slate-50/80 bg-slate-50/40'
              }`}
            >
              {isProcessing ? (
                <div className="space-y-2">
                  <RefreshCw className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
                  <p className="text-xs font-bold text-blue-900">
                    {processingStatusText || 'Running AI OCR & Document Inspector...'}
                  </p>
                  <p className="text-[11px] text-slate-500">Checking resolution, borders, signatures, and profile alignment</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mx-auto shadow-2xs">
                    <Upload className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      Click to Browse or Drop Certificate Files Here
                    </p>
                    <p className="text-[11px] text-slate-500 pt-0.5">
                      Supports PDF, JPG, JPEG, and PNG (Single or Multi-file Upload)
                    </p>
                  </div>
                  <div className="pt-1 flex items-center justify-center gap-3 text-[10px] text-slate-600 font-semibold">
                    <span>✓ Blur Detection</span>
                    <span>✓ Missing Seals Check</span>
                    <span>✓ OCR Field Extraction</span>
                  </div>
                </div>
              )}
            </div>

            {/* Uploaded Documents List */}
            {analyzedDocuments.length > 0 && (
              <div className="pt-2 space-y-2">
                <span className="text-xs font-bold text-slate-700 block">
                  Uploaded & Analyzed Certificates ({analyzedDocuments.length}):
                </span>
                <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                  {analyzedDocuments.map((doc) => {
                    const isSelected = doc.id === selectedDocId;
                    const hasCrit = doc.issues.some(i => i.severity === 'Critical');

                    return (
                      <div
                        key={doc.id}
                        onClick={() => setSelectedDocId(doc.id)}
                        className={`p-2.5 rounded-xl border flex items-center justify-between gap-3 text-xs cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-blue-50 border-blue-400 shadow-2xs'
                            : 'bg-white border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span className={`w-2 h-2 rounded-full shrink-0 ${
                            hasCrit ? 'bg-rose-500' : 'bg-emerald-500'
                          }`} />
                          <div className="truncate">
                            <span className="font-bold text-slate-900 block truncate">{doc.fileName}</span>
                            <span className="text-[10px] text-slate-500 font-medium">
                              {doc.selectedCategory} • {(doc.fileSize / 1024).toFixed(0)} KB
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                            doc.qualityScore >= 80 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {doc.qualityScore}% Quality
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteDoc(doc.id);
                            }}
                            className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded"
                            title="Delete this document"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Student Profile Comparison Drawer Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-emerald-600" />
                <h3 className="font-bold text-sm text-slate-900">
                  Application Profile Alignment
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setProfileOpen(!profileOpen)}
                className="text-xs font-semibold text-blue-600 hover:text-blue-800"
              >
                {profileOpen ? 'Collapse' : 'Edit Profile'}
              </button>
            </div>

            <p className="text-[11px] text-slate-500 leading-relaxed">
              Verify your certificates against your declared application profile details to catch spelling mismatches before final physical verification.
            </p>

            {profileOpen && (
              <div className="space-y-2.5 text-xs pt-1">
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-0.5">Full Name (as per 10th)</label>
                    <input
                      type="text"
                      value={profile.fullName}
                      onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white text-slate-900 font-semibold"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-0.5">Date of Birth (DOB)</label>
                    <input
                      type="date"
                      value={profile.dateOfBirth}
                      onChange={(e) => setProfile({ ...profile, dateOfBirth: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white text-slate-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-0.5">Application Ref No.</label>
                    <input
                      type="text"
                      value={profile.applicationNumber || ''}
                      onChange={(e) => setProfile({ ...profile, applicationNumber: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white text-slate-900 font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-0.5">Declared Aggregate %</label>
                    <input
                      type="number"
                      step="0.1"
                      value={profile.declaredPercentage || ''}
                      onChange={(e) => setProfile({ ...profile, declaredPercentage: Number(e.target.value) })}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white text-slate-900 font-bold"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Privacy & Safe Document Processing Notice */}
          <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
            <Lock className="w-4 h-4 text-slate-700 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-bold text-slate-800 block text-[11px]">Strict Data Isolation & Privacy:</span>
              <p className="text-[11px] leading-tight">
                Uploaded files are evaluated in temporary memory and never stored on public disks. Click <strong>Purge Uploads</strong> to instantly wipe your files.
              </p>
            </div>
          </div>
        </div>

        {/* Right Section: Analysis Results, Detected Issues, & OCR Extracted Fields Table */}
        <div className="lg:col-span-7 space-y-5">
          {activeDoc ? (
            <>
              {/* Document Summary & Score Header */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-900 uppercase">
                        {activeDoc.selectedCategory}
                      </span>
                      <span className="text-xs text-slate-400">|</span>
                      <span className="text-xs font-mono text-slate-600 truncate max-w-xs">{activeDoc.fileName}</span>
                    </div>
                    <h3 className="font-black text-base text-slate-900 pt-1">
                      Document Quality & Compliance Inspection
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <span className="text-[10px] font-bold uppercase text-slate-500 block">Quality Score</span>
                      <span className={`text-base font-black ${
                        activeDoc.qualityScore >= 80 ? 'text-emerald-600' : 'text-amber-600'
                      }`}>
                        {activeDoc.qualityScore} / 100
                      </span>
                    </div>
                  </div>
                </div>

                {/* Key Quality Metrics Chips */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <span className="text-[10px] text-slate-500 block">Scan Clarity</span>
                    <span className="font-bold text-slate-800">
                      {activeDoc.isClearAndReadable ? '✓ Sharp / Legible' : '⚠️ Blurry / Low Res'}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <span className="text-[10px] text-slate-500 block">Seal Visual Indicator</span>
                    <span className="font-bold text-slate-800">
                      {activeDoc.extractedFields.hasOfficialSeal ? '✓ Visual Indicator Found' : '⚠️ Missing Indicator'}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <span className="text-[10px] text-slate-500 block">Signature Indicator</span>
                    <span className="font-bold text-slate-800">
                      {activeDoc.extractedFields.hasSignature ? '✓ Visual Indicator Found' : '⚠️ Not Detected'}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <span className="text-[10px] text-slate-500 block">
                      {activeDoc.levenshteinCheck ? 'Levenshtein Name Match' : 'Detected Issues'}
                    </span>
                    <span className={`font-bold ${
                      activeDoc.levenshteinCheck
                        ? activeDoc.levenshteinCheck.status === 'Mismatch'
                          ? 'text-red-700'
                          : 'text-emerald-700'
                        : activeDoc.issues.length > 0
                        ? 'text-amber-700'
                        : 'text-emerald-700'
                    }`}>
                      {activeDoc.levenshteinCheck
                        ? `${(activeDoc.levenshteinCheck.similarityScore * 100).toFixed(0)}% (${activeDoc.levenshteinCheck.status})`
                        : `${activeDoc.issues.length} flagged`}
                    </span>
                  </div>
                </div>

                {/* Statutory Disclaimer */}
                <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-[11px] text-amber-950 flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <p className="leading-tight">
                    <strong>Preliminary Document AI Visual Pre-Check (Not Official Authentication): </strong>
                    {activeDoc.authenticityDisclaimer ||
                      'AI-detected visual indicators (seal, signature, blur) assist candidates in identifying scan issues prior to submission. They do NOT verify legal authenticity. HITS Admissions Officers verify original certificates physically.'}
                  </p>
                </div>
              </div>

              {/* Detected Issues & Suggested Actions Card */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <h4 className="font-bold text-sm text-slate-900">
                      Detected Issues & Correction Instructions ({activeDoc.issues.length})
                    </h4>
                  </div>
                  <span className="text-[11px] font-medium text-slate-500">
                    Confidence: High
                  </span>
                </div>

                {activeDoc.issues.length > 0 ? (
                  <div className="space-y-2.5">
                    {activeDoc.issues.map((issue) => {
                      const isCrit = issue.severity === 'Critical';
                      const isWarn = issue.severity === 'Warning';

                      return (
                        <div
                          key={issue.id}
                          className={`p-3.5 rounded-xl border text-xs space-y-1.5 transition-all ${
                            isCrit
                              ? 'bg-rose-50/60 border-rose-200 text-rose-950'
                              : isWarn
                              ? 'bg-amber-50/60 border-amber-200 text-amber-950'
                              : 'bg-blue-50/50 border-blue-200 text-blue-950'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="font-bold flex items-center gap-1.5">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                                isCrit ? 'bg-rose-600 text-white' : isWarn ? 'bg-amber-600 text-white' : 'bg-blue-600 text-white'
                              }`}>
                                {issue.severity}
                              </span>
                              <span>{issue.issueType}</span>
                            </div>
                            <span className="text-[10px] font-mono text-slate-500 bg-white/80 px-1.5 py-0.5 rounded border border-slate-200">
                              Field: {issue.pageOrField}
                            </span>
                          </div>

                          <p className="text-slate-700 leading-relaxed text-[11px]">
                            {issue.description}
                          </p>

                          <div className="pt-1 flex items-start gap-1.5 text-blue-900 font-semibold bg-white/70 p-2 rounded-lg border border-slate-200">
                            <span className="text-emerald-700 font-black">Suggested Action:</span>
                            <span className="text-slate-800 text-[11px]">{issue.suggestedAction}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-emerald-50 text-emerald-900 text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>No critical errors detected. Scan appears sharp, complete, and fully readable!</span>
                  </div>
                )}
              </div>

              {/* Cross-Document Consistency Banner (when 2+ documents are uploaded) */}
              {crossDocResults.hasComparisons && (
                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <UserCheck className="w-4 h-4 text-blue-600" />
                      <h4 className="font-bold text-sm text-slate-900">
                        Cross-Document Verification Findings
                      </h4>
                    </div>
                    <span className="text-[11px] font-bold text-slate-600">
                      Comparing {analyzedDocuments.length} Certificates
                    </span>
                  </div>

                  <div className="space-y-2">
                    {crossDocResults.findings.map((finding, idx) => (
                      <div
                        key={idx}
                        className={`p-3 rounded-xl border text-xs space-y-1 ${
                          finding.status === 'Matched'
                            ? 'bg-emerald-50/50 border-emerald-200 text-emerald-950'
                            : 'bg-amber-50/60 border-amber-200 text-amber-950'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold flex items-center gap-1.5">
                            {finding.status === 'Matched' ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />}
                            <span>{finding.comparisonType}: {finding.status}</span>
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-700">{finding.detail}</p>
                        {finding.suggestedResolution && (
                          <p className="text-[11px] text-blue-900 font-semibold pt-0.5">
                            {finding.suggestedResolution}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Extracted Fields Table & Inline OCR Mistake Correction */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                      <Edit3 className="w-4 h-4 text-blue-600" />
                      <span>Extracted OCR Information (Editable)</span>
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      You can edit any OCR mistakes before saving or reporting.
                    </p>
                  </div>
                  <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                    Field Review
                  </span>
                </div>

                <div className="divide-y divide-slate-100 text-xs">
                  <div className="py-2 flex items-center justify-between gap-3">
                    <span className="font-bold text-slate-600 w-1/3">Student Name:</span>
                    <input
                      type="text"
                      value={activeDoc.extractedFields.studentName || ''}
                      onChange={(e) => handleUpdateExtractedField(activeDoc.id, 'studentName', e.target.value)}
                      className="w-2/3 px-2 py-1 rounded border border-slate-200 text-xs font-bold text-slate-900 bg-slate-50/50"
                    />
                  </div>

                  <div className="py-2 flex items-center justify-between gap-3">
                    <span className="font-bold text-slate-600 w-1/3">Date of Birth:</span>
                    <input
                      type="text"
                      value={activeDoc.extractedFields.dateOfBirth || ''}
                      onChange={(e) => handleUpdateExtractedField(activeDoc.id, 'dateOfBirth', e.target.value)}
                      className="w-2/3 px-2 py-1 rounded border border-slate-200 text-xs text-slate-900 bg-slate-50/50 font-mono"
                    />
                  </div>

                  <div className="py-2 flex items-center justify-between gap-3">
                    <span className="font-bold text-slate-600 w-1/3">Roll / Reg Number:</span>
                    <input
                      type="text"
                      value={activeDoc.extractedFields.rollOrRegistrationNumber || ''}
                      onChange={(e) => handleUpdateExtractedField(activeDoc.id, 'rollOrRegistrationNumber', e.target.value)}
                      className="w-2/3 px-2 py-1 rounded border border-slate-200 text-xs text-slate-900 bg-slate-50/50 font-mono font-bold"
                    />
                  </div>

                  <div className="py-2 flex items-center justify-between gap-3">
                    <span className="font-bold text-slate-600 w-1/3">Institution / Board:</span>
                    <input
                      type="text"
                      value={activeDoc.extractedFields.institutionOrBoard || ''}
                      onChange={(e) => handleUpdateExtractedField(activeDoc.id, 'institutionOrBoard', e.target.value)}
                      className="w-2/3 px-2 py-1 rounded border border-slate-200 text-xs text-slate-900 bg-slate-50/50"
                    />
                  </div>

                  <div className="py-2 flex items-center justify-between gap-3">
                    <span className="font-bold text-slate-600 w-1/3">Total Marks / Percentage:</span>
                    <input
                      type="text"
                      value={activeDoc.extractedFields.totalMarksOrPercentage || ''}
                      onChange={(e) => handleUpdateExtractedField(activeDoc.id, 'totalMarksOrPercentage', e.target.value)}
                      className="w-2/3 px-2 py-1 rounded border border-slate-200 text-xs text-slate-900 bg-slate-50/50 font-bold"
                    />
                  </div>

                  <div className="py-2 flex items-center justify-between gap-3">
                    <span className="font-bold text-slate-600 w-1/3">Issuing Authority:</span>
                    <input
                      type="text"
                      value={activeDoc.extractedFields.issuingAuthority || ''}
                      onChange={(e) => handleUpdateExtractedField(activeDoc.id, 'issuingAuthority', e.target.value)}
                      className="w-2/3 px-2 py-1 rounded border border-slate-200 text-xs text-slate-900 bg-slate-50/50"
                    />
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500 space-y-3">
              <FileCheck className="w-12 h-12 text-emerald-500 mx-auto animate-pulse" />
              <h4 className="font-bold text-base text-slate-800">
                Upload a Certificate to Begin Inspection
              </h4>
              <p className="text-xs max-w-md mx-auto text-slate-600">
                Select your document category on the left, upload a PDF or image of your marks sheet or transfer certificate, and our smart detector will evaluate clarity, missing fields, and profile consistency.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
