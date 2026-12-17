import React, { useState } from 'react';
import { 
  Clock, 
  BookOpen, 
  Bus, 
  Building, 
  Sparkles, 
  CheckCircle2, 
  Calendar, 
  ArrowRight, 
  Search, 
  ExternalLink,
  Shield,
  Layers,
  MapPin,
  HelpCircle,
  FileCheck
} from 'lucide-react';

interface CampusTimingsAndLibraryProps {
  onAskAI: (prompt: string) => void;
}

export const CampusTimingsAndLibrary: React.FC<CampusTimingsAndLibraryProps> = ({ onAskAI }) => {
  const [activeSection, setActiveSection] = useState<'timings' | 'library' | 'transport' | 'hostel'>('library');

  return (
    <div id="campus-timings-library-section" className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
            <Clock className="w-4 h-4" />
            <span>Official Operating Protocols</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 mt-1">
            Central Library & University Timings Hub
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Official operational hours for Central Library, class shifts, administrative cells, bus routes, and residential hostels.
          </p>
        </div>

        <button
          onClick={() => onAskAI('What are the Central Library working hours and book issue rules on weekends and weekdays at HITS?')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 font-semibold text-xs transition-colors shrink-0 self-start md:self-auto border border-blue-200"
        >
          <Sparkles className="w-4 h-4 text-blue-600" />
          <span>Ask AI Timings Question</span>
        </button>
      </div>

      {/* Navigation Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-100">
        <button
          onClick={() => setActiveSection('library')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all shrink-0 ${
            activeSection === 'library'
              ? 'bg-blue-700 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Dr. K.C.G. Central Library</span>
        </button>
        <button
          onClick={() => setActiveSection('timings')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all shrink-0 ${
            activeSection === 'timings'
              ? 'bg-blue-700 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>College & Shift Timings</span>
        </button>
        <button
          onClick={() => setActiveSection('transport')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all shrink-0 ${
            activeSection === 'transport'
              ? 'bg-blue-700 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Bus className="w-3.5 h-3.5" />
          <span>Bus Fleet & Commute Timings</span>
        </button>
        <button
          onClick={() => setActiveSection('hostel')}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all shrink-0 ${
            activeSection === 'hostel'
              ? 'bg-blue-700 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Building className="w-3.5 h-3.5" />
          <span>Hostel Curfew & Outing Rules</span>
        </button>
      </div>

      {/* SECTION 1: CENTRAL LIBRARY */}
      {activeSection === 'library' && (
        <div className="space-y-6">
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <span className="text-xs text-slate-500 font-medium">Print Volumes</span>
              <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">1,05,000+</div>
              <span className="text-[11px] text-blue-700 font-semibold">Fully RFID Tagged</span>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <span className="text-xs text-slate-500 font-medium">Peer-Reviewed Journals</span>
              <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">3,500+</div>
              <span className="text-[11px] text-emerald-700 font-semibold">Print & Online</span>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <span className="text-xs text-slate-500 font-medium">Digital Research PCs</span>
              <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">100+</div>
              <span className="text-[11px] text-indigo-700 font-semibold">Gigabit E-Library</span>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <span className="text-xs text-slate-500 font-medium">Weekend Access</span>
              <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">Sat & Sun</div>
              <span className="text-[11px] text-amber-700 font-semibold">8:30 AM – 4:00 PM</span>
            </div>
          </div>

          {/* Library Timings Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-slate-200 rounded-xl p-5 bg-gradient-to-br from-slate-50 to-white space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-700" />
                  <span>Dr. K.C.G. Central Library Operating Schedule</span>
                </h4>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                  Open 7 Days
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-lg bg-white border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-800">Monday to Friday (Weekdays)</span>
                    <p className="text-[11px] text-slate-500">Reading Halls & Digital Resource Lab</p>
                  </div>
                  <span className="font-black text-blue-700 text-sm">8:30 AM – 8:00 PM</span>
                </div>

                <div className="p-3 rounded-lg bg-white border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-800">Saturday and Sunday (Weekends)</span>
                    <p className="text-[11px] text-slate-500">General Reading & Reference Desk</p>
                  </div>
                  <span className="font-black text-blue-700 text-sm">8:30 AM – 4:00 PM</span>
                </div>

                <div className="p-3 rounded-lg bg-white border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-800">Book Issue & Return Counters</span>
                    <p className="text-[11px] text-slate-500">Circulation & RFID Checkouts</p>
                  </div>
                  <span className="font-bold text-slate-700 text-xs">8:30 AM – 6:00 PM (Mon-Fri)</span>
                </div>
              </div>

              <div className="text-[11px] text-slate-500 pt-1">
                * Closed on public and institutional holidays declared in the university academic calendar.
              </div>
            </div>

            {/* Borrowing Limits & Digital E-Databases */}
            <div className="border border-slate-200 rounded-xl p-5 space-y-4">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-700" />
                <span>Student Book Borrowing Quotas</span>
              </h4>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-500 text-[11px]">Undergraduates (UG)</span>
                  <div className="font-bold text-slate-900 text-sm mt-0.5">4 Books</div>
                  <span className="text-[11px] text-slate-600">14-Day Loan Period</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-500 text-[11px]">Postgraduates (PG)</span>
                  <div className="font-bold text-slate-900 text-sm mt-0.5">6 Books</div>
                  <span className="text-[11px] text-slate-600">30-Day Loan Period</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-500 text-[11px]">Research / Ph.D.</span>
                  <div className="font-bold text-slate-900 text-sm mt-0.5">8 Books</div>
                  <span className="text-[11px] text-slate-600">60-Day Loan Period</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-slate-500 text-[11px]">Online Renewals</span>
                  <div className="font-bold text-emerald-700 text-sm mt-0.5">OPAC Portal</div>
                  <span className="text-[11px] text-slate-600">1 Online Extension</span>
                </div>
              </div>

              {/* Subscribed E-Databases */}
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  Institutional E-Databases Subscribed:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {['IEEE Xplore', 'ScienceDirect (Elsevier)', 'SpringerLink', 'ASCE', 'ASME', 'ProQuest', 'EBSCO', 'DELNET', 'Scopus', 'NDLI'].map((db, i) => (
                    <span key={i} className="px-2.5 py-1 rounded bg-blue-50 text-blue-800 font-semibold text-[11px] border border-blue-100">
                      {db}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: COLLEGE & SHIFT TIMINGS */}
      {activeSection === 'timings' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Shift 1: Regular Engineering / Law / MBA */}
            <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-xs">
                A
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Regular Programs (Engineering, Arch, Law, MBA)</h4>
              <div className="text-2xl font-black text-slate-900">8:30 AM – 4:10 PM</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Standard academic timetable consisting of 7 lecture/lab periods (50 mins each) with morning break and afternoon practical workshops.
              </p>
              <div className="p-2.5 bg-slate-50 rounded-lg text-[11px] text-slate-600 border border-slate-200">
                <span className="font-bold">Lunch Recess:</span> 12:40 PM – 1:30 PM
              </div>
            </div>

            {/* Shift 2: SBAS Shift I */}
            <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-xs">
                B
              </div>
              <h4 className="font-bold text-slate-900 text-sm">School of Basic & Applied Sciences (Shift I)</h4>
              <div className="text-2xl font-black text-emerald-700">8:30 AM – 2:40 PM</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Morning shift for select undergraduate science, aviation, and computational programs with specialized laboratory blocks.
              </p>
              <div className="p-2.5 bg-slate-50 rounded-lg text-[11px] text-slate-600 border border-slate-200">
                <span className="font-bold">Lunch Recess:</span> 11:50 AM – 12:30 PM
              </div>
            </div>

            {/* Shift 3: SBAS Shift II & Admin Office */}
            <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-3">
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-xs">
                C
              </div>
              <h4 className="font-bold text-slate-900 text-sm">SBAS (Shift II) & University Administrative Offices</h4>
              <div className="text-2xl font-black text-amber-700">1:00 PM – 6:20 PM</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Afternoon academic shift. University administrative offices (Admissions, Accounts, Registrar) operate 9:00 AM – 5:00 PM (Mon-Sat).
              </p>
              <div className="p-2.5 bg-slate-50 rounded-lg text-[11px] text-slate-600 border border-slate-200">
                <span className="font-bold">Admin Hours:</span> 9:00 AM – 5:00 PM (2nd & 4th Sat off)
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-700 flex items-start gap-3">
            <Shield className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-slate-900">Attendance Norms:</span>
              <p className="text-slate-600 mt-0.5">
                Students are required to maintain a minimum of 75% attendance in theory and practical courses as mandated by the University Academic Regulations.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: TRANSPORT & BUS FLEET */}
      {activeSection === 'transport' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-slate-200 rounded-xl p-5 space-y-4">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Bus className="w-4 h-4 text-blue-700" />
                <span>University Bus Fleet Schedule</span>
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                HITS runs 60+ GPS-tracked buses connecting over 40 key transit nodes throughout Chennai and adjoining districts.
              </p>

              <div className="space-y-2 text-xs">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-800">Morning Boarding Window</span>
                    <p className="text-[11px] text-slate-500">Pickups from starting terminals</p>
                  </div>
                  <span className="font-black text-blue-700 text-sm">6:30 AM – 7:45 AM</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-800">Campus Arrival at Padur</span>
                    <p className="text-[11px] text-slate-500">Main University Bus Bay</p>
                  </div>
                  <span className="font-black text-emerald-700 text-sm">8:15 AM</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-800">Regular Evening Departure</span>
                    <p className="text-[11px] text-slate-500">Departure after classes conclude</p>
                  </div>
                  <span className="font-black text-slate-900 text-sm">4:30 PM</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-800">Extended Library / Sports Bus</span>
                    <p className="text-[11px] text-slate-500">Special late service for students</p>
                  </div>
                  <span className="font-black text-amber-700 text-sm">5:30 PM</span>
                </div>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl p-5 space-y-4">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-700" />
                <span>Major Covered Routes & Public Buses</span>
              </h4>
              <p className="text-xs text-slate-600">
                Key pick-up sectors include:
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {['Tambaram & Chromepet', 'Guindy & Saidapet', 'Koyambedu (CMBT)', 'Chennai Central / Broadway', 'Adyar & Thiruvanmiyur', 'Velachery & Medavakkam', 'Anna Nagar & Porur', 'Avadi & Poonamallee'].map((route, i) => (
                  <div key={i} className="p-2 rounded bg-slate-50 border border-slate-200 font-medium text-slate-700">
                    • {route}
                  </div>
                ))}
              </div>

              <div className="p-3 bg-blue-50/70 rounded-lg border border-blue-100 text-xs text-slate-700">
                <span className="font-bold text-blue-900">MTC Public Bus Connection:</span>
                <p className="mt-0.5 text-[11px] text-slate-600">
                  Routes 102, 102X (Broadway - Kelambakkam), 19B (T. Nagar - Kelambakkam), 570 / 570AC (CMBT - Kelambakkam) stop directly at the HITS Padur entrance gate.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 4: HOSTEL CURFEW & OUTINGS */}
      {activeSection === 'hostel' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-2">
              <span className="text-xs text-slate-500 font-bold uppercase">Girls Residential Hostel</span>
              <div className="text-2xl font-black text-slate-900">7:30 PM In-Time</div>
              <p className="text-xs text-slate-600">
                Biometric check-in before 7:30 PM. Late permissions up to 9:30 PM for central library and project lab work via warden e-pass.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-2">
              <span className="text-xs text-slate-500 font-bold uppercase">Boys Residential Hostel</span>
              <div className="text-2xl font-black text-slate-900">8:30 PM In-Time</div>
              <p className="text-xs text-slate-600">
                Campus gates close at 8:30 PM. Automated SMS alert sent to registered parent mobile numbers upon late turnstile scan.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-5 bg-white space-y-2">
              <span className="text-xs text-slate-500 font-bold uppercase">Weekend Day Outings</span>
              <div className="text-2xl font-black text-emerald-700">9:00 AM – 7:00 PM</div>
              <p className="text-xs text-slate-600">
                Saturdays and Sundays permit day outings across Chennai with authorized digital warden approval and parent notification.
              </p>
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div>
              <span className="font-bold text-slate-800">24/7 Medical Care & Ambulance:</span>
              <p className="text-slate-600 mt-0.5">
                The on-campus Hindustan Health Centre operates 24 hours a day with resident doctors and a standby ambulance for immediate emergency response.
              </p>
            </div>
            <button
              onClick={() => onAskAI('What are the medical clinic facilities and emergency contacts inside HITS campus?')}
              className="px-3 py-1.5 bg-slate-900 text-white rounded-md font-semibold text-xs shrink-0 hover:bg-blue-700 transition-colors"
            >
              Medical Info
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
