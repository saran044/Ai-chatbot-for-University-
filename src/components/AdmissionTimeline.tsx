import React, { useState } from 'react';
import { Search, CheckCircle, Send, UploadCloud, ShieldCheck, Award, ArrowDown, ChevronRight } from 'lucide-react';

export const AdmissionTimeline: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      number: '01',
      title: 'Explore Programs',
      subtitle: 'Browse 50+ UG & PG degrees',
      icon: Search,
      description: 'Review B.Tech, B.Arch, MBA, Law, and Applied Sciences programs across schools. Evaluate specializations in AI, Aeronautical, and Robotics.',
      actionNote: 'Check syllabus, laboratory facilities, and faculty profiles.'
    },
    {
      number: '02',
      title: 'Check Eligibility',
      subtitle: 'Review 10+2 & Entrance norms',
      icon: CheckCircle,
      description: 'Confirm minimum 50% PCM in 10+2 for B.Tech, or valid NATA score for B.Arch. Register for the HITSEEE entrance examination.',
      actionNote: 'Use the on-page eligibility tool to test your qualification.'
    },
    {
      number: '03',
      title: 'Submit Application',
      subtitle: 'Online portal registration',
      icon: Send,
      description: 'Create an account on the HITS online admission portal, fill in candidate details, select chosen program order, and complete payment.',
      actionNote: 'Application fees can be paid via Net Banking, Cards, or UPI.'
    },
    {
      number: '04',
      title: 'Upload Documents',
      subtitle: 'Academic certificates & ID proof',
      icon: UploadCloud,
      description: 'Upload scanned copies of 10th & 12th mark statements, Transfer Certificate, Migration Certificate, Aadhaar card, and recent photographs.',
      actionNote: 'Ensure clear, readable PDF or JPG scans under 2MB.'
    },
    {
      number: '05',
      title: 'Application Verification',
      subtitle: 'Scrutiny & Merit rank allocation',
      icon: ShieldCheck,
      description: 'The HITS Admissions Committee verifies eligibility, calculates normalized merit scores, and issues counseling call letters.',
      actionNote: 'Check your registered email and SMS for counseling slots.'
    },
    {
      number: '06',
      title: 'Admission Confirmation',
      subtitle: 'Seat allotment & Orientation',
      icon: Award,
      description: 'Pay the initial tuition installment, receive your provisional admission order, submit original documents, and book hostel accommodation.',
      actionNote: 'Attend university orientation and fresher induction.'
    }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
            Step-by-Step Procedure
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            HITS Admission Workflow
          </h3>
        </div>
        <div className="text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 self-start sm:self-auto">
          6 Progressive Milestones
        </div>
      </div>

      {/* Desktop / Tablet Timeline Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isSelected = activeStep === idx;

          return (
            <div
              key={step.number}
              onClick={() => setActiveStep(idx)}
              className={`rounded-xl border p-5 transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'border-blue-600 bg-blue-50/50 shadow-md ring-1 ring-blue-600'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-xs font-black px-2.5 py-1 rounded-md ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    Step {step.number}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isSelected
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <h4 className="text-base font-bold text-slate-900 leading-snug">
                  {step.title}
                </h4>
                <p className="text-xs font-medium text-slate-500 mb-2">
                  {step.subtitle}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/60 text-[11px] text-slate-500 flex items-center justify-between">
                <span>{step.actionNote}</span>
                {idx < steps.length - 1 && (
                  <span className="hidden lg:inline-block font-bold text-slate-300 text-sm">
                    →
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
