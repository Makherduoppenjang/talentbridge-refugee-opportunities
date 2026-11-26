export type ViewRoute =
  | 'home'
  | 'register'
  | 'dashboard'
  | 'verification'
  | 'opportunities'
  | 'mentorship'
  | 'legal'
  | 'assistant'
  | 'admin';

export type VerificationStatus =
  | 'Not Submitted'
  | 'Pending Review'
  | 'Under Assessment'
  | 'Verified';

export type VerificationCategory =
  | 'Certificate'
  | 'Practical Evidence'
  | 'Skills Assessment'
  | 'Qualification Review';

export type EmploymentType =
  | 'Full-time'
  | 'Remote'
  | 'Internship'
  | 'Fellowship'
  | 'Volunteer'
  | 'Contract';

export interface WorkExperience {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  role: string;
  tools: string;
  outcome: string;
  link?: string;
}

export interface CandidateProfile {
  uid: string;
  fullName: string;
  email: string;
  countryOfOrigin: string;
  currentCountry: string;
  educationLevel: string;
  professionalField: string;
  yearsExperience: number;
  skills: string[];
  softSkills: string[];
  bio: string;
  cvFileName: string;
  cvSummary: string;
  experiences: WorkExperience[];
  projects: PortfolioProject[];
  role: 'candidate';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface VerificationRequest {
  id: string;
  candidateId: string;
  candidateName: string;
  title: string;
  category: VerificationCategory;
  issuer: string;
  evidenceSummary: string;
  documentName?: string;
  assessmentScore?: number;
  status: VerificationStatus;
  reviewerNotes?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  location: string;
  country: string;
  field: string;
  employmentType: EmploymentType;
  experienceRequired: string;
  requiredSkills: string[];
  deadline: string;
  description: string;
  isSampleListing: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type ApplicationStatus = 'Submitted' | 'Shortlisted' | 'Interviewing' | 'Placed';

export interface Application {
  id: string;
  opportunityId: string;
  opportunityTitle: string;
  organization: string;
  candidateId: string;
  candidateName: string;
  coverNote: string;
  status: ApplicationStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Mentor {
  id: string;
  name: string;
  role: string;
  organization: string;
  sector: string;
  country: string;
  languages: string[];
  expertise: string[];
  bio: string;
  availability: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type MentorshipRequestStatus = 'Pending' | 'Accepted' | 'Completed';

export interface MentorshipRequest {
  id: string;
  mentorId: string;
  mentorName: string;
  candidateId: string;
  candidateName: string;
  topic: string;
  message: string;
  status: MentorshipRequestStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SkillAssessment {
  id: string;
  title: string;
  field: string;
  durationMinutes: number;
  description: string;
  questions: {
    id: string;
    prompt: string;
    options: string[];
    correctIndex: number;
  }[];
}

export interface LegalTopicGuide {
  topic:
    | 'Work Authorization'
    | 'Refugee Employment Rights'
    | 'Employer Compliance'
    | 'Banking Access'
    | 'Digital Payment Systems'
    | 'Remote Employment'
    | 'Freelancing & Contracting';
  summary: string;
  keyPoints: string[];
  officialResourceLabel: string;
  officialResourceNote: string;
}

export interface LegalCountryGuide {
  country: string;
  region: string;
  overview: string;
  topics: LegalTopicGuide[];
}

export interface NetworkingEvent {
  id: string;
  title: string;
  date: string;
  format: string;
  sector: string;
  host: string;
  description: string;
}
