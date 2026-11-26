import React, { useEffect, useState } from 'react';
import { CheckCircle2, LogIn, Plus, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { WorkspaceShell } from './WorkspaceShell';

const EDUCATION_LEVELS = [
  'Secondary / High School Diploma',
  'Vocational / Technical Certificate',
  "Associate's Degree",
  "Bachelor's Degree",
  "Master's Degree",
  'Doctorate / PhD',
  'Professional Medical / Engineering License',
];

const PROFESSIONAL_FIELDS = [
  'Software Engineering',
  'Civil & Infrastructure Engineering',
  'Healthcare & Data Analytics',
  'Business & Finance',
  'Education & Training',
  'Supply Chain & Logistics',
  'Design & Product',
  'Legal & Policy',
];

export function RegistrationPage() {
  const {
    user,
    signInWithGoogle,
    candidateProfile,
    saveCandidateProfile,
    setRoute,
  } = useApp();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [countryOfOrigin, setCountryOfOrigin] = useState('');
  const [currentCountry, setCurrentCountry] = useState('');
  const [educationLevel, setEducationLevel] = useState(EDUCATION_LEVELS[3]);
  const [professionalField, setProfessionalField] = useState(PROFESSIONAL_FIELDS[0]);
  const [yearsExperience, setYearsExperience] = useState<number>(2);
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState('');
  const [bio, setBio] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (candidateProfile) {
      setFullName(candidateProfile.fullName);
      setEmail(candidateProfile.email);
      setCountryOfOrigin(candidateProfile.countryOfOrigin);
      setCurrentCountry(candidateProfile.currentCountry);
      setEducationLevel(candidateProfile.educationLevel || EDUCATION_LEVELS[3]);
      setProfessionalField(candidateProfile.professionalField || PROFESSIONAL_FIELDS[0]);
      setYearsExperience(candidateProfile.yearsExperience ?? 0);
      setSkills(candidateProfile.skills || []);
      setBio(candidateProfile.bio || '');
    } else if (user) {
      setFullName(user.displayName || '');
      setEmail(user.email || '');
    }
  }, [candidateProfile, user]);

  const handleAddSkill = () => {
    const cleaned = skillInput.trim();
    if (!cleaned) return;
    if (!skills.some((s) => s.toLowerCase() === cleaned.toLowerCase())) {
      setSkills((prev) => [...prev, cleaned].slice(0, 30));
    }
    setSkillInput('');
  };

  const handleRemoveSkill = (skill: string) => {
    setSkills((prev) => prev.filter((s) => s !== skill));
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (countryOfOrigin.trim().length < 2) nextErrors.countryOfOrigin = 'Please enter your country of origin.';
    if (currentCountry.trim().length < 2) nextErrors.currentCountry = 'Please enter your current country of residence.';
    if (yearsExperience < 0 || yearsExperience > 60 || Number.isNaN(yearsExperience)) {
      nextErrors.yearsExperience = 'Years of experience must be between 0 and 60.';
    }
    if (skills.length === 0) {
      nextErrors.skills = 'Please add at least one technical or professional skill.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      await saveCandidateProfile({
        fullName: fullName.trim(),
        email: email.trim(),
        countryOfOrigin: countryOfOrigin.trim(),
        currentCountry: currentCountry.trim(),
        educationLevel,
        professionalField,
        yearsExperience: Number(yearsExperience),
        skills,
        softSkills: candidateProfile?.softSkills || ['Cross-Cultural Collaboration', 'Problem Solving'],
        bio: bio.trim(),
        cvFileName: candidateProfile?.cvFileName || '',
        cvSummary: candidateProfile?.cvSummary || '',
        experiences: candidateProfile?.experiences || [],
        projects: candidateProfile?.projects || [],
      });
      setRoute('dashboard');
    } finally {
      setSaving(false);
    }
  };

  return (
    <WorkspaceShell
      title={candidateProfile ? 'Candidate Registration & Profile Details' : 'Create Your TalentBridge Profile'}
      subtitle="Register your background, education, and skills to unlock personalized job matching, verification pathways, and AI career coaching."
    >
      {!user && (
        <div className="mb-6 bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-slate-900">Save securely to your cloud account</div>
            <p className="mt-0.5 text-xs text-slate-600">
              Sign in with Google to save your private profile in Firebase Firestore, or test registration immediately in local Demo Mode.
            </p>
          </div>
          <button
            type="button"
            onClick={signInWithGoogle}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 whitespace-nowrap shrink-0"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Sign In with Google</span>
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="reg-fullName" className="block text-sm font-medium text-slate-800">
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="reg-fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g., Tariq Al-Mansoor"
              className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
            />
            {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
          </div>

          <div>
            <label htmlFor="reg-email" className="block text-sm font-medium text-slate-800">
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              id="reg-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="reg-origin" className="block text-sm font-medium text-slate-800">
              Country of Origin <span className="text-red-600">*</span>
            </label>
            <input
              id="reg-origin"
              type="text"
              value={countryOfOrigin}
              onChange={(e) => setCountryOfOrigin(e.target.value)}
              placeholder="e.g., Syria, Ukraine, Sudan, Afghanistan"
              className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
            />
            {errors.countryOfOrigin && <p className="mt-1 text-xs text-red-600">{errors.countryOfOrigin}</p>}
          </div>

          <div>
            <label htmlFor="reg-residence" className="block text-sm font-medium text-slate-800">
              Current Country of Residence <span className="text-red-600">*</span>
            </label>
            <input
              id="reg-residence"
              type="text"
              value={currentCountry}
              onChange={(e) => setCurrentCountry(e.target.value)}
              placeholder="e.g., Germany, Canada, UK, Jordan, Kenya"
              className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
            />
            {errors.currentCountry && <p className="mt-1 text-xs text-red-600">{errors.currentCountry}</p>}
          </div>

          <div>
            <label htmlFor="reg-education" className="block text-sm font-medium text-slate-800">
              Education Level <span className="text-red-600">*</span>
            </label>
            <select
              id="reg-education"
              value={educationLevel}
              onChange={(e) => setEducationLevel(e.target.value)}
              className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
            >
              {EDUCATION_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="reg-field" className="block text-sm font-medium text-slate-800">
              Professional Field <span className="text-red-600">*</span>
            </label>
            <select
              id="reg-field"
              value={professionalField}
              onChange={(e) => setProfessionalField(e.target.value)}
              className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
            >
              {PROFESSIONAL_FIELDS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="reg-years" className="block text-sm font-medium text-slate-800">
              Years of Experience <span className="text-red-600">*</span>
            </label>
            <input
              id="reg-years"
              type="number"
              min={0}
              max={60}
              value={yearsExperience}
              onChange={(e) => setYearsExperience(Number(e.target.value))}
              className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg font-mono-num focus:outline-none focus:border-blue-700"
            />
            {errors.yearsExperience && <p className="mt-1 text-xs text-red-600">{errors.yearsExperience}</p>}
          </div>

          <div>
            <label htmlFor="reg-skill-input" className="block text-sm font-medium text-slate-800">
              Core Skills <span className="text-red-600">*</span>
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                id="reg-skill-input"
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill();
                  }
                }}
                placeholder="Type a skill (e.g., TypeScript, AutoCAD) and press Add"
                className="flex-1 px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="inline-flex items-center gap-1 px-4 py-2.5 text-sm font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add</span>
              </button>
            </div>
            {errors.skills && <p className="mt-1 text-xs text-red-600">{errors.skills}</p>}

            {skills.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200 rounded-md hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition-colors"
                    title="Click to remove skill"
                  >
                    <span>{skill}</span>
                    <X className="w-3 h-3" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="reg-bio" className="block text-sm font-medium text-slate-800">
            Professional Summary & Career Goals
          </label>
          <textarea
            id="reg-bio"
            rows={4}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Briefly summarize your experience, key achievements, and the roles you are targeting."
            className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
          />
        </div>

        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            Your email and uploaded documents are private and never shared publicly without your action.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setRoute('dashboard')}
              className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-60"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Save & Open Dashboard'}</span>
            </button>
          </div>
        </div>
      </form>
    </WorkspaceShell>
  );
}
