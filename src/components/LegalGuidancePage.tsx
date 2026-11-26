import { useMemo, useState } from 'react';
import { AlertTriangle, BookOpen, Globe, Landmark, Scale } from 'lucide-react';
import { LEGAL_COUNTRY_GUIDES } from '../data/seedData';
import type { LegalTopicGuide } from '../types';
import { WorkspaceShell } from './WorkspaceShell';

const ALL_TOPICS: ('All Topics' | LegalTopicGuide['topic'])[] = [
  'All Topics',
  'Work Authorization',
  'Refugee Employment Rights',
  'Employer Compliance',
  'Banking Access',
  'Digital Payment Systems',
  'Remote Employment',
  'Freelancing & Contracting',
];

export function LegalGuidancePage() {
  const [selectedCountry, setSelectedCountry] = useState(LEGAL_COUNTRY_GUIDES[0].country);
  const [selectedTopic, setSelectedTopic] = useState<'All Topics' | LegalTopicGuide['topic']>('All Topics');

  const countryGuide = useMemo(
    () => LEGAL_COUNTRY_GUIDES.find((g) => g.country === selectedCountry) || LEGAL_COUNTRY_GUIDES[0],
    [selectedCountry]
  );

  const visibleTopics = useMemo(() => {
    if (selectedTopic === 'All Topics') return countryGuide.topics;
    return countryGuide.topics.filter((t) => t.topic === selectedTopic);
  }, [countryGuide, selectedTopic]);

  return (
    <WorkspaceShell
      title="Legal & Financial Guidance Centre"
      subtitle="Country-organized educational resources on work authorization, employment rights, employer compliance, banking access, and remote contracting."
    >
      {/* Mandatory Educational Disclaimer */}
      <div className="mb-6 bg-amber-50 border border-amber-200 rounded-xl p-5 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-amber-950 leading-relaxed">
          <span className="font-semibold">Educational Information Disclaimer:</span>{' '}
          The materials in this resource centre are provided strictly for general educational awareness and orientation. They do{' '}
          <strong>not</strong> constitute legal, immigration, tax, or financial advice, and TalentBridge does not make automated legal eligibility determinations. Always verify your individual status with an accredited legal aid organization, labor office, or licensed advisor in your country of residence.
        </div>
      </div>

      {/* Country Selector */}
      <div className="mb-6 bg-white border border-slate-200 rounded-xl p-5">
        <div className="text-xs font-semibold text-slate-500 mb-3 flex items-center gap-1.5">
          <Globe className="w-3.5 h-3.5 text-blue-700" />
          <span>Select Country or Jurisdiction</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {LEGAL_COUNTRY_GUIDES.map((guide) => (
            <button
              key={guide.country}
              type="button"
              onClick={() => setSelectedCountry(guide.country)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap ${
                selectedCountry === guide.country
                  ? 'bg-blue-700 text-white border-blue-700 font-semibold'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {guide.country}
            </button>
          ))}
        </div>

        <div className="mt-5 pt-5 border-t border-slate-100">
          <div className="text-xs font-medium text-blue-700">{countryGuide.region}</div>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
            {countryGuide.country} — Work & Financial Access Overview
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 leading-relaxed max-w-3xl">
            {countryGuide.overview}
          </p>
        </div>

        {/* Topic Filter Pills (Interactive Filter Controls) */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
          {ALL_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setSelectedTopic(topic)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                selectedTopic === topic
                  ? 'bg-slate-900 text-white font-semibold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {/* Topic Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleTopics.map((item) => {
          const isFinancial =
            item.topic === 'Banking Access' ||
            item.topic === 'Digital Payment Systems' ||
            item.topic === 'Freelancing & Contracting';
          return (
            <section key={item.topic} className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                  {isFinancial ? (
                    <Landmark className="w-4 h-4" />
                  ) : (
                    <Scale className="w-4 h-4" />
                  )}
                  <span>{isFinancial ? 'Financial & Contracting Pathway' : 'Rights & Authorization Guidance'}</span>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">{item.topic}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                  {item.keyPoints.map((pt) => (
                    <li key={pt} className="text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-2">
                      <span className="text-blue-700 font-bold mt-0.5" aria-hidden="true">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 bg-slate-50 -mx-6 -mb-6 px-6 py-4 rounded-b-xl">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                  <BookOpen className="w-3.5 h-3.5 text-blue-700" />
                  <span>Reference: {item.officialResourceLabel}</span>
                </div>
                <p className="mt-0.5 text-xs text-slate-500">{item.officialResourceNote}</p>
              </div>
            </section>
          );
        })}
      </div>
    </WorkspaceShell>
  );
}
