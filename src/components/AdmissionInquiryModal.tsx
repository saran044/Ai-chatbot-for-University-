import React, { useState } from 'react';
import { saveAdmissionInquiry, AdmissionInquiry } from '../services/dbService';
import { useToast } from '../context/ToastContext';
import { 
  UserPlus, 
  CheckCircle2, 
  Send, 
  GraduationCap, 
  Sparkles, 
  Phone, 
  Mail, 
  MapPin, 
  Database,
  Loader2
} from 'lucide-react';
import { HITS_COURSES } from '../data/coursesData';

interface AdmissionInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProgram?: string;
}

export const AdmissionInquiryModal: React.FC<AdmissionInquiryModalProps> = ({
  isOpen,
  onClose,
  defaultProgram = 'B.Tech - Artificial Intelligence and Data Science'
}) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<AdmissionInquiry>({
    candidateName: '',
    email: '',
    phone: '',
    programOfInterest: defaultProgram,
    stateOrCity: '',
    notes: '',
    source: 'HITS Admissions Web Portal'
  });

  // Sync program of interest when defaultProgram prop updates
  React.useEffect(() => {
    if (defaultProgram) {
      setFormData(prev => ({ ...prev, programOfInterest: defaultProgram }));
    }
  }, [defaultProgram]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.candidateName || !formData.email || !formData.phone) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const id = await saveAdmissionInquiry(formData);
      setSubmittedId(id);

      // Trigger prominent success toast notification
      toast.success(
        'Application Submitted Successfully!',
        `Inquiry for ${formData.candidateName} (${formData.programOfInterest}) saved with Ref ID: #${id.slice(-6).toUpperCase()}. Admissions office notified.`,
        {
          badge: 'Firestore Synced',
          duration: 6000,
          action: {
            label: 'Copy Ref ID',
            onClick: () => {
              navigator.clipboard.writeText(id);
              toast.info('Reference ID Copied', `Copied ${id} to clipboard.`);
            }
          }
        }
      );
    } catch (err: any) {
      console.error('Submission error:', err);
      setErrorMsg('Failed to submit inquiry. Please try again.');
      toast.error('Submission Error', 'Failed to store inquiry to database. Please check connection and retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="bg-blue-600 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold">Register Admission Inquiry</h3>
              <p className="text-xs text-blue-100">Saved directly to HITS Central Firestore Database</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-blue-100 hover:text-white hover:bg-white/20 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        {submittedId ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xs">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-bold text-slate-900">Inquiry Registered Successfully!</h4>
            <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
              Your inquiry has been stored securely in the university database. The HITS Admissions Officer will contact you shortly.
            </p>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-slate-700">
              Reference ID: <span className="font-bold text-blue-700">{submittedId}</span>
            </div>
            <button
              onClick={() => {
                setSubmittedId(null);
                onClose();
              }}
              className="mt-4 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-md transition-all"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
            {errorMsg && (
              <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg font-medium">
                {errorMsg}
              </div>
            )}

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Candidate Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.candidateName}
                onChange={e => setFormData({ ...formData, candidateName: e.target.value })}
                placeholder="e.g., Saran Kumar"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Mobile Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 9876543210"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Program of Interest</label>
                <select
                  value={formData.programOfInterest}
                  onChange={e => setFormData({ ...formData, programOfInterest: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  {HITS_COURSES.map(c => (
                    <option key={c.id} value={`${c.degree} - ${c.name}`}>
                      {c.degree} - {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">City / State</label>
                <input
                  type="text"
                  value={formData.stateOrCity}
                  onChange={e => setFormData({ ...formData, stateOrCity: e.target.value })}
                  placeholder="e.g., Chennai, Tamil Nadu"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Questions / Specific Interests</label>
              <textarea
                rows={2}
                value={formData.notes}
                onChange={e => setFormData({ ...formData, notes: e.target.value })}
                placeholder="e.g., Dr. K.C.G. Merit scholarship, hostel rooms, or HITSEEE schedule..."
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg text-slate-600 hover:bg-slate-100 font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center gap-2 shadow-md disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Saving to Database...</span>
                  </>
                ) : (
                  <>
                    <Database className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
