import { Globe, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Footer() {
  const { setRoute } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="font-display text-lg font-bold text-white tracking-tight">
              TalentBridge
            </div>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Unlocking Displaced Talent, Connecting Skills to Opportunities.
            </p>
            <p className="mt-4 text-sm font-semibold text-blue-300">
              Talent Has No Borders. Opportunity Should Have No Barriers.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Platform Modules</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <button type="button" onClick={() => setRoute('dashboard')} className="hover:text-white transition-colors">
                  Candidate Dashboard
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setRoute('verification')} className="hover:text-white transition-colors">
                  Skills Verification
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setRoute('opportunities')} className="hover:text-white transition-colors">
                  Job & Opportunity Matching
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setRoute('mentorship')} className="hover:text-white transition-colors">
                  Mentorship & Networks
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Guidance & Operations</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <button type="button" onClick={() => setRoute('legal')} className="hover:text-white transition-colors">
                  Legal & Financial Centre
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setRoute('assistant')} className="hover:text-white transition-colors">
                  AI Career Assistant
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setRoute('register')} className="hover:text-white transition-colors">
                  Refugee Talent Registration
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setRoute('admin')} className="hover:text-white transition-colors">
                  Administrator Console
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Contact & Coordination</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="mailto:partnerships@talentbridge.org" className="hover:text-white transition-colors">
                  partnerships@talentbridge.org
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Geneva · Berlin · Nairobi · Toronto</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Supporting UN SDGs 4, 8, 10, 16 & 17</span>
              </li>
            </ul>
            <div className="mt-4 flex items-center gap-4 text-xs text-slate-400">
              <a href="#sdg-alignment" onClick={() => setRoute('home')} className="hover:text-white transition-colors">
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <a href="#sdg-alignment" onClick={() => setRoute('home')} className="hover:text-white transition-colors">
                GitHub
              </a>
              <span aria-hidden="true">·</span>
              <a href="#sdg-alignment" onClick={() => setRoute('home')} className="hover:text-white transition-colors">
                X / Press
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
            <span>
              Candidate PII and uploaded credentials remain private to the owner and authorized verification reviewers.
            </span>
          </div>
          <span>© 2026 TalentBridge Humanitarian Employment Initiative</span>
        </div>
      </div>
    </footer>
  );
}
