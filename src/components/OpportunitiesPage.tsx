import React, { useMemo, useState } from 'react';
import { Briefcase, Calendar, CheckCircle2, MapPin, Search, Send, Sparkles } from 'lucide-react';
import { calculateOpportunityMatch, useApp } from '../context/AppContext';
import type { EmploymentType, Opportunity } from '../types';
import { WorkspaceShell } from './WorkspaceShell';

export function OpportunitiesPage() {
  const { opportunities, candidateProfile, applications, applyToOpportunity, setRoute } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [fieldFilter, setFieldFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState<'All' | EmploymentType>('All');
  const [sortByMatch, setSortByMatch] = useState(true);

  const [applyingOpp, setApplyingOpp] = useState<Opportunity | null>(null);
  const [coverNote, setCoverNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const uniqueFields = useMemo(
    () => ['All', ...Array.from(new Set(opportunities.map((o) => o.field)))],
    [opportunities]
  );

  const uniqueLocations = useMemo(
    () => ['All', ...Array.from(new Set(opportunities.map((o) => o.country)))],
    [opportunities]
  );

  const employmentTypes: ('All' | EmploymentType)[] = [
    'All',
    'Full-time',
    'Remote',
    'Internship',
    'Fellowship',
    'Volunteer',
    'Contract',
  ];

  const enrichedOpportunities = useMemo(() => {
    return opportunities
      .map((opp) => ({
        opp,
        match: calculateOpportunityMatch(opp, candidateProfile),
        applied: applications.some(
          (a) =>
            a.opportunityId === opp.id &&
            (!candidateProfile || a.candidateId === candidateProfile.uid)
        ),
      }))
      .filter(({ opp }) => {
        const q = searchQuery.trim().toLowerCase();
        const matchesQuery =
          !q ||
          opp.title.toLowerCase().includes(q) ||
          opp.organization.toLowerCase().includes(q) ||
          opp.requiredSkills.some((s) => s.toLowerCase().includes(q)) ||
          opp.description.toLowerCase().includes(q);
        const matchesField = fieldFilter === 'All' || opp.field === fieldFilter;
        const matchesLocation = locationFilter === 'All' || opp.country === locationFilter;
        const matchesType = typeFilter === 'All' || opp.employmentType === typeFilter;
        return matchesQuery && matchesField && matchesLocation && matchesType;
      })
      .sort((a, b) => (sortByMatch ? b.match.score - a.match.score : 0));
  }, [
    opportunities,
    candidateProfile,
    applications,
    searchQuery,
    fieldFilter,
    locationFilter,
    typeFilter,
    sortByMatch,
  ]);

  const handleOpenApply = (opp: Opportunity) => {
    setApplyingOpp(opp);
    setCoverNote(
      candidateProfile
        ? `Hello ${opp.organization} team, I am ${candidateProfile.fullName}, a ${candidateProfile.professionalField} professional with ${candidateProfile.yearsExperience} years of experience (${candidateProfile.skills.slice(0, 4).join(', ')}). I would welcome the opportunity to contribute to ${opp.title}.`
        : ''
    );
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyingOpp) return;
    setSubmitting(true);
    try {
      await applyToOpportunity(applyingOpp, coverNote.trim());
      setApplyingOpp(null);
      setCoverNote('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <WorkspaceShell
      title="Job & Opportunity Matching"
      subtitle="Search internships, remote roles, fellowships, volunteer engagements, and full-time jobs ranked by overlap with your skills."
    >
      {/* Sample Demonstration Disclosure */}
      <div className="mb-6 bg-blue-50 border border-blue-200 rounded-xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs sm:text-sm text-blue-950">
          <span className="font-semibold">Sample Demonstration Listings:</span>{' '}
          The opportunities below are realistic demonstration roles labeled as sample listings until connected to live employer recruitment feeds.
        </div>
        {candidateProfile && (
          <div className="text-xs font-medium text-blue-800 whitespace-nowrap shrink-0">
            Matching for: {candidateProfile.fullName}
          </div>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search job title, organization, or skill (e.g., React, SQL, BIM)..."
              className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by professional field"
              value={fieldFilter}
              onChange={(e) => setFieldFilter(e.target.value)}
              className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
            >
              {uniqueFields.map((f) => (
                <option key={f} value={f}>
                  {f === 'All' ? 'All Professional Fields' : f}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filter by country or location"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
            >
              {uniqueLocations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc === 'All' ? 'All Locations' : loc}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 flex items-center">
            <button
              type="button"
              onClick={() => setSortByMatch((prev) => !prev)}
              className={`w-full py-2.5 px-3 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                sortByMatch
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {sortByMatch ? 'Sorted: Best Match' : 'Sort: Default'}
            </button>
          </div>
        </div>

        {/* Interactive Employment Type Segmented Filter */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
          {employmentTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setTypeFilter(type)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                typeFilter === type
                  ? 'bg-blue-700 text-white font-semibold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Results List */}
      {enrichedOpportunities.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p className="text-sm font-medium text-slate-800">No opportunities match your current filters.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setFieldFilter('All');
              setLocationFilter('All');
              setTypeFilter('All');
            }}
            className="mt-4 px-4 py-2 text-xs font-semibold text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {enrichedOpportunities.map(({ opp, match, applied }) => (
            <article key={opp.id} className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span>{opp.employmentType}</span>
                      <span aria-hidden="true">·</span>
                      <span>{opp.field}</span>
                      {opp.isSampleListing && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-500">Sample Listing</span>
                        </>
                      )}
                    </div>
                    <h2 className="mt-1.5 text-lg font-semibold text-slate-900">{opp.title}</h2>
                    <div className="mt-0.5 text-sm font-medium text-blue-700">{opp.organization}</div>
                  </div>

                  {candidateProfile && (
                    <div className="text-right shrink-0">
                      <div className="font-mono-num text-lg font-bold text-blue-700 tabular-nums">
                        {match.score}%
                      </div>
                      <div className="text-[11px] text-slate-500">Skill Match</div>
                    </div>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {opp.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                    {opp.experienceRequired}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    Deadline: {opp.deadline}
                  </span>
                </div>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{opp.description}</p>

                <div className="mt-4 pt-3 border-t border-slate-100">
                  <div className="text-xs font-medium text-slate-700">
                    Required Skills:{' '}
                    <span className="font-normal text-slate-600">{opp.requiredSkills.join(' · ')}</span>
                  </div>
                  {candidateProfile && match.matchedSkills.length > 0 && (
                    <div className="mt-1 text-xs text-emerald-700">
                      Matched on your profile: {match.matchedSkills.join(', ')}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setRoute('assistant')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-700"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Tailor Cover Letter with AI</span>
                </button>

                {applied ? (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Applied</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleOpenApply(opp)}
                    className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors"
                  >
                    Apply Now
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Application Modal */}
      {applyingOpp && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6">
            <h2 id="apply-modal-title" className="text-lg font-bold text-slate-900">
              Apply: {applyingOpp.title}
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              {applyingOpp.organization} · {applyingOpp.location}
            </p>
            <form onSubmit={handleSubmitApplication} className="mt-4 space-y-4">
              <div>
                <label htmlFor="apply-cover-note" className="block text-sm font-medium text-slate-800">
                  Short Application Note
                </label>
                <textarea
                  id="apply-cover-note"
                  rows={5}
                  required
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  placeholder="Highlight your relevant experience, verification records, and readiness..."
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setApplyingOpp(null)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting...' : 'Submit Application'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </WorkspaceShell>
  );
}
