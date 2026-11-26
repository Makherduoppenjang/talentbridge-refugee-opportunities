import type {
  CandidateProfile,
  LegalCountryGuide,
  Mentor,
  NetworkingEvent,
  Opportunity,
  SkillAssessment,
  VerificationRequest,
} from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_talentbridge_1795699782711.jpg';
export const STORY_AMIRA_IMAGE = '/src/assets/images/story_amira_1795699777898.jpg';
export const STORY_TAREK_IMAGE = '/src/assets/images/story_tarek_1795699778304.jpg';
export const STORY_NADIA_IMAGE = '/src/assets/images/story_nadia_1795699778962.jpg';
export const MENTORSHIP_IMAGE = '/src/assets/images/mentorship_network_1795699778868.jpg';

export const UN_SDGS = [
  {
    number: 'SDG 4',
    title: 'Quality Education',
    description: 'Recognizing prior academic learning, structured skill assessments, and continuous upskilling.',
  },
  {
    number: 'SDG 8',
    title: 'Decent Work & Economic Growth',
    description: 'Connecting displaced professionals to safe, fair, and sustainable employment pathways.',
  },
  {
    number: 'SDG 10',
    title: 'Reduced Inequalities',
    description: 'Removing credential, language, and financial access barriers in global hiring.',
  },
  {
    number: 'SDG 16',
    title: 'Peace, Justice & Strong Institutions',
    description: 'Providing transparent rights education and verifiable, tamper-resistant skill records.',
  },
  {
    number: 'SDG 17',
    title: 'Partnerships for the Goals',
    description: 'Uniting employers, NGOs, legal clinics, and mentors across borders.',
  },
];

export const INITIAL_DEMO_PROFILE: CandidateProfile = {
  uid: 'demo_candidate_01',
  fullName: 'Tariq Al-Mansoor',
  email: 'tariq.almansoor@demo.talentbridge.org',
  countryOfOrigin: 'Syria',
  currentCountry: 'Germany',
  educationLevel: "Bachelor's Degree in Computer Science",
  professionalField: 'Software Engineering',
  yearsExperience: 5,
  skills: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'REST APIs', 'Docker'],
  softSkills: ['Cross-Cultural Collaboration', 'Technical Documentation', 'Agile Delivery', 'Mentoring'],
  bio: 'Full-stack software engineer with 5 years of experience building civic data portals and payment integrations. Relocated to Berlin in 2024 and actively completing European credential verification.',
  cvFileName: 'Tariq_Al_Mansoor_CV_2026.pdf',
  cvSummary:
    'Led frontend architecture for regional logistics and healthcare scheduling platforms serving 120,000+ monthly users. Experienced in React, TypeScript, Node.js, and cloud deployments.',
  experiences: [
    {
      id: 'exp_1',
      role: 'Senior Frontend Engineer',
      organization: 'Levant Digital Systems',
      location: 'Amman (Remote)',
      period: '2021 – 2024',
      summary: 'Architected accessible web dashboards, reduced bundle latency by 38%, and mentored 4 junior developers.',
    },
    {
      id: 'exp_2',
      role: 'Software Developer',
      organization: 'MedConnect Portal',
      location: 'Damascus',
      period: '2019 – 2021',
      summary: 'Built clinic appointment workflows and bilingual Arabic/English patient record interfaces.',
    },
  ],
  projects: [
    {
      id: 'proj_1',
      title: 'CivicAid Multilingual Intake Tracker',
      role: 'Lead Developer',
      tools: 'React, TypeScript, PostgreSQL',
      outcome: 'Cut community clinic registration wait times by 45% across 6 partner centers.',
    },
  ],
  role: 'candidate',
};

export const SAMPLE_CANDIDATE_ROSTER: CandidateProfile[] = [
  INITIAL_DEMO_PROFILE,
  {
    uid: 'demo_candidate_02',
    fullName: 'Amira Haddad',
    email: 'amira.haddad@demo.talentbridge.org',
    countryOfOrigin: 'Iraq',
    currentCountry: 'Canada',
    educationLevel: "Master's Degree in Civil & Structural Engineering",
    professionalField: 'Civil & Infrastructure Engineering',
    yearsExperience: 7,
    skills: ['AutoCAD', 'Revit', 'Structural Analysis', 'Project Management', 'BIM', 'Sustainable Design'],
    softSkills: ['Site Safety Leadership', 'Stakeholder Reporting', 'Bilingual Arabic/English'],
    bio: 'Structural engineer specializing in resilient municipal infrastructure and green building retrofits.',
    cvFileName: 'Amira_Haddad_Structural_CV.pdf',
    cvSummary: '7 years leading municipal bridge inspections and commercial structural engineering packages.',
    experiences: [],
    projects: [],
    role: 'candidate',
  },
  {
    uid: 'demo_candidate_03',
    fullName: 'Nadia Wanjiku',
    email: 'nadia.wanjiku@demo.talentbridge.org',
    countryOfOrigin: 'South Sudan',
    currentCountry: 'Kenya',
    educationLevel: "Bachelor's Degree in Public Health & Epidemiology",
    professionalField: 'Healthcare & Data Analytics',
    yearsExperience: 4,
    skills: ['Python', 'SQL', 'Power BI', 'Epidemiology', 'DHIS2', 'Data Governance'],
    softSkills: ['Field Training', 'Clinical Communication', 'Ethical Data Handling'],
    bio: 'Public health analyst focused on maternal health metrics and immunization supply tracking.',
    cvFileName: 'Nadia_Wanjiku_Health_Analytics.pdf',
    cvSummary: 'Managed regional health surveillance dashboards across 18 community clinics.',
    experiences: [],
    projects: [],
    role: 'candidate',
  },
  {
    uid: 'demo_candidate_04',
    fullName: 'Olena Kovalenko',
    email: 'olena.kovalenko@demo.talentbridge.org',
    countryOfOrigin: 'Ukraine',
    currentCountry: 'United Kingdom',
    educationLevel: "Master's Degree in Financial Economics",
    professionalField: 'Business & Finance',
    yearsExperience: 6,
    skills: ['Financial Modeling', 'Excel', 'SQL', 'Risk Compliance', 'IFRS', 'Budget Forecasting'],
    softSkills: ['Executive Presentations', 'Cross-Border Auditing'],
    bio: 'Corporate financial analyst transitioning into sustainable fintech operations in London.',
    cvFileName: 'Olena_Kovalenko_Finance_CV.pdf',
    cvSummary: 'Managed $14M annual budget forecasting and compliance reporting.',
    experiences: [],
    projects: [],
    role: 'candidate',
  },
];

export const SAMPLE_VERIFICATIONS: VerificationRequest[] = [
  {
    id: 'ver_1',
    candidateId: 'demo_candidate_01',
    candidateName: 'Tariq Al-Mansoor',
    title: 'B.Sc. Computer Science Transcript & Diploma',
    category: 'Certificate',
    issuer: 'Damascus University (Translated & Notarized)',
    evidenceSummary: 'Certified academic transcript covering algorithms, distributed systems, and database architecture.',
    documentName: 'BSc_Computer_Science_Certified.pdf',
    status: 'Verified',
    reviewerNotes: 'Authenticated notarized copy and syllabus alignment verified by Academic Review Panel.',
  },
  {
    id: 'ver_2',
    candidateId: 'demo_candidate_01',
    candidateName: 'Tariq Al-Mansoor',
    title: 'Full-Stack Web Engineering Practical Assessment',
    category: 'Skills Assessment',
    issuer: 'TalentBridge Technical Assessment Lab',
    evidenceSummary: 'Completed timed TypeScript, React architecture, and API security assessment.',
    assessmentScore: 92,
    status: 'Verified',
    reviewerNotes: 'Scored 92/100 on core frontend & API security evaluation.',
  },
  {
    id: 'ver_3',
    candidateId: 'demo_candidate_01',
    candidateName: 'Tariq Al-Mansoor',
    title: 'Senior Frontend Engineering Work Portfolio',
    category: 'Practical Evidence',
    issuer: 'Levant Digital Systems (Reference Letter)',
    evidenceSummary: 'Signed supervisor verification letter plus architecture documentation for CivicAid.',
    documentName: 'Employer_Reference_LevantDigital.pdf',
    status: 'Under Assessment',
    reviewerNotes: 'Referee email confirmation scheduled for this week.',
  },
  {
    id: 'ver_4',
    candidateId: 'demo_candidate_02',
    candidateName: 'Amira Haddad',
    title: 'M.Sc. Structural Engineering Qualification Review',
    category: 'Qualification Review',
    issuer: 'University of Baghdad / WES Evaluation',
    evidenceSummary: 'Submitted graduate structural analysis coursework and bridge design portfolio.',
    documentName: 'Amira_MSc_Structural_Portfolio.pdf',
    status: 'Pending Review',
  },
  {
    id: 'ver_5',
    candidateId: 'demo_candidate_03',
    candidateName: 'Nadia Wanjiku',
    title: 'DHIS2 & Health Epidemiology Data Audit',
    category: 'Practical Evidence',
    issuer: 'East Africa Community Health Network',
    evidenceSummary: 'De-identified immunization dashboard architecture and Python ETL scripts.',
    documentName: 'Health_Surveillance_Evidence.pdf',
    status: 'Pending Review',
  },
];

export const SAMPLE_OPPORTUNITIES: Opportunity[] = [
  {
    id: 'opp_1',
    title: 'Full-Stack Software Engineer (Civic Tech)',
    organization: 'Nordic Civic Labs',
    location: 'Berlin / Remote (EU)',
    country: 'Germany',
    field: 'Software Engineering',
    employmentType: 'Full-time',
    experienceRequired: '3+ years',
    requiredSkills: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'REST APIs'],
    deadline: '2026-12-20',
    description:
      'Join our multilingual engineering team building digital municipal services and accessible public benefit portals across Europe. Visa and work-permit onboarding support provided.',
    isSampleListing: true,
  },
  {
    id: 'opp_2',
    title: 'Remote Frontend Developer Fellowship',
    organization: 'OpenAccess Digital Coalition',
    location: 'Remote (Global)',
    country: 'Remote / Global',
    field: 'Software Engineering',
    employmentType: 'Fellowship',
    experienceRequired: '2+ years',
    requiredSkills: ['React', 'TypeScript', 'Accessibility', 'CSS', 'Git'],
    deadline: '2026-12-15',
    description:
      'Paid 6-month engineering fellowship focused on humanitarian data tools, paired with weekly senior architectural mentorship and international contract payout support.',
    isSampleListing: true,
  },
  {
    id: 'opp_3',
    title: 'Junior Structural & BIM Engineer',
    organization: 'Vanguard Sustainable Infrastructure',
    location: 'Toronto, ON',
    country: 'Canada',
    field: 'Civil & Infrastructure Engineering',
    employmentType: 'Full-time',
    experienceRequired: '3+ years',
    requiredSkills: ['AutoCAD', 'Revit', 'BIM', 'Structural Analysis', 'Project Management'],
    deadline: '2027-01-10',
    description:
      'Support transit and affordable housing structural packages while completing Canadian P.Eng licensing hours under senior chartered engineers.',
    isSampleListing: true,
  },
  {
    id: 'opp_4',
    title: 'Public Health Data Analyst (Remote)',
    organization: 'MedBridge Global Observatory',
    location: 'Nairobi / Hybrid Remote',
    country: 'Kenya',
    field: 'Healthcare & Data Analytics',
    employmentType: 'Contract',
    experienceRequired: '2+ years',
    requiredSkills: ['Python', 'SQL', 'Power BI', 'DHIS2', 'Data Governance'],
    deadline: '2026-12-28',
    description:
      'Build real-time regional clinic capacity dashboards and mentor field coordinators on clean data reporting pipelines.',
    isSampleListing: true,
  },
  {
    id: 'opp_5',
    title: 'Cloud & DevOps Engineering Intern',
    organization: 'EuroGrid Climate Systems',
    location: 'Munich, Germany',
    country: 'Germany',
    field: 'Software Engineering',
    employmentType: 'Internship',
    experienceRequired: '0–2 years',
    requiredSkills: ['Docker', 'Linux', 'CI/CD', 'TypeScript', 'Cloud Basics'],
    deadline: '2027-01-18',
    description:
      'Paid 4-month technical internship supporting solar grid telemetry pipelines, with structured German language coaching and path to full-time conversion.',
    isSampleListing: true,
  },
  {
    id: 'opp_6',
    title: 'Financial Inclusion Operations Specialist',
    organization: 'Horizon Microfinance Partners',
    location: 'London, UK',
    country: 'United Kingdom',
    field: 'Business & Finance',
    employmentType: 'Full-time',
    experienceRequired: '4+ years',
    requiredSkills: ['Financial Modeling', 'SQL', 'Risk Compliance', 'Excel', 'Budget Forecasting'],
    deadline: '2027-01-05',
    description:
      'Design fair cross-border micro-credit underwriting models and digital wallet onboarding pathways for newcomer entrepreneurs.',
    isSampleListing: true,
  },
  {
    id: 'opp_7',
    title: 'Bilingual Curriculum & EdTech Coordinator',
    organization: 'LearnWithoutBorders Trust',
    location: 'Amman / Remote',
    country: 'Jordan',
    field: 'Education & Training',
    employmentType: 'Remote',
    experienceRequired: '2+ years',
    requiredSkills: ['Curriculum Design', 'LMS', 'Bilingual Facilitation', 'Technical Documentation'],
    deadline: '2026-12-22',
    description:
      'Coordinate digital literacy and coding bootcamps for displaced youth across Jordan and Lebanon.',
    isSampleListing: true,
  },
  {
    id: 'opp_8',
    title: 'Community Career Coach (Pro Bono / Stipend)',
    organization: 'TalentBridge Partner Network',
    location: 'Remote (Global)',
    country: 'Remote / Global',
    field: 'Education & Training',
    employmentType: 'Volunteer',
    experienceRequired: '1+ year',
    requiredSkills: ['Mentoring', 'Interview Coaching', 'Cross-Cultural Collaboration', 'Communication'],
    deadline: '2027-02-01',
    description:
      'Support peer candidates with mock interviews, CV reviews, and local workplace culture orientation (4 hours/week).',
    isSampleListing: true,
  },
];

export const SAMPLE_MENTORS: Mentor[] = [
  {
    id: 'mentor_1',
    name: 'Dr. Elena Lindqvist',
    role: 'VP of Engineering',
    organization: 'Nordic Civic Labs',
    sector: 'Technology',
    country: 'Germany',
    languages: ['English', 'German', 'Swedish'],
    expertise: ['System Architecture', 'Engineering Hiring', 'EU Tech Visas', 'CV Review'],
    bio: '15 years leading distributed engineering teams across Berlin and Stockholm. Advises displaced engineers on translating prior work into European hiring expectations.',
    availability: '2 sessions / month',
  },
  {
    id: 'mentor_2',
    name: 'Marcus Vance, P.Eng',
    role: 'Principal Structural Lead',
    organization: 'Vanguard Infrastructure',
    sector: 'Engineering',
    country: 'Canada',
    languages: ['English', 'French'],
    expertise: ['Credential Equivalency', 'BIM Standards', 'Canadian P.Eng Licensing', 'Portfolio Prep'],
    bio: 'Helps internationally trained civil and mechanical engineers navigate provincial engineering licensing and Canadian code standards.',
    availability: '3 sessions / month',
  },
  {
    id: 'mentor_3',
    name: 'Dr. Salma Al-Khatib',
    role: 'Director of Health Informatics',
    organization: 'MedBridge Global',
    sector: 'Healthcare',
    country: 'Jordan',
    languages: ['Arabic', 'English'],
    expertise: ['Public Health Analytics', 'WHO Data Standards', 'Research Grants', 'Interview Coaching'],
    bio: 'Former refugee medical researcher now directing regional epidemiology analytics programs across MENA and East Africa.',
    availability: '2 sessions / month',
  },
  {
    id: 'mentor_4',
    name: 'David Okonkwo',
    role: 'Head of FinTech Compliance',
    organization: 'Horizon Microfinance',
    sector: 'Business',
    country: 'United Kingdom',
    languages: ['English', 'Yoruba'],
    expertise: ['Financial Services', 'KYC & Banking Access', 'Risk Analytics', 'UK Sponsorship'],
    bio: 'Specializes in inclusive fintech product design and mentoring displaced finance professionals entering UK banking and compliance roles.',
    availability: '2 sessions / month',
  },
  {
    id: 'mentor_5',
    name: 'Prof. Claire Moreau',
    role: 'Academic Recognition Advisor',
    organization: 'European Higher Ed Consortium',
    sector: 'Education',
    country: 'France',
    languages: ['French', 'English', 'Arabic'],
    expertise: ['UNESCO Qualifications Passport', 'University Equivalency', 'Teaching Fellowships'],
    bio: 'Guides displaced educators and researchers on reconstructing academic dossiers when original transcripts are unavailable.',
    availability: '4 sessions / month',
  },
  {
    id: 'mentor_6',
    name: 'Samuel Kariuki',
    role: 'Remote Work & Contracting Coach',
    organization: 'Africa Digital Guild',
    sector: 'Technology',
    country: 'Kenya',
    languages: ['English', 'Swahili'],
    expertise: ['Global Freelancing', 'Cross-Border Payments', 'Portfolio Storytelling', 'Client Contracts'],
    bio: 'Coaches remote developers and designers on building verified international freelance careers and compliant digital invoicing.',
    availability: '3 sessions / month',
  },
];

export const SKILL_ASSESSMENTS: SkillAssessment[] = [
  {
    id: 'assess_swe',
    title: 'Full-Stack Software Engineering Fundamentals',
    field: 'Software Engineering',
    durationMinutes: 15,
    description: 'Evaluates TypeScript safety, API security, relational data modeling, and accessible frontend architecture.',
    questions: [
      {
        id: 'q1',
        prompt: 'Which practice best prevents unauthorized cross-user access in a multi-tenant REST or Firestore API?',
        options: [
          'Hiding sensitive routes from the frontend navigation menu',
          'Enforcing server-side or database-rule ownership checks against the verified user token UID',
          'Passing the user role inside a URL query string',
          'Storing the user email in localStorage',
        ],
        correctIndex: 1,
      },
      {
        id: 'q2',
        prompt: 'When optimizing a slow React dashboard table with 2,000+ rows, what is the highest-impact first step?',
        options: [
          'Adding more CSS box-shadows to each cell',
          'Implementing server-side or windowed pagination/virtualization and memoized row rendering',
          'Disabling TypeScript strict mode',
          'Re-fetching all rows on every keystroke without debouncing',
        ],
        correctIndex: 1,
      },
      {
        id: 'q3',
        prompt: 'Why should third-party AI or payment API keys never be bundled into client-side Vite/React code?',
        options: [
          'Because Vite cannot parse environment strings',
          'Because browser bundles are publicly readable by any user, exposing keys to abuse and billing theft',
          'Because JSON responses only work over HTTP/1.1',
          'Because React hooks cannot call fetch()',
        ],
        correctIndex: 1,
      },
      {
        id: 'q4',
        prompt: 'Which HTTP status code appropriately indicates that a request is authenticated but lacks admin permissions?',
        options: ['200 OK', '302 Found', '403 Forbidden', '500 Internal Server Error'],
        correctIndex: 2,
      },
    ],
  },
  {
    id: 'assess_data',
    title: 'Healthcare & Public Sector Data Analytics',
    field: 'Healthcare & Data Analytics',
    durationMinutes: 12,
    description: 'Covers data privacy de-identification, SQL aggregation integrity, and KPI reporting.',
    questions: [
      {
        id: 'dq1',
        prompt: 'Before sharing clinic patient trend datasets with external researchers, what must happen first?',
        options: [
          'Sort the rows alphabetically by surname',
          'Remove or pseudonymize direct and indirect PII identifiers in compliance with data minimization rules',
          'Convert the CSV to a PDF document',
          'Upload the raw file to a public repository',
        ],
        correctIndex: 1,
      },
      {
        id: 'dq2',
        prompt: 'Which SQL clause filters grouped aggregate results (such as clinics with > 50 visits)?',
        options: ['WHERE', 'GROUP BY', 'HAVING', 'ORDER BY'],
        correctIndex: 2,
      },
      {
        id: 'dq3',
        prompt: 'When a dashboard shows sudden 0 values for a single region on Monday morning, what is the best diagnostic step?',
        options: [
          'Delete the historical baseline data',
          'Check upstream ETL pipeline logs and reporting timestamps for ingestion delays before concluding zero demand',
          'Interpolate random numbers',
          'Change the chart color palette',
        ],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'assess_eng',
    title: 'Civil & Structural Engineering Standards',
    field: 'Civil & Infrastructure Engineering',
    durationMinutes: 15,
    description: 'Assesses BIM coordination, load-path verification, and international code adaptation.',
    questions: [
      {
        id: 'eq1',
        prompt: 'In BIM Level 2+ workflows, what is the primary purpose of clash detection before site mobilization?',
        options: [
          'Increasing paper blueprint printing',
          'Identifying spatial conflicts between structural, MEP, and architectural models early to avoid costly rework',
          'Replacing structural load calculations',
          'Eliminating site safety inspections',
        ],
        correctIndex: 1,
      },
      {
        id: 'eq2',
        prompt: 'When adapting engineering experience from another jurisdiction to Eurocodes or North American standards, what is critical?',
        options: [
          'Assuming safety factors are identical worldwide',
          'Cross-checking local load factors, seismic/wind zones, and material grade certifications against the host code',
          'Skipping peer review',
          'Using imperial units inside metric drawings without conversion',
        ],
        correctIndex: 1,
      },
      {
        id: 'eq3',
        prompt: 'Which documentation best demonstrates prior engineering competence when original employer drawings are inaccessible?',
        options: [
          'Unverified verbal claims',
          'A structured Competency Demonstration Report detailing specific projects, standards applied, calculations, and outcomes',
          'A generic cover letter',
          'Social media posts',
        ],
        correctIndex: 1,
      },
    ],
  },
];

export const LEGAL_COUNTRY_GUIDES: LegalCountryGuide[] = [
  {
    country: 'Germany',
    region: 'European Union',
    overview:
      'Germany provides structured recognition pathways (Anerkennung) and labor market access depending on residence permit status under the Residence Act (AufenthG).',
    topics: [
      {
        topic: 'Work Authorization',
        summary:
          'Recognized refugees and subsidiary protection holders generally receive unrestricted access to employment and self-employment.',
        keyPoints: [
          'Asylum seekers with Aufenthaltsgestattung typically gain access after waiting periods through the Federal Employment Agency (BA) approval.',
          'Check your Zusatzblatt (supplementary sheet) on your residence card for exact work permissions.',
        ],
        officialResourceLabel: 'Make it in Germany & Federal Employment Agency (BA)',
        officialResourceNote: 'Verify current permit rules with a local Migrationsberatung office.',
      },
      {
        topic: 'Refugee Employment Rights',
        summary:
          'Employees are protected by statutory minimum wage, maximum working hours, paid leave, and anti-discrimination law (AGG).',
        keyPoints: [
          'Written employment contracts (Nachweisgesetz) must state salary, hours, and notice periods.',
          'Statutory health insurance and pension contributions apply equally regardless of nationality.',
        ],
        officialResourceLabel: 'Fair Integration Advisory Network',
        officialResourceNote: 'Free multilingual labor-law counseling is available across all federal states.',
      },
      {
        topic: 'Employer Compliance',
        summary:
          'Employers must verify valid work authorization on the residence permit and keep a copy in payroll records.',
        keyPoints: [
          'No separate sponsorship fee is required when hiring a candidate with an unrestricted permit (§ 25 AufenthG).',
          'Qualification recognition grants (Anerkennungszuschuss) can reimburse translation fees for regulated trades.',
        ],
        officialResourceLabel: 'Netzwerk Unternehmen integrieren Flüchtlinge',
        officialResourceNote: 'Employer onboarding checklists are publicly available.',
      },
      {
        topic: 'Banking Access',
        summary:
          'Every legal resident in Germany has a statutory right to a Basic Payment Account (Basiskonto) under the Payment Accounts Act (ZKG).',
        keyPoints: [
          'Banks cannot deny a Basiskonto solely due to refugee status if identity documents (e.g., Ankunftsnachweis or Aufenthaltstitel) are presented.',
          'Used to receive salaries via SEPA IBAN transfers and pay rent safely.',
        ],
        officialResourceLabel: 'BaFin Consumer Portal — Basiskonto',
        officialResourceNote: 'If a bank refuses unlawfully, BaFin provides a formal complaint channel.',
      },
      {
        topic: 'Digital Payment Systems',
        summary:
          'SEPA transfers are standard for payroll; regulated digital banks and fintech IBAN providers often support passport or residence-card KYC.',
        keyPoints: [
          'Ensure any digital wallet provides a dedicated EU IBAN for employer payroll.',
          'Keep tax ID (Steuer-ID) updated with your bank to avoid automatic withholding issues.',
        ],
        officialResourceLabel: 'Verbraucherzentrale Banking Guide',
        officialResourceNote: 'Compare monthly account fees before opening a Basiskonto.',
      },
      {
        topic: 'Remote Employment',
        summary:
          'Working remotely from Germany for a foreign company requires compliance with German social security and income tax rules.',
        keyPoints: [
          'Foreign employers without a German entity often hire through an Employer of Record (EOR) to handle statutory contributions.',
          'Always verify whether your residence permit allows remote work for non-German entities.',
        ],
        officialResourceLabel: 'Deutsche Rentenversicherung Guidance',
        officialResourceNote: 'Consult a certified tax advisor (Steuerberater) before signing cross-border contracts.',
      },
      {
        topic: 'Freelancing & Contracting',
        summary:
          'Freiberufler (liberal professions like IT consulting, engineering, translation) register with the Finanzamt; commercial trades register a Gewerbe.',
        keyPoints: [
          'Verify that "Selbstständige Tätigkeit gestattet" appears on your residence permit.',
          'Small Business Regulation (Kleinunternehmerregelung) may simplify VAT filing below statutory revenue thresholds.',
        ],
        officialResourceLabel: 'Existenzgründungsportal (BMWK)',
        officialResourceNote: 'Local IHK chambers offer free starter workshops.',
      },
    ],
  },
  {
    country: 'Canada',
    region: 'North America',
    overview:
      'Canada offers Open Work Permits for asylum claimants and permanent pathways for resettled refugees alongside dedicated talent mobility programs (EMPP).',
    topics: [
      {
        topic: 'Work Authorization',
        summary:
          'Protected persons, resettled refugees (PR), and eligible asylum claimants can hold Open Work Permits allowing work for almost any employer.',
        keyPoints: [
          'Apply for a Social Insurance Number (SIN) from Service Canada immediately upon receiving your work permit or PR confirmation.',
          'Economic Mobility Pathways Pilot (EMPP) links skilled refugees abroad directly to Canadian employers.',
        ],
        officialResourceLabel: 'IRCC — Work Permits & EMPP Portal',
        officialResourceNote: 'Verify SIN validity dates when renewing permits.',
      },
      {
        topic: 'Refugee Employment Rights',
        summary:
          'Provincial employment standards guarantee minimum wage, overtime pay, workplace safety (WSIB/WCB), and protection from harassment.',
        keyPoints: [
          'Employers cannot withhold passports or identity documents under any circumstances.',
          'Human rights codes prohibit discrimination based on national origin or immigration status.',
        ],
        officialResourceLabel: 'Provincial Employment Standards Offices',
        officialResourceNote: 'Rules vary slightly by province (e.g., Ontario ESA, BC Employment Standards).',
      },
      {
        topic: 'Employer Compliance',
        summary:
          'Employers hiring Open Work Permit holders or Permanent Residents do not need a Labour Market Impact Assessment (LMIA).',
        keyPoints: [
          'Verify the 9-digit SIN (numbers starting with 9 indicate temporary permits with an expiry date).',
          'Credential bridging programs in Ontario, BC, and Alberta subsidize licensing exams.',
        ],
        officialResourceLabel: 'Jumpstart Refugee Talent & Talent Beyond Boundaries',
        officialResourceNote: 'Partner organizations support employer onboarding.',
      },
      {
        topic: 'Banking Access',
        summary:
          'Major Canadian banks offer Newcomer Banking Packages waiving monthly fees for 12–24 months and providing secured starter credit cards.',
        keyPoints: [
          'You have the right to open a personal bank account by presenting two valid pieces of government-issued ID.',
          'Build credit history early via low-limit secured cards and on-time utility payments.',
        ],
        officialResourceLabel: 'Financial Consumer Agency of Canada (FCAC)',
        officialResourceNote: 'Ask specifically for "Newcomer to Canada" fee-waiver packages.',
      },
      {
        topic: 'Digital Payment Systems',
        summary:
          'Interac e-Transfer is ubiquitous for domestic payments, while direct deposit (EFT) is standard for payroll.',
        keyPoints: [
          'Use regulated financial institutions covered by CDIC deposit insurance.',
          'Keep void cheque or direct-deposit form PDFs ready for HR onboarding.',
        ],
        officialResourceLabel: 'Payments Canada Resources',
        officialResourceNote: 'Watch for phishing scams impersonating CRA or Interac.',
      },
      {
        topic: 'Remote Employment',
        summary:
          'Canadian residents working remotely for US or European companies report global income to the Canada Revenue Agency (CRA).',
        keyPoints: [
          'Cross-border remote workers often operate as incorporated contractors or via Canadian EOR payroll providers.',
          'Check provincial health coverage residency requirements when working internationally.',
        ],
        officialResourceLabel: 'Canada Revenue Agency (CRA) Guide',
        officialResourceNote: 'Seek licensed CPA advice for US-Canada cross-border tax forms (W-8BEN).',
      },
      {
        topic: 'Freelancing & Contracting',
        summary:
          'Sole proprietorships are straightforward to register provincially; GST/HST registration becomes mandatory above CAD $30,000 annual revenue.',
        keyPoints: [
          'Set aside 20–30% of gross freelance income for federal/provincial taxes and CPP contributions.',
          'Use written Master Services Agreements specifying currency, milestones, and payment net terms.',
        ],
        officialResourceLabel: 'Canada Business Network',
        officialResourceNote: 'Free settlement agencies offer small-business tax clinics.',
      },
    ],
  },
  {
    country: 'United Kingdom',
    region: 'Europe',
    overview:
      'Refugee status and humanitarian protection in the UK confer full right-to-work privileges, verified digitally via Home Office share codes.',
    topics: [
      {
        topic: 'Work Authorization',
        summary:
          'Individuals granted Refugee Status or Humanitarian Protection have full right to work and access to public employment support.',
        keyPoints: [
          'Generate an online Right to Work "Share Code" via GOV.UK eVisa portal to present to employers.',
          'Asylum seekers waiting over 12 months may apply for restricted permission to work on the Immigration Salary List.',
        ],
        officialResourceLabel: 'GOV.UK — Prove Your Right to Work',
        officialResourceNote: 'Check eVisa transition deadlines if you previously used a physical BRP.',
      },
      {
        topic: 'Refugee Employment Rights',
        summary:
          'UK workers are entitled to the National Living Wage, statutory sick pay, 5.6 weeks paid annual leave, and workplace pension auto-enrolment.',
        keyPoints: [
          'Zero-hours contracts still carry statutory holiday and minimum wage protections.',
          'ACAS provides free, impartial workplace dispute advice.',
        ],
        officialResourceLabel: 'ACAS & Citizens Advice UK',
        officialResourceNote: 'Free guidance is available by phone and local clinics.',
      },
      {
        topic: 'Employer Compliance',
        summary:
          'Employers perform a 2-minute online check using the candidate’s Share Code and date of birth to establish a statutory excuse.',
        keyPoints: [
          'No Home Office sponsorship license is needed to hire recognized refugees.',
          'UK ENIC provides formal statements of comparability for overseas degrees.',
        ],
        officialResourceLabel: 'Tent Partnership for Refugees UK',
        officialResourceNote: 'Includes employer hiring playbooks for HR teams.',
      },
      {
        topic: 'Banking Access',
        summary:
          'Fee-free Basic Bank Accounts are offered by major UK high-street banks, alongside digital banks accepting eVisa / BRP verification.',
        keyPoints: [
          'If lacking traditional utility bills for proof of address, Home Office letters or local council letters are often accepted by partner banks.',
          'Avoid unregulated money-transfer brokers.',
        ],
        officialResourceLabel: 'MoneyHelper UK — Basic Bank Accounts',
        officialResourceNote: 'Ask local refugee integration charities for bank-introducer letters.',
      },
      {
        topic: 'Digital Payment Systems',
        summary:
          'Faster Payments (sort code + account number) is instant and free for UK payroll and contractor invoices.',
        keyPoints: [
          'Verify FSCS protection (£85,000 limit) when choosing a primary bank.',
          'Multi-currency accounts help freelancers receive USD or EUR client payments with transparent FX fees.',
        ],
        officialResourceLabel: 'Financial Conduct Authority (FCA) Register',
        officialResourceNote: 'Confirm any e-money provider is FCA-authorized.',
      },
      {
        topic: 'Remote Employment',
        summary:
          'UK tax residents working remotely for overseas companies pay UK Income Tax and National Insurance via PAYE (if UK entity/EOR) or Self Assessment.',
        keyPoints: [
          'Verify IR35 off-payroll working rules if contracting full-time for a single UK client.',
          'Maintain clear written contracts specifying governing law.',
        ],
        officialResourceLabel: 'HMRC Employment Status Manual',
        officialResourceNote: 'Register for Self Assessment by October 5 following the tax year.',
      },
      {
        topic: 'Freelancing & Contracting',
        summary:
          'Sole traders register with HMRC for Self Assessment and pay Class 2/4 National Insurance on profits above thresholds.',
        keyPoints: [
          'Keep digital records of all invoices and allowable business expenses.',
          'Consider professional indemnity insurance for consulting or engineering contracts.',
        ],
        officialResourceLabel: 'GOV.UK — Set Up as a Sole Trader',
        officialResourceNote: 'Making Tax Digital rules are phasing in for higher earners.',
      },
    ],
  },
  {
    country: 'Jordan',
    region: 'Middle East & North Africa',
    overview:
      'Jordan hosts large displaced communities with sector-specific work permit mechanisms and growing remote digital economy pathways.',
    topics: [
      {
        topic: 'Work Authorization',
        summary:
          'Non-Jordanian workers require valid Ministry of Labour work permits; flexible sector permits exist in agriculture, construction, and manufacturing, alongside home-based business options.',
        keyPoints: [
          'Verify current UNHCR and Ministry of Labour permit fee waivers and grace periods.',
          'Specialized engineering/medical professions are regulated by Jordanian professional syndicates.',
        ],
        officialResourceLabel: 'Ministry of Labour Jordan & UNHCR Jordan Help',
        officialResourceNote: 'Consult accredited legal aid (e.g., ARDD) for permit updates.',
      },
      {
        topic: 'Refugee Employment Rights',
        summary:
          'Jordanian Labour Law covers registered workers regarding minimum wage, social security (SSC), and occupational safety.',
        keyPoints: [
          'Always obtain a stamped copy of your work permit and Social Security Corporation registration.',
          'Report unpaid wages or unsafe conditions through Ministry of Labour hotlines.',
        ],
        officialResourceLabel: 'ILO Jordan Decent Work Program',
        officialResourceNote: 'Bilingual Arabic/English rights guides are available.',
      },
      {
        topic: 'Employer Compliance',
        summary:
          'Employers sponsoring permits must register workers with the Social Security Corporation and adhere to sectoral quotas.',
        keyPoints: [
          'Tech and international NGOs frequently engage displaced talent via fellowship or project-based structures where legally permitted.',
        ],
        officialResourceLabel: 'Jordan Chamber of Commerce Guides',
        officialResourceNote: 'Ensure permit categories match actual duties performed.',
      },
      {
        topic: 'Banking Access',
        summary:
          'Central Bank of Jordan financial inclusion regulations enable licensed mobile wallets using Ministry of Interior (MOI) service cards or UNHCR Asylum Seeker Certificates.',
        keyPoints: [
          'JoMoPay interoperable mobile wallets allow salary reception, bill payments, and ATM withdrawals without a traditional bank branch account.',
        ],
        officialResourceLabel: 'Central Bank of Jordan — JoMoPay',
        officialResourceNote: 'Keep your MOI card and phone SIM registered in your own name.',
      },
      {
        topic: 'Digital Payment Systems',
        summary:
          'CliQ instant transfers and licensed mobile wallets connect local merchants and billers across Jordan.',
        keyPoints: [
          'Check daily wallet transaction caps before receiving large contract disbursements.',
        ],
        officialResourceLabel: 'JoPACC Financial Inclusion Hub',
        officialResourceNote: 'Verify wallet provider licensing with Central Bank of Jordan.',
      },
      {
        topic: 'Remote Employment',
        summary:
          'Remote digital freelancing in software, design, and translation is a critical livelihood bridge when local formal permits are sector-restricted.',
        keyPoints: [
          'Use compliant international payout partners that settle legally into licensed local wallets or bank accounts.',
        ],
        officialResourceLabel: 'Mercy Corps / Techfugees Digital Livelihoods',
        officialResourceNote: 'Check local registration thresholds for recurring commercial revenue.',
      },
      {
        topic: 'Freelancing & Contracting',
        summary:
          'Home-based business (HBB) licensing reforms in Jordan have expanded legal pathways for food, craft, and digital micro-enterprises.',
        keyPoints: [
          'Document client deliverables and milestone approvals clearly in bilingual contracts.',
        ],
        officialResourceLabel: 'Blumont & IRC Economic Recovery Clinics',
        officialResourceNote: 'Free business licensing navigation is offered in Amman and Irbid.',
      },
    ],
  },
  {
    country: 'Kenya',
    region: 'East Africa',
    overview:
      'Kenya’s Refugees Act (2021) establishes progressive rights toward work, business registration, and financial inclusion under the Shirika Plan.',
    topics: [
      {
        topic: 'Work Authorization',
        summary:
          'Refugees holding a valid Refugee ID and Class M work permit recommendation from the Department of Refugee Services (DRS) can legally seek formal employment.',
        keyPoints: [
          'Refugee ID cards are increasingly integrated with national digital verification systems.',
          'East African Community (EAC) nationals may access streamlined regional labor mobility.',
        ],
        officialResourceLabel: 'Department of Refugee Services (DRS Kenya)',
        officialResourceNote: 'Engage legal aid (e.g., Kituo Cha Sheria / RCK) for Class M permit applications.',
      },
      {
        topic: 'Refugee Employment Rights',
        summary:
          'Kenya’s Employment Act protects all lawful workers regarding written contracts, leave, NSSF/SHIF statutory deductions, and fair termination notice.',
        keyPoints: [
          'Written contracts are legally required for engagements lasting 3 months or longer.',
        ],
        officialResourceLabel: 'Refugee Consortium of Kenya (RCK)',
        officialResourceNote: 'Legal clinics operate in Nairobi, Kakuma, and Dadaab.',
      },
      {
        topic: 'Employer Compliance',
        summary:
          'Employers must obtain a KRA PIN for payroll tax (PAYE) compliance; refugees with valid Refugee IDs can obtain KRA PINs.',
        keyPoints: [
          'Confirm DRS documentation alongside Class M permit guidance.',
        ],
        officialResourceLabel: 'Kenya Revenue Authority (KRA) — iTax',
        officialResourceNote: 'Employer HR teams can verify KRA PINs online.',
      },
      {
        topic: 'Banking Access',
        summary:
          'Several Kenyan tier-1 commercial banks accept the Refugee ID card and KRA PIN for personal and business bank accounts.',
        keyPoints: [
          'Ask banks specifically about their refugee KYC circular before visiting a branch.',
        ],
        officialResourceLabel: 'Central Bank of Kenya & IFC Kakuma Hub',
        officialResourceNote: 'Keep physical Refugee ID and proof of residence handy.',
      },
      {
        topic: 'Digital Payment Systems',
        summary:
          'M-Pesa mobile money is deeply integrated into salaries, merchant payments, and micro-savings across Kenya.',
        keyPoints: [
          'SIM registration with a valid Refugee ID enables full M-Pesa and bank-to-wallet transfers.',
        ],
        officialResourceLabel: 'Communications Authority KYC Guidelines',
        officialResourceNote: 'Never share M-Pesa PINs with third-party agents.',
      },
      {
        topic: 'Remote Employment',
        summary:
          'Nairobi’s tech ecosystem and reliable fiber/mobile broadband enable remote work for European and North American startups.',
        keyPoints: [
          'Use compliant international contractor platforms supporting direct KES bank or mobile-money payouts.',
        ],
        officialResourceLabel: 'Ajira Digital Program',
        officialResourceNote: 'Free digital freelancing training hubs exist nationwide.',
      },
      {
        topic: 'Freelancing & Contracting',
        summary:
          'Self-employed professionals can register sole proprietorships via eCitizen once tax and ID credentials are active.',
        keyPoints: [
          'Issue formal PDF invoices with milestone terms and retain tax compliance records.',
        ],
        officialResourceLabel: 'eCitizen Business Registration Service',
        officialResourceNote: 'Verify annual turnover thresholds for Turnover Tax vs. Income Tax.',
      },
    ],
  },
];

export const NETWORKING_EVENTS: NetworkingEvent[] = [
  {
    id: 'evt_1',
    title: 'European Tech & Engineering Credential Recognition Clinic',
    date: 'December 4, 2026 · 16:00 CET',
    format: 'Virtual Workshop (Zoom)',
    sector: 'Technology & Engineering',
    host: 'Dr. Elena Lindqvist & EU Consortium',
    description: 'Live walkthrough on documenting prior work portfolios, translating transcripts, and preparing German/EU CV formats.',
  },
  {
    id: 'evt_2',
    title: 'Global Remote Contracting & Safe Digital Payouts',
    date: 'December 11, 2026 · 14:00 UTC',
    format: 'Interactive Webinar',
    sector: 'Remote Work & Finance',
    host: 'Samuel Kariuki & Open Banking Coalition',
    description: 'Practical guidance on cross-border invoicing, KYC-compliant digital wallets, and protecting contractor IP.',
  },
  {
    id: 'evt_3',
    title: 'Healthcare & Public Sector Data Analytics Hiring Mixer',
    date: 'December 17, 2026 · 15:30 EAT',
    format: 'Virtual Networking',
    sector: 'Healthcare',
    host: 'Dr. Salma Al-Khatib',
    description: 'Connect directly with epidemiology, health-informatics, and NGO data leads hiring for 2027 fellowships.',
  },
  {
    id: 'evt_4',
    title: 'Mock Interview Sprint: STAR Method for Displaced Professionals',
    date: 'January 8, 2027 · 17:00 GMT',
    format: 'Small-Group Coaching',
    sector: 'Cross-Sector',
    host: 'David Okonkwo & TalentBridge Mentors',
    description: 'Practice answering behavioral and technical questions with constructive feedback on career transition framing.',
  },
];

export const PLATFORM_ACTIVITY_SERIES = [
  { month: 'Jun', registrations: 145, verifications: 110, placements: 28 },
  { month: 'Jul', registrations: 190, verifications: 164, placements: 41 },
  { month: 'Aug', registrations: 235, verifications: 218, placements: 56 },
  { month: 'Sep', registrations: 280, verifications: 265, placements: 74 },
  { month: 'Oct', registrations: 340, verifications: 332, placements: 92 },
  { month: 'Nov', registrations: 412, verifications: 398, placements: 118 },
];

export const PARTNERS = [
  {
    name: 'Global Skills Passport Initiative',
    role: 'Credential Equivalency Partner',
    region: 'Geneva / Global',
  },
  {
    name: 'European Tech Inclusion Alliance',
    role: 'Employer Hiring Coalition',
    region: 'Berlin · Amsterdam · Stockholm',
  },
  {
    name: 'Civic Legal Aid Consortium',
    role: 'Work Rights & Compliance Education',
    region: 'Germany · UK · Canada',
  },
  {
    name: 'Open Banking Access Coalition',
    role: 'Inclusive Financial Literacy',
    region: 'EMEA & East Africa',
  },
  {
    name: 'UNHCR Innovation Fellows Network',
    role: 'Community & SDG Alignment Showcase',
    region: 'Global Humanitarian Network',
  },
];
