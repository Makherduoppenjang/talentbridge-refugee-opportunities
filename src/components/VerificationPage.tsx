import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileCheck2,
  Info,
  Upload,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SKILL_ASSESSMENTS } from '../data/seedData';
import type { SkillAssessment, VerificationCategory, VerificationStatus } from '../types';
import { WorkspaceShell } from './WorkspaceShell';

export function VerificationPage() {
  const { candidateProfile, verifications, submitVerification, showToast } = useApp();

  const [tab, setTab] = useState<'submit' | 'assessments' | 'tracker'>('tracker');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<VerificationCategory>('Certificate');
  const [issuer, setIssuer] = useState('');
  const [evidenceSummary, setEvidenceSummary] = useState('');
  const [documentName, setDocumentName] = useState('');
  const [submitMode, setSubmitMode] = useState<'Pending Review' | 'Not Submitted'>('Pending Review');

  const [activeAssessment, setActiveAssessment] = useState<SkillAssessment | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [assessmentResult, setAssessmentResult] = useState<{ score: number; passed: boolean } | null>(null);

  const myVerifications = candidateProfile
    ? verifications.filter((v) => v.candidateId === candidateProfile.uid)
    : verifications;

  const selfDeclaredCount = candidateProfile?.skills.length ?? 0;
  const submittedEvidenceCount = myVerifications.filter((v) => v.status !== 'Not Submitted').length;
  const verifiedCount = myVerifications.filter((v) => v.status === 'Verified').length;

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast('Please select a supporting file smaller than 5 MB.', 'error');
      return;
    }
    setDocumentName(file.name);
  };

  const handleSubmission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !issuer.trim() || !evidenceSummary.trim()) {
      showToast('Please complete title, issuing organization, and evidence summary.', 'error');
      return;
    }

    await submitVerification({
      title: title.trim(),
      category,
      issuer: issuer.trim(),
      evidenceSummary: evidenceSummary.trim(),
      documentName: documentName || undefined,
      status: submitMode,
    });

    setTitle('');
    setIssuer('');
    setEvidenceSummary('');
    setDocumentName('');
    setTab('tracker');
  };

  const handleFinishAssessment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAssessment) return;

    let correct = 0;
    for (const q of activeAssessment.questions) {
      if (answers[q.id] === q.correctIndex) {
        correct += 1;
      }
    }
    const score = Math.round((correct / activeAssessment.questions.length) * 100);
    const passed = score >= 65;
    setAssessmentResult({ score, passed });

    await submitVerification({
      title: `${activeAssessment.title} (Assessment)`,
      category: 'Skills Assessment',
      issuer: 'TalentBridge Technical Assessment Lab',
      evidenceSummary: `Completed ${activeAssessment.questions.length}-question competency evaluation (${correct}/${activeAssessment.questions.length} correct, score ${score}%).`,
      assessmentScore: score,
      status: 'Pending Review',
    });
  };

  const renderStatusLabel = (status: VerificationStatus) => {
    switch (status) {
      case 'Verified':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="w-4 h-4" />
            <span>Verified</span>
          </span>
        );
      case 'Under Assessment':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <ClipboardCheck className="w-4 h-4" />
            <span>Under Assessment</span>
          </span>
        );
      case 'Pending Review':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
            <Clock className="w-4 h-4" />
            <span>Pending Review</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <AlertCircle className="w-4 h-4" />
            <span>Not Submitted</span>
          </span>
        );
    }
  };

  return (
    <WorkspaceShell
      title="Skills Verification System"
      subtitle="Build credible proof of your capabilities through certificates, practical work evidence, and structured skills assessments."
    >
      {/* Important Transparency Notice */}
      <div className="mb-6 bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-3">
        <Info className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          <span className="font-semibold text-slate-900">Credential Transparency Standard:</span>{' '}
          TalentBridge clearly distinguishes <strong>Self-Declared Skills</strong>,{' '}
          <strong>Submitted Evidence</strong>, and <strong>Independently Verified Qualifications</strong>. Platform verification confirms submitted documentation or assessment results for employer visibility and does not automatically grant official statutory recognition by national licensing authorities.
        </div>
      </div>

      {/* 3-Tier Distinction Strip */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs font-medium text-slate-500">Tier 1 · Candidate Reported</div>
          <div className="mt-1 font-mono-num text-2xl font-bold text-slate-900 tabular-nums">
            {selfDeclaredCount}
          </div>
          <div className="mt-0.5 text-sm font-semibold text-slate-800">Self-Declared Skills</div>
          <p className="mt-1 text-xs text-slate-500">Skills listed directly on your profile prior to evidence review.</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs font-medium text-slate-500">Tier 2 · Candidate Uploaded</div>
          <div className="mt-1 font-mono-num text-2xl font-bold text-blue-700 tabular-nums">
            {submittedEvidenceCount}
          </div>
          <div className="mt-0.5 text-sm font-semibold text-slate-800">Submitted Evidence Records</div>
          <p className="mt-1 text-xs text-slate-500">Diplomas, employer letters, portfolios, and completed quizzes.</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs font-medium text-slate-500">Tier 3 · Reviewer Confirmed</div>
          <div className="mt-1 font-mono-num text-2xl font-bold text-emerald-700 tabular-nums">
            {verifiedCount}
          </div>
          <div className="mt-0.5 text-sm font-semibold text-slate-800">Independently Verified</div>
          <p className="mt-1 text-xs text-slate-500">Audited by verification reviewers or accredited evaluation partners.</p>
        </div>
      </div>

      {/* Segmented Tabs */}
      <div className="mb-6 inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
        <button
          type="button"
          onClick={() => setTab('tracker')}
          className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
            tab === 'tracker' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Verification Progress ({myVerifications.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('submit')}
          className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
            tab === 'submit' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Submit Certificate / Evidence
        </button>
        <button
          type="button"
          onClick={() => setTab('assessments')}
          className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
            tab === 'assessments' ? 'bg-white text-slate-900 shadow-xs font-semibold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Complete Skills Assessments
        </button>
      </div>

      {tab === 'tracker' && (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Verification Submissions & Status</h2>
              <p className="text-xs text-slate-500">
                Statuses progress across Not Submitted → Pending Review → Under Assessment → Verified.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setTab('submit')}
              className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
            >
              + New Submission
            </button>
          </div>

          {myVerifications.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-600">
              No verification items submitted yet. Submit a certificate, practical work evidence, or take an assessment.
            </div>
          ) : (
            <div className="divide-y divide-slate-200">
              {myVerifications.map((item) => (
                <div key={item.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.issuer}</span>
                      {item.documentName && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-700 font-medium">Private File: {item.documentName}</span>
                        </>
                      )}
                      {typeof item.assessmentScore === 'number' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-num font-semibold text-blue-700 tabular-nums">
                            Score: {item.assessmentScore}%
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.evidenceSummary}</p>
                    {item.reviewerNotes && (
                      <div className="mt-2 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                        <span className="font-semibold">Reviewer Note:</span> {item.reviewerNotes}
                      </div>
                    )}
                  </div>
                  <div className="shrink-0 flex items-center gap-3">
                    {renderStatusLabel(item.status)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'submit' && (
        <form onSubmit={handleSubmission} className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5 max-w-3xl">
          <h2 className="text-lg font-semibold text-slate-900">Submit Qualification or Practical Evidence</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="ver-category" className="block text-sm font-medium text-slate-800">
                Verification Pathway
              </label>
              <select
                id="ver-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as VerificationCategory)}
                className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
              >
                <option value="Certificate">Certificate / Academic Diploma</option>
                <option value="Practical Evidence">Evidence of Practical Experience</option>
                <option value="Qualification Review">Qualification Equivalency Review</option>
              </select>
            </div>

            <div>
              <label htmlFor="ver-mode" className="block text-sm font-medium text-slate-800">
                Submission Action
              </label>
              <select
                id="ver-mode"
                value={submitMode}
                onChange={(e) => setSubmitMode(e.target.value as 'Pending Review' | 'Not Submitted')}
                className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
              >
                <option value="Pending Review">Submit for Review Now (Pending Review)</option>
                <option value="Not Submitted">Save as Draft (Not Submitted)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="ver-title" className="block text-sm font-medium text-slate-800">
              Qualification or Evidence Title <span className="text-red-600">*</span>
            </label>
            <input
              id="ver-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., B.Sc. Electrical Engineering Diploma or Structural Bridge Portfolio"
              className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
            />
          </div>

          <div>
            <label htmlFor="ver-issuer" className="block text-sm font-medium text-slate-800">
              Issuing Institution, Employer, or Reference <span className="text-red-600">*</span>
            </label>
            <input
              id="ver-issuer"
              type="text"
              required
              value={issuer}
              onChange={(e) => setIssuer(e.target.value)}
              placeholder="e.g., University of Aleppo / Former Engineering Director"
              className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
            />
          </div>

          <div>
            <label htmlFor="ver-summary" className="block text-sm font-medium text-slate-800">
              Evidence Description & Context <span className="text-red-600">*</span>
            </label>
            <textarea
              id="ver-summary"
              rows={4}
              required
              value={evidenceSummary}
              onChange={(e) => setEvidenceSummary(e.target.value)}
              placeholder="Describe coursework, technical standards applied, employer reference contact, or portfolio deliverables."
              className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
            />
          </div>

          <div>
            <span className="block text-sm font-medium text-slate-800">
              Supporting Document (Private Upload)
            </span>
            <div className="mt-1.5 flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 cursor-pointer">
                <Upload className="w-4 h-4" />
                <span>Attach Certificate / PDF</span>
                <input
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
                  onChange={handleFilePick}
                  className="sr-only"
                />
              </label>
              <span className="text-xs text-slate-600">
                {documentName ? `Attached privately: ${documentName}` : 'Optional · PDF, DOCX, PNG, JPG (max 5 MB)'}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setTab('tracker')}
              className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
            >
              <FileCheck2 className="w-4 h-4" />
              <span>{submitMode === 'Pending Review' ? 'Submit for Review' : 'Save Draft'}</span>
            </button>
          </div>
        </form>
      )}

      {tab === 'assessments' && (
        <div className="space-y-6">
          {!activeAssessment ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SKILL_ASSESSMENTS.map((assessment) => (
                <div key={assessment.id} className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-blue-700 font-semibold">
                      {assessment.field} · {assessment.durationMinutes} min
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-slate-900">{assessment.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{assessment.description}</p>
                    <div className="mt-3 text-xs text-slate-500">
                      {assessment.questions.length} competency questions
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveAssessment(assessment);
                      setAnswers({});
                      setAssessmentResult(null);
                    }}
                    className="mt-6 w-full py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
                  >
                    Start Assessment
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <form onSubmit={handleFinishAssessment} className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 max-w-3xl space-y-6">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
                <div>
                  <div className="text-xs font-semibold text-blue-700">{activeAssessment.field}</div>
                  <h2 className="mt-1 text-xl font-bold text-slate-900">{activeAssessment.title}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveAssessment(null)}
                  className="text-xs font-medium text-slate-600 hover:text-slate-900"
                >
                  Back to Assessments
                </button>
              </div>

              {assessmentResult ? (
                <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="font-mono-num text-2xl font-bold text-blue-700 tabular-nums">
                    Score: {assessmentResult.score}%
                  </div>
                  <p className="text-sm text-slate-700">
                    {assessmentResult.passed
                      ? 'Assessment completed and submitted for verification review. Reviewers can now confirm this record on your profile.'
                      : 'Assessment recorded as Pending Review. Review the core standards and retake anytime to improve your score.'}
                  </p>
                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveAssessment(null);
                        setTab('tracker');
                      }}
                      className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
                    >
                      View in Verification Tracker
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {activeAssessment.questions.map((q, idx) => (
                    <fieldset key={q.id} className="space-y-2.5">
                      <legend className="text-sm font-semibold text-slate-900">
                        {idx + 1}. {q.prompt}
                      </legend>
                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => (
                          <label
                            key={opt}
                            className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer text-sm ${
                              answers[q.id] === optIdx
                                ? 'border-blue-700 bg-blue-50/70 text-slate-900'
                                : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                            }`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              required
                              checked={answers[q.id] === optIdx}
                              onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                              className="mt-0.5"
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  ))}

                  <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveAssessment(null)}
                      className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
                    >
                      Submit Assessment
                    </button>
                  </div>
                </>
              )}
            </form>
          )}
        </div>
      )}
    </WorkspaceShell>
  );
}
