import React, { useState } from 'react';
import { Course } from '../types';
import { Clock, BookOpen, GraduationCap, X, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  onAskCourseAI?: (courseName: string) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onAskCourseAI }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        id={`course-card-${course.id}`}
        className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between hover:border-blue-400 hover:shadow-lg transition-all duration-200 group"
      >
        <div className="space-y-3">
          {/* Degree & Department Badge */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-blue-50 text-blue-800 border border-blue-100">
              {course.degree}
            </span>
            <span className="text-xs font-medium text-slate-500">{course.category}</span>
          </div>

          {/* Course Name */}
          <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
            {course.name}
          </h3>

          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {course.description}
          </p>

          {/* Key Quick Info */}
          <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>Duration: <strong className="text-slate-800 font-semibold">{course.duration}</strong></span>
            </div>
            <div className="flex items-start gap-2">
              <GraduationCap className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
              <span className="line-clamp-2">Eligibility: <strong className="text-slate-800 font-semibold">{course.eligibility}</strong></span>
            </div>
          </div>

          {/* Specializations pills */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {course.keySpecializations.slice(0, 3).map((spec, i) => (
              <span
                key={i}
                className="text-[11px] font-medium bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md"
              >
                {spec}
              </span>
            ))}
            {course.keySpecializations.length > 3 && (
              <span className="text-[11px] font-medium text-slate-500 self-center">
                +{course.keySpecializations.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-5 mt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <button
            onClick={() => setIsOpen(true)}
            className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1 transition-colors"
          >
            <span>View Full Details</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          {onAskCourseAI && (
            <button
              onClick={() => onAskCourseAI(course.name)}
              title="Ask AI about this specific course"
              className="px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-50 text-blue-800 hover:bg-blue-100 flex items-center gap-1 border border-blue-200 transition-colors"
            >
              <Sparkles className="w-3 h-3 text-blue-600" />
              <span>Ask AI</span>
            </button>
          )}
        </div>
      </div>

      {/* Details Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                    {course.degree} Program
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {course.department}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {course.name}
                </h2>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 space-y-6 text-sm text-slate-700">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Curriculum & Overview
                </h4>
                <p className="leading-relaxed text-slate-600">{course.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                <div>
                  <span className="text-xs font-semibold text-slate-500">Program Duration</span>
                  <p className="font-bold text-slate-900 text-base">{course.duration}</p>
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-500">Demo Annual Tuition Fee</span>
                  <p className="font-bold text-blue-700 text-base">{course.demoFeePerYear}</p>
                  <span className="text-[10px] text-slate-400">Demo estimate; official fees vary</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Eligibility & Requirements
                </h4>
                <div className="bg-blue-50/60 p-4 rounded-xl border border-blue-100 text-slate-800">
                  <p className="font-medium">{course.eligibility}</p>
                  <div className="mt-2 text-xs text-slate-600 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Minimum 12th / Qualifying score: <strong>{course.minPercentage}%</strong></span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Specializations & Tracks
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {course.keySpecializations.map((spec, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-medium bg-slate-100/80 p-2.5 rounded-lg text-slate-800">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Career Prospects & Roles
                </h4>
                <div className="flex flex-wrap gap-2">
                  {course.careerProspects.map((prospect, idx) => (
                    <span key={idx} className="text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full">
                      {prospect}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Close
              </button>

              {onAskCourseAI && (
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onAskCourseAI(course.name);
                  }}
                  className="px-4 py-2 rounded-lg text-xs font-bold bg-blue-700 text-white hover:bg-blue-800 flex items-center gap-1.5 shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Ask AI Assistant About This Program</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
