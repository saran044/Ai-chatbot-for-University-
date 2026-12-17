import React from 'react';
import { PageType } from '../types';
import { HITSLogo } from './HITSLogo';
import { GraduationCap, Phone, Mail, MapPin, ExternalLink, ShieldCheck, Sparkles, Smartphone, Laptop, RefreshCw } from 'lucide-react';

interface FooterProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
  onOpenArchitecture?: () => void;
  onOpenAndroidAppModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ currentPage, onNavigate, onOpenArchitecture, onOpenAndroidAppModal }) => {
  const isGlass = currentPage === 'home';

  return (
    <footer
      className={`border-t transition-colors ${
        isGlass
          ? 'bg-slate-950/80 backdrop-blur-2xl border-white/10 text-slate-300'
          : 'bg-slate-900 border-slate-800 text-slate-300'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Col 1: About HITS */}
          <div className="space-y-4">
            <HITSLogo size="md" variant="full" theme="dark" />
            <p className="text-xs text-slate-400 leading-relaxed">
              Deemed-to-be-University (Category-1) established in 1985, accredited with NAAC ‘A+’ Grade. Providing global standard education in engineering, aviation, architecture, management, and law.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Real-Time Synced with hindustanuniv.ac.in</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-200 mb-4">
              Website Pages (3 Styles)
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-cyan-400 transition-colors flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>Home: Admissions & Campus Portal</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('admissions')}
                  className="hover:text-blue-400 transition-colors flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  <span>Admissions: Fees, Criteria & Calendar</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('assistant')}
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-300" />
                  <span>Official Admission AI Assistant</span>
                </button>
              </li>
              {onOpenAndroidAppModal && (
                <li className="pt-1">
                  <button
                    onClick={onOpenAndroidAppModal}
                    className="text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1.5 font-bold"
                  >
                    <Laptop className="w-3.5 h-3.5" />
                    <span>🖥️ 📱 PC Laptop & Mobile App Hub</span>
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Col 3: Academic Programs */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-200 mb-4">
              Featured Disciplines
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>B.Tech Computing & AI / Data Science</li>
              <li>B.Tech Aeronautical & Aerospace</li>
              <li>Hindustan School of Architecture (B.Arch)</li>
              <li>School of Management (BBA & MBA)</li>
              <li>School of Law (5-Yr Integrated Law)</li>
              <li>BCA, B.Sc Aviation & Aircraft Maintenance</li>
            </ul>
          </div>

          {/* Col 4: Official Contact */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-200 mb-4">
              Central Admissions Desk
            </h4>
            <div className="flex items-start gap-2 text-xs text-slate-400">
              <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <span>Rajiv Gandhi Salai (OMR), Padur, Kelambakkam, Chennai - 603103</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Toll Free: 1800 425 44 38</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>admission@hindustanuniv.ac.in</span>
            </div>
            <a
              href="https://hindustanuniv.ac.in"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 font-medium pt-1"
            >
              <span>Visit Official HITS Website</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Bottom Bar & Accuracy Disclaimer */}
        <div className="pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} Hindustan Institute of Technology and Science (HITS). College Project Demo by CSE Department.
          </p>
          <div className="bg-slate-800/60 rounded-md px-3 py-1 text-[11px] text-slate-400 border border-slate-700/50 max-w-xl text-center md:text-right">
            <span>Accuracy Notice: Demo Knowledge Base. Official fee schedules & deadlines subject to HITS circulars.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
