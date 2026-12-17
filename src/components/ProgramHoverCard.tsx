import React, { useState } from 'react';
import { DepartmentProgram } from '../types';
import { 
  GraduationCap, 
  Sparkles, 
  Clock, 
  Briefcase, 
  Award, 
  Cpu, 
  CheckCircle2, 
  FileText, 
  ChevronRight,
  UserPlus
} from 'lucide-react';

interface ProgramHoverCardProps {
  program: DepartmentProgram;
  departmentName: string;
  onSelectForInquiry?: (programName: string) => void;
  onAskAI?: (prompt: string) => void;
}

export const ProgramHoverCard: React.FC<ProgramHoverCardProps> = ({
  program,
  departmentName,
  onSelectForInquiry,
  onAskAI
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const degreeBadgeColors: Record<string, string> = {
    'Undergraduate (UG)': 'bg-blue-50 text-blue-700 border-blue-200',
    'Postgraduate (PG)': 'bg-purple-50 text-purple-700 border-purple-200',
    'Doctoral / Research (Ph.D)': 'bg-amber-50 text-amber-800 border-amber-200',
    'Diploma / Integrated': 'bg-emerald-50 text-emerald-800 border-emerald-200'
  };

  const badgeColor = degreeBadgeColors[program.degreeLevel] || 'bg-slate-100 text-slate-700 border-slate-200';

  return (
    <div
      className="relative group rounded-xl border border-slate-200 bg-white p-4 transition-all duration-200 hover:border-blue-300 hover:shadow-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex flex-col h-full justify-between gap-3">
        {/* Header Badges */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badgeColor}`}>
              {program.degreeCode} • {program.degreeLevel.split(' ')[0]}
            </span>
            <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{program.duration}</span>
            </span>
          </div>

          {/* Program Title */}
          <h4 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
            {program.name}
          </h4>

          {/* Specialization Pill */}
          <div className="mt-1.5 inline-block text-[11px] font-medium text-blue-800 bg-blue-50/80 px-2 py-0.5 rounded-md border border-blue-100">
            {program.specialization}
          </div>
        </div>

        {/* Mini Highlights */}
        <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-600">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-slate-500">Annual Tuition:</span>
            <span className="font-bold text-slate-900">{program.annualFee}</span>
          </div>
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-slate-500">Accreditation:</span>
            <span className="font-semibold text-emerald-700">{program.accreditation}</span>
          </div>
        </div>

        {/* Action Trigger */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
          <span className="text-[11px] text-blue-600 font-semibold group-hover:underline flex items-center gap-1">
            <span>View Full Program Details</span>
            <ChevronRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>

      {/* DETAILED HOVER CARD POPOVER */}
      {isHovered && (
        <div 
          className="absolute left-0 bottom-full mb-2 w-80 sm:w-96 z-50 rounded-2xl bg-slate-950 text-white p-5 shadow-2xl border border-slate-800 text-xs animate-in fade-in zoom-in-95 pointer-events-auto"
          style={{ filter: 'drop-shadow(0 20px 25px -5px rgba(15, 23, 42, 0.45))' }}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3 mb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 text-[10px] font-bold">
                  {program.degreeLevel}
                </span>
                <span className="text-[10px] text-slate-400">
                  {departmentName}
                </span>
              </div>
              <h5 className="text-sm font-bold text-white mt-1 leading-snug">
                {program.name}
              </h5>
            </div>
            <div className="text-right shrink-0">
              <span className="text-xs font-black text-cyan-300 block">{program.annualFee}</span>
              <span className="text-[10px] text-slate-400">Tuition Demo Est.</span>
            </div>
          </div>

          {/* Body Information */}
          <div className="space-y-3">
            {/* Eligibility */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                Eligibility Criteria:
              </span>
              <p className="text-slate-200 leading-relaxed text-[11px] bg-slate-900/90 p-2 rounded-lg border border-slate-800/80">
                {program.eligibilitySnippet}
              </p>
            </div>

            {/* Labs & High-Tech Facilities */}
            {program.labsAndFacilities.length > 0 && (
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1 mb-1">
                  <Cpu className="w-3 h-3" />
                  <span>Labs & High-Tech Facilities:</span>
                </span>
                <ul className="space-y-1 pl-1">
                  {program.labsAndFacilities.map((lab, i) => (
                    <li key={i} className="text-slate-300 text-[11px] flex items-start gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1 shrink-0" />
                      <span>{lab}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Career Outcomes */}
            {program.careerRoles.length > 0 && (
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1 mb-1">
                  <Briefcase className="w-3 h-3" />
                  <span>Key Career Roles:</span>
                </span>
                <div className="flex flex-wrap gap-1">
                  {program.careerRoles.map((role, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-md bg-emerald-950/60 border border-emerald-800/50 text-emerald-300 text-[10px]">
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Interactive Buttons */}
            <div className="pt-2 border-t border-slate-800 flex items-center gap-2">
              {onSelectForInquiry && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectForInquiry(program.name);
                  }}
                  className="flex-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] transition-colors flex items-center justify-center gap-1"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Apply / Inquire</span>
                </button>
              )}

              {onAskAI && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAskAI(`Tell me about admission eligibility, syllabus, and placements for ${program.name}`);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 font-semibold text-[11px] transition-colors flex items-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Ask AI</span>
                </button>
              )}
            </div>
          </div>

          {/* Pointer Triangle */}
          <div className="absolute top-full left-10 -mt-1 border-8 border-transparent border-t-slate-950" />
        </div>
      )}
    </div>
  );
};
