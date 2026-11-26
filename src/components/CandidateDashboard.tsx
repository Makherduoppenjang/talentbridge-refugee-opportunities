import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Edit3,
  FileText,
  FolderKanban,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { calculateProfileCompletion, useApp } from '../context/AppContext';
import type { PortfolioProject, WorkExperience } from '../types';
import { WorkspaceShell } from './WorkspaceShell';

export function CandidateDashboard() {
  const {
    candidateProfile,
    saveCandidateProfile,
    verifications,
    applications,
    mentorshipRequests,
    setRoute,
    showToast,
  } = useApp();

  const [cvSummaryDraft, setCvSummaryDraft] = useState(candidateProfile?.cvSummary || '');
  const [newTechSkill, setNewTechSkill] = useState('');
  const [newSoftSkill, setNewSoftSkill] = useState('');

  const [showExpForm, setShowExpForm] = useState(false);
  const [expRole, setExpRole] = useState('');
  const [expOrg, setExpOrg] = useState('');
  const [expLocation, setExpLocation] = useState('');
  const [expPeriod, setExpPeriod] = useState('');
  const [expSummary, setExpSummary] = useState('');

  const [showProjForm, setShowProjForm] = useState(false);
  const [projTitle, setProjTitle] = useState('');
  const [projRole, setProjRole] = useState('');
  const [projTools, setProjTools] = useState('');
  const [projOutcome, setProjOutcome] = useState('');

  const completion = calculateProfileCompletion(candidateProfile, verifications);

  if (!candidateProfile) {
    return (
      <WorkspaceShell
        title="Candidate Dashboard"
        subtitle="Set up your TalentBridge profile to track skill verification, CV readiness, and matched job opportunities."
      >
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center max-w-2xl mx-auto">
          <h2 className="text-xl font-bold text-slate-900">Complete your registration first</h2>
          <p className="mt-2 text-sm text-slate-600">
            Add your education, professional field, and core skills to unlock personalized job matching and your portfolio workspace.
          </p>
          <button
            type="button"
            onClick={() => setRoute('register')}
            className="mt-6 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
          >
            Start Registration
          </button>
        </div>
      </WorkspaceShell>
    );
  }

  const candidateVerifications = verifications.filter((v) => v.candidateId === candidateProfile.uid);
  const candidateApplications = applications.filter((a) => a.candidateId === candidateProfile.uid);
  const candidateMentorships = mentorshipRequests.filter((m) => m.candidateId === candidateProfile.uid);

  const handleCvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('Please select a CV file smaller than 5 MB.', 'error');
      return;
    }

    let extractedText = cvSummaryDraft || candidateProfile.cvSummary;
    if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
      const text = await file.text();
      extractedText = text.slice(0, 2000);
      setCvSummaryDraft(extractedText);
    } else if (!extractedText) {
      extractedText = `Uploaded private CV document (${file.name}, ${Math.round(file.size / 1024)} KB).`;
      setCvSummaryDraft(extractedText);
    }

    await saveCandidateProfile({
      ...candidateProfile,
      cvFileName: file.name,
      cvSummary: extractedText,
    });
  };

  const handleSaveCvSummary = async () => {
    await saveCandidateProfile({
      ...candidateProfile,
      cvSummary: cvSummaryDraft.trim(),
    });
  };

  const handleAddTechSkill = async () => {
    const val = newTechSkill.trim();
    if (!val) return;
    if (!candidateProfile.skills.includes(val)) {
      await saveCandidateProfile({
        ...candidateProfile,
        skills: [...candidateProfile.skills, val].slice(0, 30),
      });
    }
    setNewTechSkill('');
  };

  const handleRemoveTechSkill = async (skill: string) => {
    await saveCandidateProfile({
      ...candidateProfile,
      skills: candidateProfile.skills.filter((s) => s !== skill),
    });
  };

  const handleAddSoftSkill = async () => {
    const val = newSoftSkill.trim();
    if (!val) return;
    if (!candidateProfile.softSkills.includes(val)) {
      await saveCandidateProfile({
        ...candidateProfile,
        softSkills: [...candidateProfile.softSkills, val].slice(0, 20),
      });
    }
    setNewSoftSkill('');
  };

  const handleRemoveSoftSkill = async (skill: string) => {
    await saveCandidateProfile({
      ...candidateProfile,
      softSkills: candidateProfile.softSkills.filter((s) => s !== skill),
    });
  };

  const handleAddExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!expRole.trim() || !expOrg.trim()) return;
    const item: WorkExperience = {
      id: `exp_${Date.now()}`,
      role: expRole.trim(),
      organization: expOrg.trim(),
      location: expLocation.trim() || 'Remote',
      period: expPeriod.trim() || '2024 – Present',
      summary: expSummary.trim(),
    };
    await saveCandidateProfile({
      ...candidateProfile,
      experiences: [item, ...candidateProfile.experiences].slice(0, 20),
    });
    setExpRole('');
    setExpOrg('');
    setExpLocation('');
    setExpPeriod('');
    setExpSummary('');
    setShowExpForm(false);
  };

  const handleDeleteExperience = async (id: string) => {
    await saveCandidateProfile({
      ...candidateProfile,
      experiences: candidateProfile.experiences.filter((x) => x.id !== id),
    });
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim() || !projOutcome.trim()) return;
    const item: PortfolioProject = {
      id: `proj_${Date.now()}`,
      title: projTitle.trim(),
      role: projRole.trim() || 'Contributor',
      tools: projTools.trim() || 'Core domain tools',
      outcome: projOutcome.trim(),
    };
    await saveCandidateProfile({
      ...candidateProfile,
      projects: [item, ...candidateProfile.projects].slice(0, 20),
    });
    setProjTitle('');
    setProjRole('');
    setProjTools('');
    setProjOutcome('');
    setShowProjForm(false);
  };

  const handleDeleteProject = async (id: string) => {
    await saveCandidateProfile({
      ...candidateProfile,
      projects: candidateProfile.projects.filter((p) => p.id !== id),
    });
  };

  return (
    <WorkspaceShell
      title="Candidate Dashboard"
      subtitle="Manage your private CV, qualifications, work experience, portfolio projects, and active applications."
    >
      {/* Top Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Profile Header Card */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="text-xs text-slate-500">
                  {candidateProfile.professionalField} · {candidateProfile.yearsExperience} yrs experience
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                  {candidateProfile.fullName}
                </h2>
                <div className="mt-1 text-xs text-slate-600">
                  Origin: {candidateProfile.countryOfOrigin} · Current Residence: {candidateProfile.currentCountry} · {candidateProfile.educationLevel}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRoute('register')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 shrink-0"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Profile</span>
              </button>
            </div>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
              {candidateProfile.bio || 'No professional bio added yet.'}
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-3 gap-4">
            <div>
              <div className="font-mono-num text-xl font-bold text-slate-900 tabular-nums">
                {candidateVerifications.filter((v) => v.status === 'Verified').length}/{candidateVerifications.length}
              </div>
              <div className="text-xs text-slate-500">Verified Records</div>
            </div>
            <div>
              <div className="font-mono-num text-xl font-bold text-slate-900 tabular-nums">
                {candidateApplications.length}
              </div>
              <div className="text-xs text-slate-500">Active Applications</div>
            </div>
            <div>
              <div className="font-mono-num text-xl font-bold text-slate-900 tabular-nums">
                {candidateMentorships.length}
              </div>
              <div className="text-xs text-slate-500">Mentor Connections</div>
            </div>
          </div>
        </div>

        {/* Profile Completion Card */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-900">Profile Completion</h3>
            <span className="font-mono-num text-xl font-bold text-blue-700 tabular-nums">
              {completion.percentage}%
            </span>
          </div>
          <div className="mt-3 w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-700 rounded-full transition-all duration-300"
              style={{ width: `${completion.percentage}%` }}
            />
          </div>
          <ul className="mt-4 space-y-2">
            {completion.steps.map((step) => (
              <li key={step.label} className="flex items-center gap-2 text-xs">
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 ${step.completed ? 'text-emerald-600' : 'text-slate-300'}`}
                />
                <span className={step.completed ? 'text-slate-800' : 'text-slate-500'}>
                  {step.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CV & Certificates Privacy Section */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-700" />
                <span>Private CV & Summary</span>
              </h3>
              <p className="mt-1 text-xs text-slate-500 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Stored privately for your profile and matched applications only.</span>
              </p>
            </div>
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 cursor-pointer shrink-0">
              <Upload className="w-3.5 h-3.5" />
              <span>Upload CV</span>
              <input
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleCvUpload}
                className="sr-only"
              />
            </label>
          </div>

          <div className="mt-4 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700">
            Active CV file:{' '}
            <span className="font-semibold text-slate-900">
              {candidateProfile.cvFileName || 'No file uploaded yet'}
            </span>
          </div>

          <div className="mt-4">
            <label htmlFor="cv-summary-text" className="block text-xs font-medium text-slate-700">
              CV Highlights / AI Assistant Context
            </label>
            <textarea
              id="cv-summary-text"
              rows={3}
              value={cvSummaryDraft}
              onChange={(e) => setCvSummaryDraft(e.target.value)}
              placeholder="Paste key CV highlights so AI Career Assistant and match scoring can tailor guidance..."
              className="mt-1.5 w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
            />
            <div className="mt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setRoute('assistant')}
                className="px-3 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-50 rounded-lg"
              >
                Improve CV with AI Assistant →
              </button>
              <button
                type="button"
                onClick={handleSaveCvSummary}
                className="px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
              >
                Save Summary
              </button>
            </div>
          </div>
        </section>

        {/* Certificates & Verification Summary */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                  <Award className="w-4 h-4 text-blue-700" />
                  <span>Certificates & Qualifications</span>
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Submit diplomas, licenses, or practical work evidence for structured verification.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRoute('verification')}
                className="px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 shrink-0"
              >
                + Submit Credential
              </button>
            </div>

            {candidateVerifications.length === 0 ? (
              <div className="mt-6 p-5 rounded-lg bg-slate-50 border border-slate-200 text-center text-xs text-slate-600">
                No certificates or assessments submitted yet. Start verification to build employer trust.
              </div>
            ) : (
              <div className="mt-4 divide-y divide-slate-100 border-t border-slate-100">
                {candidateVerifications.slice(0, 3).map((ver) => (
                  <div key={ver.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-900 truncate">{ver.title}</div>
                      <div className="text-xs text-slate-500 truncate">
                        {ver.category} · {ver.issuer}
                      </div>
                    </div>
                    <span
                      className={`text-xs font-semibold whitespace-nowrap shrink-0 ${
                        ver.status === 'Verified'
                          ? 'text-emerald-700'
                          : ver.status === 'Under Assessment'
                            ? 'text-blue-700'
                            : 'text-amber-700'
                      }`}
                    >
                      {ver.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setRoute('verification')}
            className="mt-4 w-full py-2 text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100"
          >
            Open Skills Verification Centre
          </button>
        </section>
      </div>

      {/* Technical & Soft Skills */}
      <section className="mt-6 bg-white border border-slate-200 rounded-xl p-6">
        <h3 className="text-base font-semibold text-slate-900">Technical & Soft Skills</h3>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="text-xs font-medium text-slate-600">Technical & Domain Skills</div>
            <div className="mt-2 flex gap-2">
              <input
                type="text"
                value={newTechSkill}
                onChange={(e) => setNewTechSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    void handleAddTechSkill();
                  }
                }}
                placeholder="Add technical skill..."
                className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
              />
              <button
                type="button"
                onClick={() => void handleAddTechSkill()}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
              >
                Add
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {candidateProfile.skills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => void handleRemoveTechSkill(skill)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-800 bg-slate-100 border border-slate-200 rounded-md hover:bg-red-50 hover:text-red-700"
                >
                  <span>{skill}</span>
                  <X className="w-3 h-3" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-medium text-slate-600">Soft & Leadership Skills</div>
            <div className="mt-2 flex gap-2">
              <input
                type="text"
                value={newSoftSkill}
                onChange={(e) => setNewSoftSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    void handleAddSoftSkill();
                  }
                }}
                placeholder="Add soft skill (e.g., Stakeholder Leadership)..."
                className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
              />
              <button
                type="button"
                onClick={() => void handleAddSoftSkill()}
                className="px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 border border-slate-300 rounded-lg hover:bg-slate-200"
              >
                Add
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {candidateProfile.softSkills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => void handleRemoveSoftSkill(skill)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-blue-800 bg-blue-50 border border-blue-200 rounded-md hover:bg-red-50 hover:text-red-700 hover:border-red-200"
                >
                  <span>{skill}</span>
                  <X className="w-3 h-3" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Work Experience & Portfolio Projects */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Work Experience */}
        <section className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-blue-700" />
              <span>Professional Experience</span>
            </h3>
            <button
              type="button"
              onClick={() => setShowExpForm((v) => !v)}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Experience</span>
            </button>
          </div>

          {showExpForm && (
            <form onSubmit={handleAddExperience} className="mt-4 p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={expRole}
                  onChange={(e) => setExpRole(e.target.value)}
                  placeholder="Role title *"
                  className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
                <input
                  type="text"
                  required
                  value={expOrg}
                  onChange={(e) => setExpOrg(e.target.value)}
                  placeholder="Organization *"
                  className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
                <input
                  type="text"
                  value={expLocation}
                  onChange={(e) => setExpLocation(e.target.value)}
                  placeholder="Location"
                  className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
                <input
                  type="text"
                  value={expPeriod}
                  onChange={(e) => setExpPeriod(e.target.value)}
                  placeholder="Period (e.g., 2021 – 2024)"
                  className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </div>
              <textarea
                rows={2}
                value={expSummary}
                onChange={(e) => setExpSummary(e.target.value)}
                placeholder="Key responsibilities and measurable outcomes..."
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowExpForm(false)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
                >
                  Save Role
                </button>
              </div>
            </form>
          )}

          <div className="mt-4 divide-y divide-slate-100">
            {candidateProfile.experiences.length === 0 ? (
              <p className="text-xs text-slate-500 py-4">No professional experience entries added yet.</p>
            ) : (
              candidateProfile.experiences.map((exp) => (
                <div key={exp.id} className="py-4 flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{exp.role}</div>
                    <div className="text-xs text-blue-700 font-medium">
                      {exp.organization} · {exp.location} · {exp.period}
                    </div>
                    {exp.summary && (
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{exp.summary}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDeleteExperience(exp.id)}
                    aria-label={`Remove ${exp.role}`}
                    className="p-1.5 text-slate-400 hover:text-red-600 rounded-md"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Portfolio Projects */}
        <section className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <FolderKanban className="w-4 h-4 text-blue-700" />
              <span>Portfolio Projects</span>
            </h3>
            <button
              type="button"
              onClick={() => setShowProjForm((v) => !v)}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Project</span>
            </button>
          </div>

          {showProjForm && (
            <form onSubmit={handleAddProject} className="mt-4 p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={projTitle}
                  onChange={(e) => setProjTitle(e.target.value)}
                  placeholder="Project title *"
                  className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
                <input
                  type="text"
                  value={projRole}
                  onChange={(e) => setProjRole(e.target.value)}
                  placeholder="Your role"
                  className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </div>
              <input
                type="text"
                value={projTools}
                onChange={(e) => setProjTools(e.target.value)}
                placeholder="Tools / technologies used"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
              />
              <textarea
                rows={2}
                required
                value={projOutcome}
                onChange={(e) => setProjOutcome(e.target.value)}
                placeholder="Problem solved & measurable outcome *"
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowProjForm(false)}
                  className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
                >
                  Save Project
                </button>
              </div>
            </form>
          )}

          <div className="mt-4 divide-y divide-slate-100">
            {candidateProfile.projects.length === 0 ? (
              <p className="text-xs text-slate-500 py-4">No portfolio projects added yet.</p>
            ) : (
              candidateProfile.projects.map((proj) => (
                <div key={proj.id} className="py-4 flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{proj.title}</div>
                    <div className="text-xs text-slate-500">
                      {proj.role} · {proj.tools}
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{proj.outcome}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDeleteProject(proj.id)}
                    aria-label={`Remove ${proj.title}`}
                    className="p-1.5 text-slate-400 hover:text-red-600 rounded-md"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </WorkspaceShell>
  );
}
