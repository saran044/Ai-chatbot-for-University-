import React, { useState } from 'react';
import { HITS_COURSES } from '../data/coursesData';
import { EligibilityResult } from '../types';
import { CheckCircle2, AlertTriangle, XCircle, Sparkles, RefreshCw, HelpCircle, ShieldCheck } from 'lucide-react';

interface EligibilityCheckerProps {
  onAskAI?: (prompt: string) => void;
}

export const EligibilityChecker: React.FC<EligibilityCheckerProps> = ({ onAskAI }) => {
  const [percentage, setPercentage] = useState<string>('75');
  const [selectedCourseId, setSelectedCourseId] = useState<string>(HITS_COURSES[0].id);
  const [stream, setStream] = useState<string>('PCM'); // PCM, PCB, Commerce, Arts/Vocational
  const [hasEntrance, setHasEntrance] = useState<boolean>(true);
  const [result, setResult] = useState<EligibilityResult | null>(null);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const score = parseFloat(percentage);

    if (isNaN(score) || score < 0 || score > 100) {
      alert('Please enter a valid percentage between 0 and 100.');
      return;
    }

    const course = HITS_COURSES.find(c => c.id === selectedCourseId) || HITS_COURSES[0];

    const isEng = course.degree === 'B.Tech';
    const isArch = course.degree === 'B.Arch';
    const isLaw = course.degree === 'LL.B';

    let isEligible = false;
    let status: 'Eligible' | 'Conditional / Entrance Required' | 'Not Eligible' = 'Not Eligible';
    let message = '';
    const details: string[] = [];
    const recommendations: string[] = [];

    if (isEng) {
      if (score >= course.minPercentage && (stream === 'PCM' || (course.id.includes('bio') && stream === 'PCB'))) {
        if (hasEntrance) {
          isEligible = true;
          status = 'Eligible';
          message = `Congratulations! Based on your 12th score of ${score}% with ${stream} and entrance eligibility, you meet the primary criteria for ${course.name}.`;
          details.push(`12th Standard: ${score}% (Minimum required is ${course.minPercentage}% in PCM)`);
          details.push(`Stream match: ${stream} satisfies program subject requirements.`);
          details.push('Qualifies for HITSEEE Counseling & Merit Scholarship review.');
          recommendations.push('Apply for Dr. K.C.G. Verghese Merit Scholarship for potential tuition waiver.');
          recommendations.push('Keep original 10th/12th marksheets ready for document verification.');
        } else {
          isEligible = false;
          status = 'Conditional / Entrance Required';
          message = `You meet the academic percentage criteria (${score}%), but B.Tech programs require taking the HITSEEE entrance test or state counseling merit.`;
          details.push(`12th Standard: ${score}% meets the minimum ${course.minPercentage}% threshold.`);
          details.push('Missing: HITSEEE / Entrance exam registration.');
          recommendations.push('Register for the upcoming HITSEEE entrance exam phase.');
        }
      } else {
        isEligible = false;
        status = 'Not Eligible';
        message = `You do not currently meet the standard criteria for ${course.name}.`;
        if (score < course.minPercentage) {
          details.push(`Your score of ${score}% is below the minimum required ${course.minPercentage}% in PCM.`);
        }
        if (stream !== 'PCM') {
          details.push(`B.Tech engineering requires Mathematics in 10+2 (PCM stream).`);
        }
        recommendations.push('Consider BCA, B.Sc, or Management (BBA) courses which accept diverse 10+2 streams.');
      }
    } else if (isArch) {
      if (score >= 50 && stream === 'PCM') {
        if (hasEntrance) {
          isEligible = true;
          status = 'Eligible';
          message = `You meet the academic requirement (50% in PCM) for B.Arch at Hindustan School of Architecture. Valid NATA score is required for counseling.`;
          details.push(`12th PCM Aggregate: ${score}% (Req: 50%)`);
          details.push('NATA / JEE Paper-2 score will determine final merit rank.');
        } else {
          status = 'Conditional / Entrance Required';
          message = `Qualifying NATA (National Aptitude Test in Architecture) is mandatory by Council of Architecture norms.`;
          details.push('NATA test score pending.');
        }
      } else {
        status = 'Not Eligible';
        message = `B.Arch requires minimum 50% in Physics, Chemistry, and Mathematics (PCM).`;
      }
    } else {
      // Management, Law, Computing
      if (score >= course.minPercentage) {
        isEligible = true;
        status = 'Eligible';
        message = `You meet the eligibility criteria for ${course.name}.`;
        details.push(`Your score of ${score}% meets the required minimum of ${course.minPercentage}%.`);
        recommendations.push('Direct admission rounds open for early applicants.');
      } else {
        status = 'Not Eligible';
        message = `Minimum required score for this program is ${course.minPercentage}%.`;
      }
    }

    setResult({
      isEligible,
      status,
      message,
      details,
      courseName: course.name,
      percentage: score,
      recommendations
    });
  };

  const handleReset = () => {
    setResult(null);
    setPercentage('75');
  };

  return (
    <div id="eligibility-checker-section" className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
      <div className="max-w-3xl mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
            Interactive Tool
          </span>
          <span className="text-xs font-semibold text-slate-500">
            Admissions Self-Assessment
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
          HITS Program Eligibility Checker
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Enter your academic details to estimate program compatibility and entrance prerequisites.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Column */}
        <form onSubmit={handleCheck} className="lg:col-span-6 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              12th / Qualifying Percentage (%)
            </label>
            <input
              type="number"
              min="35"
              max="100"
              step="0.1"
              value={percentage}
              onChange={(e) => setPercentage(e.target.value)}
              placeholder="e.g. 82.5"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-blue-600 focus:outline-none text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Select Preferred Course
            </label>
            <select
              value={selectedCourseId}
              onChange={(e) => setSelectedCourseId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-blue-600 focus:outline-none text-sm"
            >
              {HITS_COURSES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.degree} - {c.name.split('(')[0]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              12th Stream / Relevant Subjects
            </label>
            <select
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-blue-600 focus:outline-none text-sm"
            >
              <option value="PCM">Physics, Chemistry, Mathematics (PCM)</option>
              <option value="PCB">Physics, Chemistry, Biology (PCB)</option>
              <option value="Commerce">Commerce / Accountancy / Business Studies</option>
              <option value="Arts/Vocational">Arts / Humanities / Vocational</option>
            </select>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="entrance-check"
              checked={hasEntrance}
              onChange={(e) => setHasEntrance(e.target.checked)}
              className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300"
            />
            <label htmlFor="entrance-check" className="text-xs text-slate-700 select-none">
              Appearing / Registered for HITSEEE / NATA / Relevant Entrance
            </label>
          </div>

          <div className="pt-3 flex items-center gap-3">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg text-sm font-bold bg-blue-700 hover:bg-blue-800 text-white shadow-xs transition-colors"
            >
              Check Eligibility
            </button>

            {result && (
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-200/70 flex items-center gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </form>

        {/* Result Column */}
        <div className="lg:col-span-6">
          {result ? (
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-md h-full flex flex-col justify-between space-y-4 animate-in fade-in duration-200">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                      result.status === 'Eligible'
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : result.status === 'Conditional / Entrance Required'
                        ? 'bg-amber-100 text-amber-900 border border-amber-200'
                        : 'bg-rose-100 text-rose-800 border border-rose-200'
                    }`}
                  >
                    {result.status === 'Eligible' && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                    {result.status === 'Conditional / Entrance Required' && <AlertTriangle className="w-4 h-4 text-amber-600" />}
                    {result.status === 'Not Eligible' && <XCircle className="w-4 h-4 text-rose-600" />}
                    <span>{result.status}</span>
                  </span>

                  <span className="text-[11px] font-semibold text-slate-500">
                    Score: {result.percentage}%
                  </span>
                </div>

                <h4 className="text-sm font-bold text-slate-900 leading-snug">
                  {result.courseName}
                </h4>

                <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                  {result.message}
                </p>

                {result.details.length > 0 && (
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Evaluation Breakdown
                    </span>
                    <ul className="text-xs text-slate-600 space-y-1 pl-4 list-disc">
                      {result.details.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.recommendations.length > 0 && (
                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                      Next Step Recommendations
                    </span>
                    <ul className="text-xs text-slate-700 space-y-1 mt-1 pl-4 list-disc">
                      {result.recommendations.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Mandatory Demo Eligibility Notice as requested */}
              <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>Demo eligibility checker based on general HITS guidelines.</span>
                </div>

                {onAskAI && (
                  <button
                    onClick={() =>
                      onAskAI(
                        `I have ${result.percentage}% in 12th standard with ${stream}. Am I eligible for ${result.courseName}?`
                      )
                    }
                    className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1 shrink-0"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>Ask AI Clarification</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white/60 border border-dashed border-slate-300 rounded-xl p-8 h-full flex flex-col items-center justify-center text-center text-slate-500 space-y-2">
              <HelpCircle className="w-8 h-8 text-slate-400" />
              <p className="text-xs font-semibold text-slate-700">Ready for Assessment</p>
              <p className="text-xs text-slate-500 max-w-xs">
                Fill in your marks and preferred branch on the left, then click <strong>Check Eligibility</strong> to see requirement matching.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
