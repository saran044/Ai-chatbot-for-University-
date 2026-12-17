import React, { useState } from 'react';
import { StudentService } from '../types';
import { 
  FileText, 
  ShieldCheck, 
  Home, 
  Bus, 
  BookOpen, 
  Briefcase, 
  Award, 
  Calendar, 
  X, 
  Mail, 
  Clock, 
  CheckCircle2, 
  ChevronRight 
} from 'lucide-react';

interface StudentServiceCardProps {
  service: StudentService;
}

export const StudentServiceCard: React.FC<StudentServiceCardProps> = ({ service }) => {
  const [modalOpen, setModalOpen] = useState(false);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileText': return <FileText className="w-5 h-5" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5" />;
      case 'Home': return <Home className="w-5 h-5" />;
      case 'Bus': return <Bus className="w-5 h-5" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5" />;
      case 'Award': return <Award className="w-5 h-5" />;
      case 'Calendar': return <Calendar className="w-5 h-5" />;
      default: return <FileText className="w-5 h-5" />;
    }
  };

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-400 hover:shadow-md transition-all duration-200 flex flex-col justify-between group">
        <div>
          <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            {getIcon(service.icon)}
          </div>
          <h4 className="font-bold text-slate-900 text-sm sm:text-base group-hover:text-blue-700 transition-colors">
            {service.title}
          </h4>
          <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
            {service.description}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[11px] font-semibold text-slate-500">
            {service.turnaroundTime}
          </span>
          <button
            onClick={() => setModalOpen(true)}
            className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1"
          >
            <span>Learn More</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Service Detail Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  {getIcon(service.icon)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <span className="text-xs text-slate-500">HITS Student Affairs & Welfare</span>
                </div>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-4 text-xs sm:text-sm text-slate-700">
              <p className="leading-relaxed text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                {service.description}
              </p>

              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Official Procedure
                </h5>
                <ol className="space-y-2 list-decimal pl-4 text-xs text-slate-700">
                  {service.procedure.map((step, idx) => (
                    <li key={idx} className="leading-relaxed pl-1">{step}</li>
                  ))}
                </ol>
              </div>

              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Required Documents
                </h5>
                <div className="flex flex-wrap gap-1.5">
                  {service.documentsNeeded.map((doc, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1 text-xs bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md font-medium">
                      <CheckCircle2 className="w-3 h-3 text-blue-600" />
                      <span>{doc}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>Turnaround: <strong>{service.turnaroundTime}</strong></span>
                </div>
                <div className="flex items-center gap-1.5 text-blue-700 font-medium">
                  <Mail className="w-3.5 h-3.5" />
                  <span>{service.contactEmail}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
