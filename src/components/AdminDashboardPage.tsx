import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Database,
  LogIn,
  Plus,
  Shield,
  Trash2,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PLATFORM_ACTIVITY_SERIES } from '../data/seedData';
import type { ApplicationStatus, EmploymentType, VerificationStatus } from '../types';
import { WorkspaceShell } from './WorkspaceShell';

export function AdminDashboardPage() {
  const {
    user,
    isRealAdmin,
    signInWithGoogle,
    allCandidates,
    verifications,
    updateVerificationStatus,
    opportunities,
    addOpportunity,
    deleteOpportunity,
    mentors,
    addMentor,
    applications,
    updateApplicationStatus,
    seedCloudDemoData,
  } = useApp();

  const [tab, setTab] = useState<'overview' | 'verifications' | 'candidates' | 'opportunities' | 'mentors'>('overview');
  const [reviewerNoteDrafts, setReviewerNoteDrafts] = useState<Record<string, string>>({});
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);

  // Add Opportunity form state
  const [oppTitle, setOppTitle] = useState('');
  const [oppOrg, setOppOrg] = useState('');
  const [oppLocation, setOppLocation] = useState('');
  const [oppCountry, setOppCountry] = useState('Germany');
  const [oppField, setOppField] = useState('Software Engineering');
  const [oppType, setOppType] = useState<EmploymentType>('Full-time');
  const [oppExp, setOppExp] = useState('2+ years');
  const [oppSkills, setOppSkills] = useState('TypeScript, React, SQL');
  const [oppDeadline, setOppDeadline] = useState('2027-01-30');
  const [oppDesc, setOppDesc] = useState('');

  // Add Mentor form state
  const [mentorName, setMentorName] = useState('');
  const [mentorRole, setMentorRole] = useState('');
  const [mentorOrg, setMentorOrg] = useState('');
  const [mentorSector, setMentorSector] = useState('Technology');
  const [mentorCountry, setMentorCountry] = useState('Germany');
  const [mentorLanguages, setMentorLanguages] = useState('English, Arabic');
  const [mentorExpertise, setMentorExpertise] = useState('CV Review, Hiring Readiness');
  const [mentorBio, setMentorBio] = useState('');

  const verificationStats = useMemo(() => {
    const counts: Record<VerificationStatus, number> = {
      'Not Submitted': 0,
      'Pending Review': 0,
      'Under Assessment': 0,
      Verified: 0,
    };
    for (const v of verifications) {
      counts[v.status] = (counts[v.status] || 0) + 1;
    }
    return counts;
  }, [verifications]);

  const placedCount = applications.filter((a) => a.status === 'Placed').length;
  const maxBarValue = Math.max(
    ...PLATFORM_ACTIVITY_SERIES.map((d) => Math.max(d.registrations, d.verifications, d.placements))
  );

  const handleCreateOpportunity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!oppTitle.trim() || !oppOrg.trim() || !oppDesc.trim()) return;
    await addOpportunity({
      title: oppTitle.trim(),
      organization: oppOrg.trim(),
      location: oppLocation.trim() || oppCountry,
      country: oppCountry.trim(),
      field: oppField.trim(),
      employmentType: oppType,
      experienceRequired: oppExp.trim(),
      requiredSkills: oppSkills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 15),
      deadline: oppDeadline,
      description: oppDesc.trim(),
      isSampleListing: true,
    });
    setOppTitle('');
    setOppOrg('');
    setOppDesc('');
  };

  const handleCreateMentor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mentorName.trim() || !mentorRole.trim() || !mentorBio.trim()) return;
    await addMentor({
      name: mentorName.trim(),
      role: mentorRole.trim(),
      organization: mentorOrg.trim() || 'Partner Organization',
      sector: mentorSector.trim(),
      country: mentorCountry.trim(),
      languages: mentorLanguages
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      expertise: mentorExpertise
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      bio: mentorBio.trim(),
      availability: '2 sessions / month',
    });
    setMentorName('');
    setMentorRole('');
    setMentorOrg('');
    setMentorBio('');
  };

  return (
    <WorkspaceShell
      title="Administrator Dashboard"
      subtitle="Review qualifications, manage verification workflows, publish opportunities, coordinate mentors, and monitor employment outcomes."
    >
      {/* Role Access & Security Notice */}
      <div className="mb-6 bg-white border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Shield className={`w-5 h-5 shrink-0 mt-0.5 ${isRealAdmin ? 'text-emerald-600' : 'text-blue-700'}`} />
          <div className="text-xs sm:text-sm text-slate-700">
            {isRealAdmin ? (
              <>
                <span className="font-semibold text-slate-900">Verified Administrator Session ({user?.email}):</span>{' '}
                Live Firestore rules allow full verification approvals, opportunity publishing, and candidate review.
              </>
            ) : (
              <>
                <span className="font-semibold text-slate-900">Demo Admin Sandbox Mode:</span>{' '}
                All admin controls below are interactive for demonstration. Live Firestore database writes require signing in with the provisioned administrator Google account.
              </>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {isRealAdmin ? (
            <button
              type="button"
              onClick={() => void seedCloudDemoData()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 whitespace-nowrap"
            >
              <Database className="w-3.5 h-3.5" />
              <span>Seed Cloud Sample Data</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={signInWithGoogle}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 whitespace-nowrap"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Admin Sign In</span>
            </button>
          )}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="mb-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs font-medium text-slate-500">Registered Candidates</div>
          <div className="mt-1 font-mono-num text-2xl font-bold text-slate-900 tabular-nums">
            {allCandidates.length}
          </div>
          <div className="mt-1 text-xs text-slate-500">Active talent profiles</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs font-medium text-slate-500">Pending Verifications</div>
          <div className="mt-1 font-mono-num text-2xl font-bold text-amber-700 tabular-nums">
            {verificationStats['Pending Review'] + verificationStats['Under Assessment']}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            {verificationStats.Verified} verified total
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs font-medium text-slate-500">Active Opportunities</div>
          <div className="mt-1 font-mono-num text-2xl font-bold text-blue-700 tabular-nums">
            {opportunities.length}
          </div>
          <div className="mt-1 text-xs text-slate-500">{mentors.length} registered mentors</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs font-medium text-slate-500">Applications & Placements</div>
          <div className="mt-1 font-mono-num text-2xl font-bold text-emerald-700 tabular-nums">
            {applications.length} / {placedCount}
          </div>
          <div className="mt-1 text-xs text-slate-500">Tracked employment connections</div>
        </div>
      </div>

      {/* Segmented Navigation */}
      <div className="mb-6 inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
        {[
          { id: 'overview', label: 'Analytics & Placements' },
          { id: 'verifications', label: `Verification Queue (${verifications.length})` },
          { id: 'candidates', label: `Candidates (${allCandidates.length})` },
          { id: 'opportunities', label: `Opportunities (${opportunities.length})` },
          { id: 'mentors', label: `Mentors (${mentors.length})` },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id as typeof tab)}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              tab === item.id ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Monthly Platform Activity Chart */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-blue-700" />
                    <span>Platform Activity & Employment Connections (6 Months)</span>
                  </h2>
                  <p className="text-xs text-slate-500">
                    Monthly candidate registrations, skill verifications, and confirmed placements.
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-blue-700 inline-block" /> Registrations
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-sky-400 inline-block" /> Verifications
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600 inline-block" /> Placements
                  </span>
                </div>
              </div>

              <div className="h-60 flex items-end justify-between gap-3 pt-6 pb-2 px-2 border-b border-slate-200">
                {PLATFORM_ACTIVITY_SERIES.map((d, idx) => {
                  const regH = Math.round((d.registrations / maxBarValue) * 170);
                  const verH = Math.round((d.verifications / maxBarValue) * 170);
                  const plcH = Math.max(10, Math.round((d.placements / maxBarValue) * 170));
                  return (
                    <div
                      key={d.month}
                      onMouseEnter={() => setHoveredMonth(idx)}
                      onMouseLeave={() => setHoveredMonth(null)}
                      className="flex-1 flex flex-col items-center gap-2 relative"
                    >
                      {hoveredMonth === idx && (
                        <div className="absolute -top-6 bg-slate-900 text-white text-[10px] font-mono-num px-2 py-1 rounded-md whitespace-nowrap z-10 tabular-nums">
                          {d.month}: {d.registrations} reg · {d.verifications} ver · {d.placements} placed
                        </div>
                      )}
                      <div className="flex items-end gap-1 h-[175px]">
                        <div
                          className="w-3 sm:w-4 bg-blue-700 rounded-t-xs transition-all"
                          style={{ height: `${regH}px` }}
                          title={`Registrations: ${d.registrations}`}
                        />
                        <div
                          className="w-3 sm:w-4 bg-sky-400 rounded-t-xs transition-all"
                          style={{ height: `${verH}px` }}
                          title={`Verifications: ${d.verifications}`}
                        />
                        <div
                          className="w-3 sm:w-4 bg-emerald-600 rounded-t-xs transition-all"
                          style={{ height: `${plcH}px` }}
                          title={`Placements: ${d.placements}`}
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-600">{d.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Verification Pipeline Breakdown */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6">
              <h2 className="text-base font-semibold text-slate-900">Verification Status Distribution</h2>
              <p className="text-xs text-slate-500">Live distribution across all credential submissions.</p>

              <div className="mt-5 space-y-4">
                {(
                  [
                    { label: 'Verified', count: verificationStats.Verified, color: 'bg-emerald-600' },
                    { label: 'Under Assessment', count: verificationStats['Under Assessment'], color: 'bg-blue-700' },
                    { label: 'Pending Review', count: verificationStats['Pending Review'], color: 'bg-amber-500' },
                    { label: 'Not Submitted', count: verificationStats['Not Submitted'], color: 'bg-slate-400' },
                  ] as const
                ).map((row) => {
                  const pct = verifications.length > 0 ? Math.round((row.count / verifications.length) * 100) : 0;
                  return (
                    <div key={row.label}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-medium text-slate-800">{row.label}</span>
                        <span className="font-mono-num text-slate-600 tabular-nums">
                          {row.count} ({pct}%)
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full ${row.color} rounded-full`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Employment Connections Table */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-base font-semibold text-slate-900">Employment Connections & Application Outcomes</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <th className="py-3 px-4">Candidate</th>
                    <th className="py-3 px-4">Opportunity</th>
                    <th className="py-3 px-4">Organization</th>
                    <th className="py-3 px-4">Stage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {applications.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-6 px-4 text-center text-xs text-slate-500">
                        No applications tracked yet.
                      </td>
                    </tr>
                  ) : (
                    applications.map((app) => (
                      <tr key={app.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-medium text-slate-900">{app.candidateName}</td>
                        <td className="py-3 px-4 text-slate-700">{app.opportunityTitle}</td>
                        <td className="py-3 px-4 text-slate-600">{app.organization}</td>
                        <td className="py-3 px-4">
                          <select
                            aria-label={`Update status for ${app.candidateName}`}
                            value={app.status}
                            onChange={(e) =>
                              void updateApplicationStatus(app.id, e.target.value as ApplicationStatus)
                            }
                            className="px-2.5 py-1 text-xs font-medium bg-white border border-slate-300 rounded-md"
                          >
                            <option value="Submitted">Submitted</option>
                            <option value="Shortlisted">Shortlisted</option>
                            <option value="Interviewing">Interviewing</option>
                            <option value="Placed">Placed</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === 'verifications' && (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {verifications.map((ver) => (
            <div key={ver.id} className="p-6 space-y-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-500">
                    {ver.candidateName} · {ver.category} · {ver.issuer}
                  </div>
                  <h3 className="mt-1 text-base font-semibold text-slate-900">{ver.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{ver.evidenceSummary}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {(['Pending Review', 'Under Assessment', 'Verified'] as VerificationStatus[]).map(
                    (nextStatus) => (
                      <button
                        key={nextStatus}
                        type="button"
                        onClick={() =>
                          void updateVerificationStatus(
                            ver.id,
                            nextStatus,
                            reviewerNoteDrafts[ver.id] ??
                              ver.reviewerNotes ??
                              `Reviewed and marked as ${nextStatus}.`
                          )
                        }
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                          ver.status === nextStatus
                            ? 'bg-blue-700 text-white border-blue-700'
                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {nextStatus === 'Verified' ? (
                          <span className="inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Mark Verified</span>
                          </span>
                        ) : (
                          nextStatus
                        )}
                      </button>
                    )
                  )}
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <input
                  type="text"
                  value={reviewerNoteDrafts[ver.id] ?? ver.reviewerNotes ?? ''}
                  onChange={(e) =>
                    setReviewerNoteDrafts((prev) => ({ ...prev, [ver.id]: e.target.value }))
                  }
                  placeholder="Optional reviewer note (saved when status button is clicked)..."
                  className="flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded-lg"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'candidates' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">Candidate Name</th>
                  <th className="py-3 px-4">Professional Field</th>
                  <th className="py-3 px-4">Origin → Residence</th>
                  <th className="py-3 px-4 text-right">Experience</th>
                  <th className="py-3 px-4">Core Skills</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {allCandidates.map((cand) => (
                  <tr key={cand.uid} className="hover:bg-slate-50">
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900">{cand.fullName}</div>
                      <div className="text-xs text-slate-500">{cand.educationLevel}</div>
                    </td>
                    <td className="py-3 px-4 text-slate-700">{cand.professionalField}</td>
                    <td className="py-3 px-4 text-slate-600">
                      {cand.countryOfOrigin} → {cand.currentCountry}
                    </td>
                    <td className="py-3 px-4 text-right font-mono-num tabular-nums text-slate-700">
                      {cand.yearsExperience} yrs
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600">
                      {cand.skills.slice(0, 4).join(' · ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'opportunities' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleCreateOpportunity} className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Plus className="w-4 h-4 text-blue-700" />
              <span>Add Job / Fellowship Opportunity</span>
            </h2>
            <input
              type="text"
              required
              value={oppTitle}
              onChange={(e) => setOppTitle(e.target.value)}
              placeholder="Job Title *"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              required
              value={oppOrg}
              onChange={(e) => setOppOrg(e.target.value)}
              placeholder="Organization *"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={oppLocation}
                onChange={(e) => setOppLocation(e.target.value)}
                placeholder="City / Remote"
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                value={oppCountry}
                onChange={(e) => setOppCountry(e.target.value)}
                placeholder="Country"
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select
                value={oppType}
                onChange={(e) => setOppType(e.target.value as EmploymentType)}
                className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
              >
                <option value="Full-time">Full-time</option>
                <option value="Remote">Remote</option>
                <option value="Internship">Internship</option>
                <option value="Fellowship">Fellowship</option>
                <option value="Volunteer">Volunteer</option>
                <option value="Contract">Contract</option>
              </select>
              <input
                type="text"
                value={oppField}
                onChange={(e) => setOppField(e.target.value)}
                placeholder="Professional Field"
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={oppExp}
                onChange={(e) => setOppExp(e.target.value)}
                placeholder="Experience (e.g., 2+ yrs)"
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="date"
                value={oppDeadline}
                onChange={(e) => setOppDeadline(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <input
              type="text"
              value={oppSkills}
              onChange={(e) => setOppSkills(e.target.value)}
              placeholder="Required skills (comma separated)"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
            <textarea
              rows={3}
              required
              value={oppDesc}
              onChange={(e) => setOppDesc(e.target.value)}
              placeholder="Role description & sponsorship/onboarding notes *"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
            <button
              type="submit"
              className="w-full py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
            >
              Publish Opportunity
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            {opportunities.map((opp) => (
              <div key={opp.id} className="p-5 flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-500">
                    {opp.employmentType} · {opp.location} · Deadline {opp.deadline}
                  </div>
                  <h3 className="mt-1 text-sm font-semibold text-slate-900">{opp.title}</h3>
                  <div className="text-xs text-blue-700">{opp.organization}</div>
                </div>
                <button
                  type="button"
                  onClick={() => void deleteOpportunity(opp.id)}
                  aria-label={`Delete ${opp.title}`}
                  className="p-2 text-slate-400 hover:text-red-600 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'mentors' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleCreateMentor} className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-700" />
              <span>Register New Industry Mentor</span>
            </h2>
            <input
              type="text"
              required
              value={mentorName}
              onChange={(e) => setMentorName(e.target.value)}
              placeholder="Mentor Full Name *"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={mentorRole}
                onChange={(e) => setMentorRole(e.target.value)}
                placeholder="Role / Title *"
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                value={mentorOrg}
                onChange={(e) => setMentorOrg(e.target.value)}
                placeholder="Organization"
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={mentorSector}
                onChange={(e) => setMentorSector(e.target.value)}
                placeholder="Sector (e.g., Healthcare)"
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                value={mentorCountry}
                onChange={(e) => setMentorCountry(e.target.value)}
                placeholder="Country"
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
            </div>
            <input
              type="text"
              value={mentorLanguages}
              onChange={(e) => setMentorLanguages(e.target.value)}
              placeholder="Languages (comma separated)"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
            <input
              type="text"
              value={mentorExpertise}
              onChange={(e) => setMentorExpertise(e.target.value)}
              placeholder="Areas of expertise (comma separated)"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
            <textarea
              rows={3}
              required
              value={mentorBio}
              onChange={(e) => setMentorBio(e.target.value)}
              placeholder="Mentor biography *"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            />
            <button
              type="submit"
              className="w-full py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
            >
              Add Mentor to Directory
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            {mentors.map((m) => (
              <div key={m.id} className="p-5 flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-500">
                    {m.sector} · {m.country} · {m.languages.join(', ')}
                  </div>
                  <h3 className="mt-1 text-sm font-semibold text-slate-900">
                    {m.name} — {m.role}
                  </h3>
                  <div className="text-xs text-blue-700">{m.organization}</div>
                </div>
                <span className="text-xs text-slate-500 whitespace-nowrap">{m.availability}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </WorkspaceShell>
  );
}
