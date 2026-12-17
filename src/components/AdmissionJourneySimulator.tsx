import React, { useState, useEffect, useMemo } from 'react';
import { HITS_COURSES } from '../data/coursesData';
import { Course } from '../types';
import { 
  StudentAdmissionProfile, 
  AdmissionJourneyPlan, 
  evaluateStudentJourney,
  saveRoadmapToStorage,
  getSavedRoadmapFromStorage 
} from '../services/admissionJourneyService';
import { useToast } from '../context/ToastContext';
import { 
  Compass, 
  Sparkles, 
  GraduationCap, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  ExternalLink, 
  FileText, 
  CreditCard, 
  Award, 
  ArrowRight, 
  Save, 
  Download, 
  RefreshCw, 
  Check, 
  ChevronRight, 
  HelpCircle, 
  Layers, 
  BookOpen, 
  ShieldCheck, 
  User, 
  DollarSign, 
  Calendar,
  X
} from 'lucide-react';

interface AdmissionJourneySimulatorProps {
  initialCourseId?: string;
  onAskAI?: (prompt: string) => void;
  onNavigateToCourses?: () => void;
}

export const AdmissionJourneySimulator: React.FC<AdmissionJourneySimulatorProps> = ({
  initialCourseId,
  onAskAI,
  onNavigateToCourses
}) => {
  const { toast } = useToast();

  // Student Profile Form State
  const [selectedCourseId, setSelectedCourseId] = useState<string>(() => {
    return initialCourseId || HITS_COURSES[0].id;
  });
  const [selectedSpecialization, setSelectedSpecialization] = useState<string>('');
  const [admissionYear, setAdmissionYear] = useState<string>('2025-2026');
  const [qualifyingExam, setQualifyingExam] = useState<StudentAdmissionProfile['qualifyingExam']>('CBSE (10+2)');
  const [overallPercentage, setOverallPercentage] = useState<number>(85);
  const [mathsMarks, setMathsMarks] = useState<number>(86);
  const [physicsMarks, setPhysicsMarks] = useState<number>(82);
  const [chemistryMarks, setChemistryMarks] = useState<number>(84);
  const [applicantCategory, setApplicantCategory] = useState<StudentAdmissionProfile['applicantCategory']>('General / Open Merit');
  const [budgetAmount, setBudgetAmount] = useState<number>(300000); // B
  const [needsHostel, setNeedsHostel] = useState<boolean>(true);
  const [hostelType, setHostelType] = useState<StudentAdmissionProfile['preferredHostelType']>('Jupiter Men Non-AC');
  const [tuitionInputT, setTuitionInputT] = useState<number>(250000); // T
  const [hostelInputH, setHostelInputH] = useState<number>(125000); // H

  // Simulation & Comparison State
  const [activePlan, setActivePlan] = useState<AdmissionJourneyPlan | null>(null);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [comparisonCourseId, setComparisonCourseId] = useState<string>('');
  const [showComparisonModal, setShowComparisonModal] = useState<boolean>(false);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  // Selected Course Object
  const selectedCourse = useMemo(() => {
    return HITS_COURSES.find(c => c.id === selectedCourseId) || HITS_COURSES[0];
  }, [selectedCourseId]);

  // Load saved plan on mount if available
  useEffect(() => {
    const saved = getSavedRoadmapFromStorage();
    if (saved) {
      setActivePlan(saved);
      if (saved.studentProfile) {
        setSelectedCourseId(saved.studentProfile.desiredCourseId);
        setOverallPercentage(saved.studentProfile.overallPercentage);
        setApplicantCategory(saved.studentProfile.applicantCategory);
        setBudgetAmount(saved.studentProfile.approximateAnnualBudget);
      }
    } else {
      // Auto-generate initial plan
      handleGenerateRoadmap(false);
    }
  }, []);

  // Update specialization options when course changes
  useEffect(() => {
    if (selectedCourse.keySpecializations && selectedCourse.keySpecializations.length > 0) {
      setSelectedSpecialization(selectedCourse.keySpecializations[0]);
    } else {
      setSelectedSpecialization('');
    }
  }, [selectedCourseId]);

  // Sync editable T and H when course or hostel defaults change
  useEffect(() => {
    const parsedT = parseInt(selectedCourse.demoFeePerYear.replace(/[^0-9]/g, ''), 10) || 250000;
    setTuitionInputT(parsedT);
  }, [selectedCourse]);

  useEffect(() => {
    if (!needsHostel) {
      setHostelInputH(0);
    } else {
      setHostelInputH(hostelType?.includes('AC') && !hostelType?.includes('Non-AC') ? 180000 : 125000);
    }
  }, [needsHostel, hostelType]);

  const handleGenerateRoadmap = async (showToastNotice: boolean = true) => {
    setIsSimulating(true);

    const profile: StudentAdmissionProfile = {
      desiredCourseId: selectedCourseId,
      specialization: selectedSpecialization,
      admissionYear,
      qualifyingExam,
      overallPercentage,
      subjectMarks: {
        maths: mathsMarks,
        physics: physicsMarks,
        chemistry: chemistryMarks
      },
      applicantCategory,
      approximateAnnualBudget: budgetAmount,
      customTuitionFee: tuitionInputT,
      customHostelFee: hostelInputH,
      needsHostel,
      preferredHostelType: hostelType
    };

    try {
      // Evaluate locally first
      const generated = evaluateStudentJourney(profile);

      // Attempt AI enrichment from server
      try {
        const resp = await fetch('/api/journey/simulate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ profile, course: selectedCourse })
        });
        if (resp.ok) {
          const aiData = await resp.json();
          if (aiData.aiCounselorSummary) {
            generated.eligibilityExplanation = `${generated.eligibilityExplanation}\n\nCounselor Advice: ${aiData.aiCounselorSummary}`;
          }
        }
      } catch (e) {
        // Fallback works seamlessly
      }

      setActivePlan(generated);

      if (showToastNotice) {
        toast.success(
          'Admission Roadmap Generated',
          `Personalized step-by-step roadmap for ${selectedCourse.name} is ready with verified deadlines and fee breakdown.`,
          { badge: 'Journey Simulator', duration: 4000 }
        );
      }
    } finally {
      setIsSimulating(false);
    }
  };

  const handleToggleStepStatus = (stepId: string) => {
    if (!activePlan) return;
    const nextSteps = activePlan.roadmapSteps.map(s => {
      if (s.id === stepId) {
        const nextStatus: 'Completed' | 'Pending' | 'In Progress' = 
          s.status === 'Completed' ? 'Pending' : s.status === 'Pending' ? 'In Progress' : 'Completed';
        return { ...s, status: nextStatus };
      }
      return s;
    });
    const updatedPlan = { ...activePlan, roadmapSteps: nextSteps };
    setActivePlan(updatedPlan);
    saveRoadmapToStorage(updatedPlan);
  };

  const handleSaveRoadmap = () => {
    if (!activePlan) return;
    saveRoadmapToStorage(activePlan);
    setSavedSuccess(true);
    toast.success(
      'Roadmap Saved',
      'Your admission journey roadmap and progress have been saved to your session storage.',
      { badge: 'Storage Synced', duration: 3500 }
    );
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleExportRoadmap = () => {
    if (!activePlan) return;
    const content = [
      `========================================================================`,
      `HINDUSTAN INSTITUTE OF TECHNOLOGY AND SCIENCE (HITS) - ADMISSION ROADMAP`,
      `========================================================================`,
      `Candidate Course: ${activePlan.course.name} (${activePlan.course.degree})`,
      `Specialization: ${activePlan.studentProfile.specialization || 'Core'}`,
      `Admission Batch: ${activePlan.studentProfile.admissionYear}`,
      `Qualifying Examination: ${activePlan.studentProfile.qualifyingExam} (${activePlan.studentProfile.overallPercentage}%)`,
      `PCM Average: ${activePlan.pcmAggregate ? `${activePlan.pcmAggregate}%` : 'N/A'}`,
      `Applicant Category: ${activePlan.studentProfile.applicantCategory}`,
      `Preliminary Status: ${activePlan.eligibilityStatusLabel}`,
      ``,
      `FINANCIAL PROJECTIONS:`,
      `- Annual Tuition Fee: ${activePlan.calculatedAnnualTuition}`,
      `- Estimated Hostel / Bus: ${activePlan.estimatedHostelFee}`,
      `- Total Estimated Annual Cost: ${activePlan.totalAnnualEstimatedCost}`,
      `- Budget Feasibility: ${activePlan.budgetComparison.comment}`,
      ``,
      `APPLICABLE SCHOLARSHIPS:`,
      ...activePlan.applicableScholarships.map(s => `* ${s.name}: ${s.estimatedSaving} - ${s.criteriaExplanation}`),
      ``,
      `STEP-BY-STEP ADMISSION ROADMAP:`,
      ...activePlan.roadmapSteps.map(s => `[${s.status.toUpperCase()}] Step ${s.stepNumber}: ${s.title}\n   Deadline: ${s.deadlineLabel}\n   Required Documents: ${s.requiredDocuments.join(', ')}\n   Official Portal: ${s.actionUrl}\n`),
      `DISCLAIMER:`,
      activePlan.disclaimer,
      `Official Application Portal: https://apply.hindustanuniv.ac.in/`,
      `Admissions Helpline: 1800 425 44 38 | info@hindustanuniv.ac.in`
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `HITS-Admission-Roadmap-${activePlan.course.degree}-${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const comparisonCourse = useMemo(() => {
    return HITS_COURSES.find(c => c.id === comparisonCourseId);
  }, [comparisonCourseId]);

  return (
    <div className="space-y-6">
      {/* Top Banner with University Identity */}
      <div className="bg-gradient-to-r from-[#0B2545] via-[#133E68] to-[#0A1A2F] text-white p-6 sm:p-7 rounded-2xl border border-blue-900/60 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-cyan-400 animate-spin-slow" />
                <span>FEATURE 1: ADMISSION ROADMAP</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-500/20 text-blue-200 border border-blue-400/30">
                HITSEEE 2025 Admissions
              </span>
              <span className="text-[11px] text-slate-300 font-mono hidden sm:inline">
                Statutory AICTE / UGC Norms
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              AI Admission Journey Simulator
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
              Plan your personalized entry into Hindustan University. Enter your qualifying marks, subject scores, and preferences to assess eligibility, calculate fee structures and scholarships, and track your application milestones step-by-step.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="https://apply.hindustanuniv.ac.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md transition-all"
            >
              <span>Official Apply Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Grid: Input Form on Left (or Top) and Interactive Roadmap on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Profile Inputs Card (lg:col-span-5) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-blue-600" />
              <h3 className="font-bold text-sm text-slate-900">
                1. Student Profile & Preferences
              </h3>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
              Input Parameters
            </span>
          </div>

          {/* Desired Course Selection */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 block">
              Desired Degree & Program *
            </label>
            <select
              value={selectedCourseId}
              onChange={(e) => setSelectedCourseId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-900 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              {HITS_COURSES.map((c) => (
                <option key={c.id} value={c.id}>
                  [{c.degree}] {c.name}
                </option>
              ))}
            </select>
            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
              <span>Department: {selectedCourse.department}</span>
              <span className="font-bold text-blue-600">{selectedCourse.demoFeePerYear}</span>
            </div>
          </div>

          {/* Specialization Selection (if available) */}
          {selectedCourse.keySpecializations && selectedCourse.keySpecializations.length > 0 && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Preferred Specialization
              </label>
              <select
                value={selectedSpecialization}
                onChange={(e) => setSelectedSpecialization(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-800 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                {selectedCourse.keySpecializations.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Admission Year & Board */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Admission Year
              </label>
              <select
                value={admissionYear}
                onChange={(e) => setAdmissionYear(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-800 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="2025-2026">2025 - 2026 (Live Batch)</option>
                <option value="2026-2027">2026 - 2027 (Upcoming)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Qualifying Board
              </label>
              <select
                value={qualifyingExam}
                onChange={(e) => setQualifyingExam(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-800 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="CBSE (10+2)">CBSE (10+2)</option>
                <option value="12th State Board">Tamil Nadu State Board</option>
                <option value="ICSE / ISC">ICSE / ISC</option>
                <option value="Polytechnic Diploma (Lateral Entry)">Polytechnic Diploma (Lateral Entry)</option>
                <option value="Undergraduate Degree (for PG)">Undergraduate Degree (for PG)</option>
                <option value="Other Recognized Board">Other State / International Board</option>
              </select>
            </div>
          </div>

          {/* Overall Marks & Subject Breakdown */}
          <div className="space-y-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-800">
                Overall Aggregate Percentage: <span className="text-blue-700 font-black">{overallPercentage}%</span>
              </label>
              <span className="text-[10px] text-slate-500 font-medium">Min: {selectedCourse.minPercentage}%</span>
            </div>
            <input
              type="range"
              min={35}
              max={100}
              value={overallPercentage}
              onChange={(e) => setOverallPercentage(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />

            {/* Subject Marks Inputs (PCM) */}
            <div className="pt-2 border-t border-slate-200 space-y-2">
              <span className="text-[11px] font-bold text-slate-700 block uppercase tracking-wider">
                Subject Marks Breakdown (% or Marks / 100):
              </span>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div>
                  <label className="text-[11px] text-slate-600 block mb-0.5">Maths</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={mathsMarks}
                    onChange={(e) => setMathsMarks(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-900 text-center focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-600 block mb-0.5">Physics</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={physicsMarks}
                    onChange={(e) => setPhysicsMarks(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-900 text-center focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-600 block mb-0.5">Chem / CS</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={chemistryMarks}
                    onChange={(e) => setChemistryMarks(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-900 text-center focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Applicant Category & Budget */}
          <div className="space-y-3">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Applicant Category / Scholarship Quota
              </label>
              <select
                value={applicantCategory}
                onChange={(e) => setApplicantCategory(e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-slate-800 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value="General / Open Merit">General / Open Merit</option>
                <option value="Dr. K.C.G. Verghese Merit Scholar">Dr. K.C.G. Verghese Merit Scholar (90%+ or Top 100 Rank)</option>
                <option value="Sports Quota (National / State Athlete)">Sports Quota (National / State Athlete)</option>
                <option value="First Graduate in Family (TN Scheme)">First Graduate in Family (TN Scheme)</option>
                <option value="Ward of Defence / Ex-Servicemen">Ward of Defence / Ex-Servicemen</option>
                <option value="NRI / International Applicant">NRI / International Applicant</option>
                <option value="Lateral Entry (Diploma Holder)">Lateral Entry (Polytechnic Diploma Holder)</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  Tuition Fee (T) ₹
                </label>
                <input
                  type="number"
                  min={0}
                  step={5000}
                  value={tuitionInputT}
                  onChange={(e) => setTuitionInputT(Math.max(0, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-900 bg-white"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  Hostel Fee (H) ₹
                </label>
                <input
                  type="number"
                  min={0}
                  step={5000}
                  value={hostelInputH}
                  onChange={(e) => setHostelInputH(Math.max(0, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-900 bg-white"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  Budget (B) ₹
                </label>
                <input
                  type="number"
                  min={0}
                  step={5000}
                  value={budgetAmount}
                  onChange={(e) => setBudgetAmount(Math.max(0, Number(e.target.value)))}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-blue-800 bg-white"
                />
              </div>
              <div className="sm:col-span-3 text-[11px] font-mono text-slate-600 flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-200">
                <span>Cost = T + H = <strong>₹{(tuitionInputT + hostelInputH).toLocaleString()}</strong></span>
                <span>
                  Gap = T + H − B ={' '}
                  <strong className={tuitionInputT + hostelInputH - budgetAmount > 0 ? 'text-rose-700' : 'text-emerald-700'}>
                    {tuitionInputT + hostelInputH - budgetAmount > 0 ? '+' : ''}
                    ₹{(tuitionInputT + hostelInputH - budgetAmount).toLocaleString()}
                  </strong>
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
                <span>Budget Slider (B)</span>
                <span className="text-blue-700 font-black">₹{budgetAmount.toLocaleString()}</span>
              </label>
              <input
                type="range"
                min={100000}
                max={700000}
                step={10000}
                value={budgetAmount}
                onChange={(e) => setBudgetAmount(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            {/* Hostel Need Toggle */}
            <div className="pt-2 flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-slate-800 block">Hostel Accommodation</span>
                <span className="text-[11px] text-slate-500">Require on-campus student housing?</span>
              </div>
              <button
                type="button"
                onClick={() => setNeedsHostel(!needsHostel)}
                className={`px-3 py-1.5 rounded-full font-bold text-xs transition-colors cursor-pointer ${
                  needsHostel ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700'
                }`}
              >
                {needsHostel ? 'Hostel Needed' : 'Day Scholar'}
              </button>
            </div>

            {needsHostel && (
              <div className="space-y-1 text-xs">
                <label className="text-[11px] font-semibold text-slate-600 block">Hostel Category:</label>
                <select
                  value={hostelType}
                  onChange={(e) => setHostelType(e.target.value as any)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white text-slate-800"
                >
                  <option value="Jupiter Men Non-AC">Jupiter Men Non-AC (₹1,25,000/yr)</option>
                  <option value="Jupiter Men AC">Jupiter Men Deluxe AC (₹1,80,000/yr)</option>
                  <option value="Venus / Susan Women Non-AC">Venus / Susan Women Non-AC (₹1,20,000/yr)</option>
                  <option value="Venus / Susan Women AC">Venus / Susan Women Deluxe AC (₹1,75,000/yr)</option>
                </select>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row gap-2">
            <button
              type="button"
              onClick={() => handleGenerateRoadmap(true)}
              disabled={isSimulating}
              className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              {isSimulating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>Simulating Roadmap...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-cyan-300" />
                  <span>Simulate Admission Roadmap</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowComparisonModal(true)}
              className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs border border-slate-200 transition-colors flex items-center justify-center gap-1.5"
              title="Compare with alternative HITS course"
            >
              <Layers className="w-4 h-4 text-slate-600" />
              <span>Compare Courses</span>
            </button>
          </div>
        </div>

        {/* Generated Roadmap & Assessment Dashboard (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-5">
          {activePlan ? (
            <>
              {/* Eligibility & Assessment Card */}
              <div className={`p-5 rounded-2xl border shadow-sm transition-all ${
                activePlan.isEligiblePreliminary
                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50/70 border-amber-200 text-amber-950'
              }`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider flex items-center gap-1 ${
                        activePlan.isEligiblePreliminary
                          ? 'bg-emerald-600 text-white'
                          : 'bg-amber-600 text-white'
                      }`}>
                        {activePlan.isEligiblePreliminary ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                        <span>{activePlan.eligibilityStatusLabel}</span>
                      </span>
                      {activePlan.pcmAggregate !== undefined && (
                        <span className="text-xs font-bold text-slate-700 bg-white/80 px-2 py-0.5 rounded border border-slate-200">
                          PCM: {activePlan.pcmAggregate}%
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-black text-slate-900 pt-1">
                      {activePlan.course.name} ({activePlan.course.degree})
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {activePlan.eligibilityExplanation}
                    </p>
                  </div>
                </div>

                {/* Statutory Mandatory Disclaimer */}
                <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-start gap-2 text-[11px] text-slate-600">
                  <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <p className="leading-tight">
                    <strong className="text-slate-800">Preliminary Assessment: </strong>
                    {activePlan.disclaimer}
                  </p>
                </div>
              </div>

              {/* Financial & Scholarships Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase mb-1">
                    <CreditCard className="w-3.5 h-3.5 text-blue-600" />
                    <span>Tuition Fee (T)</span>
                  </div>
                  <div className="text-sm font-black text-slate-900">
                    {activePlan.calculatedAnnualTuition}
                  </div>
                  <div className="text-[10px] text-slate-500">Editable Annual T</div>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase mb-1">
                    <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Hostel Fee (H)</span>
                  </div>
                  <div className="text-sm font-black text-slate-900">
                    {activePlan.estimatedHostelFee}
                  </div>
                  <div className="text-[10px] text-slate-500">Editable Annual H</div>
                </div>

                <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 uppercase mb-1">
                    <DollarSign className="w-3.5 h-3.5 text-cyan-600" />
                    <span>Cost = T + H &amp; Gap</span>
                  </div>
                  <div className="text-sm font-black text-slate-900">
                    {activePlan.totalAnnualEstimatedCost}
                  </div>
                  <div className="text-[10px] text-slate-600 font-semibold" title={activePlan.budgetComparison.comment}>
                    Gap (T+H−B):{' '}
                    <span className={activePlan.formulaBreakdown && activePlan.formulaBreakdown.budgetGap > 0 ? 'text-rose-700' : 'text-emerald-700'}>
                      {activePlan.formulaBreakdown
                        ? `${activePlan.formulaBreakdown.budgetGap > 0 ? '+' : ''}₹${activePlan.formulaBreakdown.budgetGap.toLocaleString()}`
                        : activePlan.budgetComparison.withinBudget
                        ? 'Within Budget'
                        : 'Exceeds Target'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Applicable Scholarships */}
              {activePlan.applicableScholarships.length > 0 && (
                <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs space-y-2.5">
                  <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-amber-500" />
                      <span>Applicable University Scholarships & Waivers</span>
                    </span>
                    <a
                      href="https://hindustanuniv.ac.in/scholarships/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-0.5"
                    >
                      <span>Waiver Rules</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <div className="space-y-2">
                    {activePlan.applicableScholarships.map((sch, i) => (
                      <div
                        key={i}
                        className={`p-3 rounded-xl border text-xs flex items-start justify-between gap-3 ${
                          sch.eligible
                            ? 'bg-amber-50/50 border-amber-200 text-amber-950'
                            : 'bg-slate-50 border-slate-200 text-slate-600 opacity-75'
                        }`}
                      >
                        <div>
                          <div className="font-bold flex items-center gap-1.5">
                            <span>{sch.name}</span>
                            {sch.eligible && (
                              <span className="px-1.5 py-0.2 rounded bg-amber-500 text-slate-950 font-black text-[10px]">
                                {sch.estimatedSaving}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-600 pt-0.5">{sch.criteriaExplanation}</p>
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                          sch.eligible ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                        }`}>
                          {sch.eligible ? 'Eligible' : 'Not Qualified'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step-by-Step Interactive Roadmap & Progress Tracker */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                      <Compass className="w-4 h-4 text-blue-600" />
                      <span>Step-by-Step Admission Roadmap & Progress</span>
                    </h3>
                    <p className="text-xs text-slate-500">
                      Click status tags to update your application milestone progress.
                    </p>
                  </div>

                  {/* Save & Export Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleSaveRoadmap}
                      className="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                      title="Save roadmap in local browser storage"
                    >
                      {savedSuccess ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
                      <span>{savedSuccess ? 'Saved!' : 'Save Progress'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleExportRoadmap}
                      className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 cursor-pointer"
                      title="Download complete roadmap text file"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Steps List */}
                <div className="space-y-3">
                  {activePlan.roadmapSteps.map((step) => {
                    const isDone = step.status === 'Completed';
                    const isInProgress = step.status === 'In Progress';

                    return (
                      <div
                        key={step.id}
                        className={`p-4 rounded-xl border transition-all ${
                          isDone
                            ? 'bg-slate-50 border-slate-200 text-slate-700'
                            : isInProgress
                            ? 'bg-blue-50/40 border-blue-200 shadow-2xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="w-6 h-6 rounded-full bg-slate-900 text-white font-black text-xs flex items-center justify-center shrink-0">
                                {step.stepNumber}
                              </span>
                              <h4 className="font-bold text-xs sm:text-sm text-slate-900">
                                {step.title}
                              </h4>
                            </div>

                            <p className="text-xs text-slate-600 leading-relaxed pt-1">
                              {step.description}
                            </p>

                            <div className="pt-2 flex flex-wrap items-center gap-2 text-[11px]">
                              <span className="font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200 flex items-center gap-1">
                                <Clock className="w-3 h-3 text-rose-600" />
                                <span>{step.deadlineLabel}</span>
                              </span>
                              <span className="text-slate-500 font-medium">
                                Authority: {step.verificationBadge}
                              </span>
                            </div>

                            {/* Required Documents Checklist */}
                            {step.requiredDocuments.length > 0 && (
                              <div className="pt-2">
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                                  Required Documents:
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                  {step.requiredDocuments.map((doc, idx) => (
                                    <span
                                      key={idx}
                                      className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-medium border border-slate-200"
                                    >
                                      📄 {doc}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Direct Action Link */}
                            <div className="pt-2.5 flex items-center gap-3">
                              <a
                                href={step.actionUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 group"
                              >
                                <span>{step.actionLabel}</span>
                                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                              </a>

                              {onAskAI && (
                                <button
                                  type="button"
                                  onClick={() => onAskAI(`What are the documents and deadlines for ${step.title} in ${activePlan.course.name}?`)}
                                  className="text-[11px] font-semibold text-slate-500 hover:text-blue-700"
                                >
                                  Ask AI About Step
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Toggleable Status Button */}
                          <button
                            type="button"
                            onClick={() => handleToggleStepStatus(step.id)}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs ${
                              isDone
                                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                                : isInProgress
                                ? 'bg-blue-600 text-white hover:bg-blue-700'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300'
                            }`}
                            title="Click to toggle status (Pending -> In Progress -> Completed)"
                          >
                            {isDone && <Check className="w-3.5 h-3.5" />}
                            {isInProgress && <Clock className="w-3.5 h-3.5 animate-spin" />}
                            <span>{step.status}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-500 space-y-3">
              <Compass className="w-12 h-12 text-blue-500 mx-auto animate-pulse" />
              <h4 className="font-bold text-base text-slate-800">
                Ready to Simulate Your Admission Journey
              </h4>
              <p className="text-xs max-w-md mx-auto text-slate-600">
                Select your desired program on the left, adjust your academic percentages and budget, then click Simulate Admission Roadmap.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* COURSE COMPARISON MODAL */}
      {showComparisonModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setShowComparisonModal(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-in zoom-in-95 text-slate-900 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-blue-100 text-blue-900">
                  <Layers className="w-5 h-5 text-blue-700" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-slate-950">
                    Compare Programs & Academic Paths
                  </h3>
                  <p className="text-xs text-slate-500">
                    Compare eligibility rules, tuition fees, and career specializations side-by-side.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowComparisonModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Select Comparison Course */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Select Alternative Course to Compare with {selectedCourse.name}:
              </label>
              <select
                value={comparisonCourseId}
                onChange={(e) => setComparisonCourseId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-900 bg-white"
              >
                <option value="">-- Choose Course to Compare --</option>
                {HITS_COURSES.filter(c => c.id !== selectedCourseId).map((c) => (
                  <option key={c.id} value={c.id}>
                    [{c.degree}] {c.name} ({c.demoFeePerYear})
                  </option>
                ))}
              </select>
            </div>

            {/* Comparison Side-by-Side Table */}
            {comparisonCourse ? (
              <div className="grid grid-cols-2 gap-4 text-xs">
                {/* Column 1: Primary Course */}
                <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-200 space-y-3">
                  <div className="border-b border-blue-200 pb-2">
                    <span className="text-[10px] font-bold uppercase text-blue-700">Course #1 (Selected)</span>
                    <h4 className="font-black text-sm text-slate-900 pt-0.5">{selectedCourse.name}</h4>
                    <span className="text-xs font-bold text-blue-700">{selectedCourse.demoFeePerYear}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700 block">Eligibility:</span>
                    <p className="text-slate-600 text-[11px] pt-0.5">{selectedCourse.eligibility}</p>
                    <span className="text-emerald-700 font-bold block pt-1">Min Marks: {selectedCourse.minPercentage}%</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700 block">Required Subjects:</span>
                    <p className="text-slate-600 text-[11px] pt-0.5">{selectedCourse.requiredSubjects.join(', ')}</p>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700 block">Specializations:</span>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {selectedCourse.keySpecializations.slice(0, 3).map((s, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-blue-100 text-blue-900 text-[10px] font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Column 2: Alternative Course */}
                <div className="p-4 rounded-xl bg-purple-50/50 border border-purple-200 space-y-3">
                  <div className="border-b border-purple-200 pb-2">
                    <span className="text-[10px] font-bold uppercase text-purple-700">Course #2 (Comparison)</span>
                    <h4 className="font-black text-sm text-slate-900 pt-0.5">{comparisonCourse.name}</h4>
                    <span className="text-xs font-bold text-purple-700">{comparisonCourse.demoFeePerYear}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700 block">Eligibility:</span>
                    <p className="text-slate-600 text-[11px] pt-0.5">{comparisonCourse.eligibility}</p>
                    <span className="text-emerald-700 font-bold block pt-1">Min Marks: {comparisonCourse.minPercentage}%</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700 block">Required Subjects:</span>
                    <p className="text-slate-600 text-[11px] pt-0.5">{comparisonCourse.requiredSubjects.join(', ')}</p>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700 block">Specializations:</span>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {comparisonCourse.keySpecializations.slice(0, 3).map((s, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-purple-100 text-purple-900 text-[10px] font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCourseId(comparisonCourse.id);
                      setShowComparisonModal(false);
                      toast.info('Switched Course', `Now planning roadmap for ${comparisonCourse.name}.`);
                    }}
                    className="w-full py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs mt-2"
                  >
                    Switch to {comparisonCourse.name}
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-slate-500 text-xs">
                Select a course from the dropdown above to view side-by-side comparison.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
