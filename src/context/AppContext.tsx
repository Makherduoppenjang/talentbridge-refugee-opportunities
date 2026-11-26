import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  ADMIN_BOOTSTRAP_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import {
  INITIAL_DEMO_PROFILE,
  SAMPLE_CANDIDATE_ROSTER,
  SAMPLE_MENTORS,
  SAMPLE_OPPORTUNITIES,
  SAMPLE_VERIFICATIONS,
} from '../data/seedData';
import type {
  Application,
  ApplicationStatus,
  CandidateProfile,
  Mentor,
  MentorshipRequest,
  Opportunity,
  VerificationRequest,
  VerificationStatus,
  ViewRoute,
} from '../types';

const DEMO_STORAGE_KEY = 'talentbridge_demo_state_v1';

interface DemoPersistedState {
  profile: CandidateProfile | null;
  verifications: VerificationRequest[];
  applications: Application[];
  mentorshipRequests: MentorshipRequest[];
  rsvpEventIds: string[];
}

function loadDemoState(): DemoPersistedState {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as DemoPersistedState;
    }
  } catch {
    // Ignore malformed local storage
  }
  return {
    profile: INITIAL_DEMO_PROFILE,
    verifications: SAMPLE_VERIFICATIONS,
    applications: [
      {
        id: 'app_demo_1',
        opportunityId: 'opp_1',
        opportunityTitle: 'Full-Stack Software Engineer (Civic Tech)',
        organization: 'Nordic Civic Labs',
        candidateId: 'demo_candidate_01',
        candidateName: 'Tariq Al-Mansoor',
        coverNote: '5 years building bilingual civic portals with TypeScript, React, and PostgreSQL.',
        status: 'Shortlisted',
      },
    ],
    mentorshipRequests: [
      {
        id: 'mreq_demo_1',
        mentorId: 'mentor_1',
        mentorName: 'Dr. Elena Lindqvist',
        candidateId: 'demo_candidate_01',
        candidateName: 'Tariq Al-Mansoor',
        topic: 'European Tech CV & Architecture Review',
        message: 'Would appreciate a 30-minute review of my portfolio and EU tech engineering interview expectations.',
        status: 'Accepted',
      },
    ],
    rsvpEventIds: ['evt_1'],
  };
}

export interface ProfileCompletionResult {
  percentage: number;
  steps: { label: string; completed: boolean }[];
}

export function calculateProfileCompletion(
  profile: CandidateProfile | null,
  verifications: VerificationRequest[]
): ProfileCompletionResult {
  if (!profile) {
    return {
      percentage: 0,
      steps: [
        { label: 'Complete registration details', completed: false },
        { label: 'Upload CV & summary', completed: false },
        { label: 'List technical & soft skills', completed: false },
        { label: 'Add work experience', completed: false },
        { label: 'Add portfolio project', completed: false },
        { label: 'Submit at least one qualification for verification', completed: false },
      ],
    };
  }

  const candidateVerifications = verifications.filter(
    (v) => v.candidateId === profile.uid && v.status !== 'Not Submitted'
  );

  const steps = [
    {
      label: 'Registration details & professional bio',
      completed: Boolean(profile.fullName && profile.professionalField && profile.bio.trim().length > 15),
    },
    {
      label: 'CV uploaded (private candidate record)',
      completed: Boolean(profile.cvFileName && profile.cvSummary.trim().length > 10),
    },
    {
      label: 'Technical & soft skills listed',
      completed: profile.skills.length >= 3 && profile.softSkills.length >= 2,
    },
    {
      label: 'Professional experience added',
      completed: profile.experiences.length >= 1,
    },
    {
      label: 'Portfolio project documented',
      completed: profile.projects.length >= 1,
    },
    {
      label: 'Qualification or assessment submitted',
      completed: candidateVerifications.length >= 1,
    },
  ];

  const doneCount = steps.filter((s) => s.completed).length;
  return {
    percentage: Math.round((doneCount / steps.length) * 100),
    steps,
  };
}

export function calculateOpportunityMatch(
  opportunity: Opportunity,
  profile: CandidateProfile | null
) {
  if (!profile) {
    return {
      score: 0,
      matchedSkills: [] as string[],
      missingSkills: opportunity.requiredSkills,
      fieldMatch: false,
    };
  }

  const candidateSkillSet = new Set(
    [...profile.skills, ...profile.softSkills].map((s) => s.toLowerCase().trim())
  );

  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];

  for (const reqSkill of opportunity.requiredSkills) {
    const normalized = reqSkill.toLowerCase().trim();
    const isMatched =
      candidateSkillSet.has(normalized) ||
      Array.from(candidateSkillSet).some(
        (cs) => cs.includes(normalized) || normalized.includes(cs)
      );
    if (isMatched) {
      matchedSkills.push(reqSkill);
    } else {
      missingSkills.push(reqSkill);
    }
  }

  const fieldMatch =
    profile.professionalField.toLowerCase() === opportunity.field.toLowerCase() ||
    opportunity.field.toLowerCase().includes(profile.professionalField.toLowerCase().split(' ')[0]);

  const skillRatio =
    opportunity.requiredSkills.length > 0
      ? matchedSkills.length / opportunity.requiredSkills.length
      : 0.5;

  const score = Math.min(99, Math.round(skillRatio * 75 + (fieldMatch ? 25 : 5)));

  return {
    score,
    matchedSkills,
    missingSkills,
    fieldMatch,
  };
}

interface AppContextValue {
  route: ViewRoute;
  setRoute: (route: ViewRoute) => void;
  user: User | null;
  authReady: boolean;
  isRealAdmin: boolean;
  isDemoMode: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  candidateProfile: CandidateProfile | null;
  saveCandidateProfile: (profileData: Omit<CandidateProfile, 'uid' | 'role' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  verifications: VerificationRequest[];
  submitVerification: (input: Omit<VerificationRequest, 'id' | 'candidateId' | 'candidateName' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateVerificationStatus: (id: string, status: VerificationStatus, reviewerNotes: string) => Promise<void>;
  opportunities: Opportunity[];
  addOpportunity: (input: Omit<Opportunity, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  deleteOpportunity: (id: string) => Promise<void>;
  applications: Application[];
  applyToOpportunity: (opportunity: Opportunity, coverNote: string) => Promise<void>;
  updateApplicationStatus: (id: string, status: ApplicationStatus) => Promise<void>;
  mentors: Mentor[];
  addMentor: (input: Omit<Mentor, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  mentorshipRequests: MentorshipRequest[];
  requestMentorship: (mentor: Mentor, topic: string, message: string) => Promise<void>;
  allCandidates: CandidateProfile[];
  rsvpEventIds: string[];
  toggleEventRsvp: (eventId: string) => void;
  seedCloudDemoData: () => Promise<void>;
  toast: { message: string; type: 'success' | 'info' | 'error' } | null;
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [route, setRouteState] = useState<ViewRoute>('home');
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isRealAdmin, setIsRealAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [demoState, setDemoState] = useState<DemoPersistedState>(() => loadDemoState());
  const [cloudProfile, setCloudProfile] = useState<CandidateProfile | null>(null);
  const [cloudVerifications, setCloudVerifications] = useState<VerificationRequest[]>([]);
  const [cloudOpportunities, setCloudOpportunities] = useState<Opportunity[]>([]);
  const [cloudApplications, setCloudApplications] = useState<Application[]>([]);
  const [cloudMentors, setCloudMentors] = useState<Mentor[]>([]);
  const [cloudMentorshipRequests, setCloudMentorshipRequests] = useState<MentorshipRequest[]>([]);
  const [cloudCandidates, setCloudCandidates] = useState<CandidateProfile[]>([]);

  const [localOpportunities, setLocalOpportunities] = useState<Opportunity[]>(SAMPLE_OPPORTUNITIES);
  const [localMentors, setLocalMentors] = useState<Mentor[]>(SAMPLE_MENTORS);
  const [localCandidates, setLocalCandidates] = useState<CandidateProfile[]>(SAMPLE_CANDIDATE_ROSTER);

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    window.setTimeout(() => {
      setToast((current) => (current?.message === message ? null : current));
    }, 4200);
  };

  const setRoute = (next: ViewRoute) => {
    setRouteState(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Persist demo state to localStorage when unauthenticated
  useEffect(() => {
    try {
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(demoState));
    } catch {
      // Ignore storage quota errors
    }
  }, [demoState]);

  // Firebase Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser && firebaseUser.emailVerified) {
        let adminFlag = firebaseUser.email === ADMIN_BOOTSTRAP_EMAIL;
        if (!adminFlag) {
          try {
            const adminSnap = await getDoc(doc(db, 'admins', firebaseUser.uid));
            adminFlag = adminSnap.exists();
          } catch {
            adminFlag = false;
          }
        }
        setIsRealAdmin(adminFlag);
      } else {
        setIsRealAdmin(false);
        setCloudProfile(null);
        setCloudVerifications([]);
        setCloudApplications([]);
        setCloudMentorshipRequests([]);
        setCloudCandidates([]);
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  // Public Firestore listeners (opportunities & mentors)
  useEffect(() => {
    const unsubOpps = onSnapshot(
      collection(db, 'opportunities'),
      (snap) => {
        const docs = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Opportunity, 'id'>) }));
        setCloudOpportunities(docs);
      },
      (err) => {
        console.warn('Opportunities listener notice:', err.message);
      }
    );

    const unsubMentors = onSnapshot(
      collection(db, 'mentors'),
      (snap) => {
        const docs = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Mentor, 'id'>) }));
        setCloudMentors(docs);
      },
      (err) => {
        console.warn('Mentors listener notice:', err.message);
      }
    );

    return () => {
      unsubOpps();
      unsubMentors();
    };
  }, []);

  // Private authenticated Firestore listeners
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) {
      return;
    }

    const unsubProfile = onSnapshot(
      doc(db, 'candidates', user.uid),
      (snap) => {
        if (snap.exists()) {
          setCloudProfile(snap.data() as CandidateProfile);
        } else {
          setCloudProfile(null);
        }
      },
      (err) => handleFirestoreError(err, OperationType.GET, `candidates/${user.uid}`)
    );

    const verQuery = isRealAdmin
      ? collection(db, 'verifications')
      : query(collection(db, 'verifications'), where('candidateId', '==', user.uid));

    const unsubVer = onSnapshot(
      verQuery,
      (snap) => {
        setCloudVerifications(
          snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<VerificationRequest, 'id'>) }))
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'verifications')
    );

    const appQuery = isRealAdmin
      ? collection(db, 'applications')
      : query(collection(db, 'applications'), where('candidateId', '==', user.uid));

    const unsubApp = onSnapshot(
      appQuery,
      (snap) => {
        setCloudApplications(
          snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Application, 'id'>) }))
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'applications')
    );

    const mreqQuery = isRealAdmin
      ? collection(db, 'mentorshipRequests')
      : query(collection(db, 'mentorshipRequests'), where('candidateId', '==', user.uid));

    const unsubMreq = onSnapshot(
      mreqQuery,
      (snap) => {
        setCloudMentorshipRequests(
          snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<MentorshipRequest, 'id'>) }))
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'mentorshipRequests')
    );

    let unsubCandidates: (() => void) | undefined;
    if (isRealAdmin) {
      unsubCandidates = onSnapshot(
        collection(db, 'candidates'),
        (snap) => {
          setCloudCandidates(snap.docs.map((d) => d.data() as CandidateProfile));
        },
        (err) => handleFirestoreError(err, OperationType.LIST, 'candidates')
      );
    }

    return () => {
      unsubProfile();
      unsubVer();
      unsubApp();
      unsubMreq();
      if (unsubCandidates) unsubCandidates();
    };
  }, [authReady, user, isRealAdmin]);

  const isDemoMode = !user;
  const candidateProfile = isDemoMode ? demoState.profile : cloudProfile;
  const verifications = isDemoMode ? demoState.verifications : cloudVerifications;
  const applications = isDemoMode ? demoState.applications : cloudApplications;
  const mentorshipRequests = isDemoMode ? demoState.mentorshipRequests : cloudMentorshipRequests;

  const opportunities = useMemo(() => {
    if (cloudOpportunities.length > 0) {
      const cloudIds = new Set(cloudOpportunities.map((o) => o.id));
      return [...cloudOpportunities, ...localOpportunities.filter((o) => !cloudIds.has(o.id))];
    }
    return localOpportunities;
  }, [cloudOpportunities, localOpportunities]);

  const mentors = useMemo(() => {
    if (cloudMentors.length > 0) {
      const cloudIds = new Set(cloudMentors.map((m) => m.id));
      return [...cloudMentors, ...localMentors.filter((m) => !cloudIds.has(m.id))];
    }
    return localMentors;
  }, [cloudMentors, localMentors]);

  const allCandidates = useMemo(() => {
    if (isRealAdmin && cloudCandidates.length > 0) {
      return cloudCandidates;
    }
    if (demoState.profile) {
      const exists = localCandidates.some((c) => c.uid === demoState.profile?.uid);
      return exists
        ? localCandidates.map((c) => (c.uid === demoState.profile?.uid ? demoState.profile : c))
        : [demoState.profile, ...localCandidates];
    }
    return localCandidates;
  }, [isRealAdmin, cloudCandidates, localCandidates, demoState.profile]);

  const signInWithGoogle = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      showToast('Signed in securely with Google.');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to sign in with Google.';
      setAuthError(msg);
      showToast('Google sign-in was cancelled or blocked by popup settings.', 'error');
    }
  };

  const signOutUser = async () => {
    await signOut(auth);
    showToast('Signed out. Local demonstration mode active.', 'info');
  };

  const saveCandidateProfile = async (
    profileData: Omit<CandidateProfile, 'uid' | 'role' | 'createdAt' | 'updatedAt'>
  ) => {
    if (isDemoMode) {
      const updated: CandidateProfile = {
        ...profileData,
        uid: demoState.profile?.uid || 'demo_candidate_01',
        role: 'candidate',
      };
      setDemoState((prev) => ({ ...prev, profile: updated }));
      showToast('Candidate profile saved locally (Demo Mode).');
      return;
    }

    if (!user) return;
    const path = `candidates/${user.uid}`;
    const docRef = doc(db, 'candidates', user.uid);

    const sanitizedPayload = {
      uid: user.uid,
      fullName: profileData.fullName.trim().slice(0, 120),
      email: profileData.email.trim().slice(0, 200),
      countryOfOrigin: profileData.countryOfOrigin.trim().slice(0, 100),
      currentCountry: profileData.currentCountry.trim().slice(0, 100),
      educationLevel: profileData.educationLevel.trim().slice(0, 100),
      professionalField: profileData.professionalField.trim().slice(0, 100),
      yearsExperience: Math.max(0, Math.min(65, Number(profileData.yearsExperience) || 0)),
      skills: profileData.skills.slice(0, 30),
      softSkills: profileData.softSkills.slice(0, 20),
      bio: profileData.bio.slice(0, 1500),
      cvFileName: profileData.cvFileName.slice(0, 200),
      cvSummary: profileData.cvSummary.slice(0, 4000),
      experiences: profileData.experiences.slice(0, 20),
      projects: profileData.projects.slice(0, 20),
      role: 'candidate' as const,
    };

    try {
      const existingSnap = await getDoc(docRef);
      if (existingSnap.exists()) {
        await updateDoc(docRef, {
          ...sanitizedPayload,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(docRef, {
          ...sanitizedPayload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      showToast('Profile saved securely to your cloud account.');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const submitVerification = async (
    input: Omit<VerificationRequest, 'id' | 'candidateId' | 'candidateName' | 'createdAt' | 'updatedAt'>
  ) => {
    const activeName = candidateProfile?.fullName || user?.displayName || 'Candidate';
    const activeUid = isDemoMode ? candidateProfile?.uid || 'demo_candidate_01' : user?.uid || 'demo_candidate_01';

    if (isDemoMode) {
      const newReq: VerificationRequest = {
        ...input,
        id: `ver_${Date.now()}`,
        candidateId: activeUid,
        candidateName: activeName,
      };
      setDemoState((prev) => ({
        ...prev,
        verifications: [newReq, ...prev.verifications],
      }));
      showToast(`"${input.title}" submitted (${input.status}).`);
      return;
    }

    try {
      const payload: Record<string, unknown> = {
        candidateId: activeUid,
        candidateName: activeName.slice(0, 120),
        title: input.title.trim().slice(0, 160),
        category: input.category,
        issuer: input.issuer.trim().slice(0, 160),
        evidenceSummary: input.evidenceSummary.trim().slice(0, 2000),
        status: input.status === 'Verified' || input.status === 'Under Assessment' ? 'Pending Review' : input.status,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (input.documentName) {
        payload.documentName = input.documentName.slice(0, 200);
      }
      if (typeof input.assessmentScore === 'number') {
        payload.assessmentScore = Math.max(0, Math.min(100, input.assessmentScore));
      }
      await addDoc(collection(db, 'verifications'), payload);
      showToast('Verification evidence submitted securely.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'verifications');
    }
  };

  const updateVerificationStatus = async (
    id: string,
    status: VerificationStatus,
    reviewerNotes: string
  ) => {
    const isCloudDoc = cloudVerifications.some((v) => v.id === id);
    if (!isRealAdmin || !isCloudDoc) {
      setDemoState((prev) => ({
        ...prev,
        verifications: prev.verifications.map((v) =>
          v.id === id ? { ...v, status, reviewerNotes } : v
        ),
      }));
      showToast(`Verification status updated to ${status}${!isRealAdmin ? ' (Demo Sandbox)' : ''}.`);
      return;
    }

    try {
      await updateDoc(doc(db, 'verifications', id), {
        status,
        reviewerNotes: reviewerNotes.slice(0, 1000),
        updatedAt: serverTimestamp(),
      });
      showToast(`Verification updated to ${status}.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `verifications/${id}`);
    }
  };

  const addOpportunity = async (input: Omit<Opportunity, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!isRealAdmin) {
      const created: Opportunity = { ...input, id: `opp_local_${Date.now()}` };
      setLocalOpportunities((prev) => [created, ...prev]);
      showToast('Opportunity published in Demo Admin Sandbox.');
      return;
    }

    try {
      await addDoc(collection(db, 'opportunities'), {
        title: input.title.trim().slice(0, 160),
        organization: input.organization.trim().slice(0, 140),
        location: input.location.trim().slice(0, 120),
        country: input.country.trim().slice(0, 100),
        field: input.field.trim().slice(0, 100),
        employmentType: input.employmentType,
        experienceRequired: input.experienceRequired.trim().slice(0, 80),
        requiredSkills: input.requiredSkills.slice(0, 15),
        deadline: input.deadline.trim().slice(0, 40),
        description: input.description.trim().slice(0, 3000),
        isSampleListing: Boolean(input.isSampleListing),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      showToast('New opportunity published to Firestore.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'opportunities');
    }
  };

  const deleteOpportunity = async (id: string) => {
    const isCloudDoc = cloudOpportunities.some((o) => o.id === id);
    if (!isRealAdmin || !isCloudDoc) {
      setLocalOpportunities((prev) => prev.filter((o) => o.id !== id));
      showToast('Listing removed.');
      return;
    }
    try {
      await deleteDoc(doc(db, 'opportunities', id));
      showToast('Listing deleted from Firestore.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `opportunities/${id}`);
    }
  };

  const applyToOpportunity = async (opportunity: Opportunity, coverNote: string) => {
    const activeUid = isDemoMode ? candidateProfile?.uid || 'demo_candidate_01' : user?.uid || 'demo_candidate_01';
    const activeName = candidateProfile?.fullName || user?.displayName || 'Candidate';

    const isCloudOpp = cloudOpportunities.some((o) => o.id === opportunity.id);

    if (isDemoMode || !isCloudOpp) {
      const newApp: Application = {
        id: `app_${Date.now()}`,
        opportunityId: opportunity.id,
        opportunityTitle: opportunity.title,
        organization: opportunity.organization,
        candidateId: activeUid,
        candidateName: activeName,
        coverNote,
        status: 'Submitted',
      };
      setDemoState((prev) => ({
        ...prev,
        applications: [newApp, ...prev.applications],
      }));
      if (!isDemoMode && !isCloudOpp) {
        showToast('Applied to demonstration listing (saved locally).');
      } else {
        showToast(`Application submitted to ${opportunity.organization}.`);
      }
      return;
    }

    try {
      await addDoc(collection(db, 'applications'), {
        opportunityId: opportunity.id,
        opportunityTitle: opportunity.title.slice(0, 160),
        organization: opportunity.organization.slice(0, 140),
        candidateId: activeUid,
        candidateName: activeName.slice(0, 120),
        coverNote: coverNote.slice(0, 2000),
        status: 'Submitted',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      showToast(`Application submitted to ${opportunity.organization}.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'applications');
    }
  };

  const updateApplicationStatus = async (id: string, status: ApplicationStatus) => {
    const isCloudApp = cloudApplications.some((a) => a.id === id);
    if (!isRealAdmin || !isCloudApp) {
      setDemoState((prev) => ({
        ...prev,
        applications: prev.applications.map((a) => (a.id === id ? { ...a, status } : a)),
      }));
      showToast(`Application updated to ${status}.`);
      return;
    }

    try {
      await updateDoc(doc(db, 'applications', id), {
        status,
        updatedAt: serverTimestamp(),
      });
      showToast(`Application status updated to ${status}.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `applications/${id}`);
    }
  };

  const addMentor = async (input: Omit<Mentor, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (!isRealAdmin) {
      const created: Mentor = { ...input, id: `mentor_local_${Date.now()}` };
      setLocalMentors((prev) => [created, ...prev]);
      showToast('Mentor added in Demo Admin Sandbox.');
      return;
    }

    try {
      await addDoc(collection(db, 'mentors'), {
        name: input.name.trim().slice(0, 120),
        role: input.role.trim().slice(0, 120),
        organization: input.organization.trim().slice(0, 140),
        sector: input.sector.trim().slice(0, 80),
        country: input.country.trim().slice(0, 80),
        languages: input.languages.slice(0, 10),
        expertise: input.expertise.slice(0, 12),
        bio: input.bio.trim().slice(0, 1200),
        availability: input.availability.trim().slice(0, 120),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      showToast('Mentor added to cloud directory.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'mentors');
    }
  };

  const requestMentorship = async (mentor: Mentor, topic: string, message: string) => {
    const activeUid = isDemoMode ? candidateProfile?.uid || 'demo_candidate_01' : user?.uid || 'demo_candidate_01';
    const activeName = candidateProfile?.fullName || user?.displayName || 'Candidate';
    const isCloudMentor = cloudMentors.some((m) => m.id === mentor.id);

    if (isDemoMode || !isCloudMentor) {
      const created: MentorshipRequest = {
        id: `mreq_${Date.now()}`,
        mentorId: mentor.id,
        mentorName: mentor.name,
        candidateId: activeUid,
        candidateName: activeName,
        topic,
        message,
        status: 'Pending',
      };
      setDemoState((prev) => ({
        ...prev,
        mentorshipRequests: [created, ...prev.mentorshipRequests],
      }));
      showToast(`Mentorship request sent to ${mentor.name}.`);
      return;
    }

    try {
      await addDoc(collection(db, 'mentorshipRequests'), {
        mentorId: mentor.id,
        mentorName: mentor.name.slice(0, 120),
        candidateId: activeUid,
        candidateName: activeName.slice(0, 120),
        topic: topic.trim().slice(0, 160),
        message: message.trim().slice(0, 1500),
        status: 'Pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      showToast(`Mentorship request sent to ${mentor.name}.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'mentorshipRequests');
    }
  };

  const toggleEventRsvp = (eventId: string) => {
    setDemoState((prev) => {
      const exists = prev.rsvpEventIds.includes(eventId);
      const nextIds = exists
        ? prev.rsvpEventIds.filter((id) => id !== eventId)
        : [...prev.rsvpEventIds, eventId];
      showToast(exists ? 'Event RSVP removed.' : 'Confirmed RSVP for networking session.', 'info');
      return { ...prev, rsvpEventIds: nextIds };
    });
  };

  const seedCloudDemoData = async () => {
    if (!isRealAdmin) {
      showToast('Sign in with the Admin account to seed Firestore collections.', 'error');
      return;
    }
    try {
      for (const opp of SAMPLE_OPPORTUNITIES) {
        const { id, ...rest } = opp;
        await setDoc(doc(db, 'opportunities', id), {
          ...rest,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const m of SAMPLE_MENTORS) {
        const { id, ...rest } = m;
        await setDoc(doc(db, 'mentors', id), {
          ...rest,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      showToast('Seeded sample opportunities & mentors into Firestore.');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'seedCloudDemoData');
    }
  };

  const value: AppContextValue = {
    route,
    setRoute,
    user,
    authReady,
    isRealAdmin,
    isDemoMode,
    authError,
    signInWithGoogle,
    signOutUser,
    candidateProfile,
    saveCandidateProfile,
    verifications,
    submitVerification,
    updateVerificationStatus,
    opportunities,
    addOpportunity,
    deleteOpportunity,
    applications,
    applyToOpportunity,
    updateApplicationStatus,
    mentors,
    addMentor,
    mentorshipRequests,
    requestMentorship,
    allCandidates,
    rsvpEventIds: demoState.rsvpEventIds,
    toggleEventRsvp,
    seedCloudDemoData,
    toast,
    showToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
