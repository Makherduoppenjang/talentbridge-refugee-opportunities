import { ArrowRight, CheckCircle2, Compass, Globe2, ShieldCheck, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  HERO_IMAGE,
  PARTNERS,
  STORY_AMIRA_IMAGE,
  STORY_NADIA_IMAGE,
  STORY_TAREK_IMAGE,
  UN_SDGS,
} from '../data/seedData';

export function HomePage() {
  const { setRoute, opportunities, mentors, verifications, allCandidates } = useApp();

  const stats = [
    {
      label: 'Registered Talents',
      value: `${(1420 + allCandidates.length).toLocaleString()}+`,
      detail: 'Across 42 origin countries',
    },
    {
      label: 'Available Opportunities',
      value: `${(332 + opportunities.length).toLocaleString()}+`,
      detail: 'Full-time, remote & fellowships',
    },
    {
      label: 'Verified Skills & Records',
      value: `${(2885 + verifications.filter((v) => v.status === 'Verified').length).toLocaleString()}+`,
      detail: 'Evidence-backed reviews',
    },
    {
      label: 'Mentorship Connections',
      value: `${(610 + mentors.length).toLocaleString()}+`,
      detail: 'Active cross-sector mentors',
    },
  ];

  const challenges = [
    {
      index: '01.',
      title: 'Unrecognized Qualifications & Missing Records',
      description:
        'Skilled engineers, clinicians, educators, and developers often leave behind physical diplomas or face lengthy equivalency delays. TalentBridge separates self-declared skills from structured evidence and independent assessments so employers see verified capability.',
    },
    {
      index: '02.',
      title: 'Legal, Banking & Compliance Barriers',
      description:
        'Navigating work permits, statutory banking rights, and remote contracting compliance across host countries creates unnecessary exclusion. Our country-by-country Legal & Financial Resource Centre clarifies pathways in plain language.',
    },
    {
      index: '03.',
      title: 'Limited Professional Networks',
      description:
        'Up to 70% of professional roles are filled through referrals and sector familiarity. TalentBridge connects displaced talent directly with experienced industry mentors, hiring coalitions, and targeted career coaching.',
    },
  ];

  const workflowSteps = [
    {
      step: 'Step 1',
      title: 'Create a Structured Talent Profile',
      detail: 'Register your academic background, work history, portfolio projects, and private CV.',
    },
    {
      step: 'Step 2',
      title: 'Verify Skills Transparently',
      detail: 'Submit diplomas, practical evidence, and domain assessments across clear verification stages.',
    },
    {
      step: 'Step 3',
      title: 'Match with Vetted Opportunities',
      detail: 'Discover full-time, remote, internship, and fellowship roles ranked by real skill overlap.',
    },
    {
      step: 'Step 4',
      title: 'Partner with Mentors & AI Coaching',
      detail: 'Refine CVs, prepare interviews with Gemini AI coaching, and navigate host-country rights.',
    },
  ];

  const successStories = [
    {
      name: 'Amira Haddad',
      role: 'Structural BIM Engineer · Toronto, Canada',
      origin: 'Originally from Baghdad, Iraq',
      image: STORY_AMIRA_IMAGE,
      beforeAfter:
        'After 18 months working outside her field due to unrecognized transcripts, Amira documented her bridge engineering portfolio and completed a BIM competency review, securing a full-time structural role with licensing mentorship.',
    },
    {
      name: 'Tarek Al-Mansoor',
      role: 'Full-Stack Software Engineer · Berlin, Germany',
      origin: 'Originally from Damascus, Syria',
      image: STORY_TAREK_IMAGE,
      beforeAfter:
        'Using TalentBridge skill assessments and German Basiskonto financial guidance, Tarek translated 5 years of Arabic-market product engineering into a verified European portfolio and joined a civic technology team.',
    },
    {
      name: 'Nadia Wanjiku',
      role: 'Public Health Data Analyst · Nairobi, Kenya',
      origin: 'Originally from Juba, South Sudan',
      image: STORY_NADIA_IMAGE,
      beforeAfter:
        'With mentor feedback on DHIS2 epidemiology reporting and Class M work permit guidance, Nadia transitioned from volunteer data entry into a regional health informatics contract.',
    },
  ];

  return (
    <div className="bg-white text-slate-900">
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="text-xs font-semibold tracking-wide text-blue-700">
                TalentBridge · Unlocking Displaced Talent, Connecting Skills to Opportunities
              </div>
              <h1
                className="mt-3 font-display font-extrabold tracking-tight text-slate-900 text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)', lineHeight: 1.08 }}
              >
                Your Skills Deserve an Opportunity.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                TalentBridge connects skilled refugees and displaced professionals with verified skills pathways, global employment, industry mentors, and clear legal and financial guidance.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setRoute('register')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setRoute('opportunities')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <Compass className="w-4 h-4 text-blue-700" />
                  <span>Explore Opportunities</span>
                </button>
              </div>

              <div className="mt-7 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                <span>Supports UN Sustainable Development Goals</span>
                <span aria-hidden="true">·</span>
                <span>SDG 4, 8, 10, 16 & 17</span>
                <span aria-hidden="true">·</span>
                <span>Private Document Protection</span>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[300px]">
                <img
                  src={HERO_IMAGE}
                  alt="International engineers and professionals collaborating at a modern sunlit table"
                  referrerPolicy="no-referrer"
                  className="w-full h-full lg:h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/85 via-slate-900/40 to-transparent p-6 text-white">
                  <p className="text-sm font-semibold">
                    Talent Has No Borders. Opportunity Should Have No Barriers.
                  </p>
                  <p className="mt-1 text-xs text-slate-200">
                    Structured credential verification, skills matching, and cross-border career pathways.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column KPI Strip directly below hero */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white border border-slate-200 rounded-xl p-6">
            {stats.map((stat) => (
              <div key={stat.label} className="px-2">
                <div className="font-mono-num text-2xl sm:text-3xl font-bold text-blue-700 tabular-nums">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-900">{stat.label}</div>
                <div className="mt-0.5 text-xs text-slate-500">{stat.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Major Challenges */}
      <section className="py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <div className="text-xs font-semibold text-blue-700">Why TalentBridge Exists</div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Three systemic barriers blocking displaced professionals
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Millions of refugees hold degrees, technical certifications, and leadership backgrounds—yet face structural hurdles that keep skills idle.
              </p>
              <button
                type="button"
                onClick={() => setRoute('verification')}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                <span>See how Skills Verification works</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
              {challenges.map((item) => (
                <div key={item.index} className="py-6 flex flex-col sm:flex-row gap-4 sm:gap-8">
                  <div className="font-mono-num text-lg font-semibold text-blue-700 shrink-0">
                    {item.index}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How TalentBridge Works + UN SDG Alignment */}
      <section id="sdg-alignment" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-blue-700">Platform Architecture</div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              How TalentBridge connects capabilities to real employers
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {workflowSteps.map((s) => (
              <div key={s.step} className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="text-xs font-semibold text-blue-700">{s.step}</div>
                <h3 className="mt-2 text-base font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>

          {/* UN SDG Alignment Row */}
          <div className="mt-12 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  United Nations Sustainable Development Goals Alignment
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Every workflow on TalentBridge is designed around measurable inclusion outcomes.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRoute('legal')}
                className="text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
              >
                Explore Legal & Financial Centre →
              </button>
            </div>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {UN_SDGS.map((sdg) => (
                <div key={sdg.number}>
                  <div className="font-mono-num text-xs font-bold text-blue-700">{sdg.number}</div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">{sdg.title}</div>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{sdg.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Opportunities Preview */}
      <section className="py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-blue-700">Sample Demonstration Listings</div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Featured Career & Fellowship Opportunities
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Realistic demonstration roles labeled as sample listings until connected to live employer portals.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRoute('opportunities')}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Browse All Opportunities</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {opportunities.slice(0, 3).map((opp) => (
              <div key={opp.id} className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{opp.employmentType}</span>
                    <span aria-hidden="true">·</span>
                    <span>{opp.location}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900">{opp.title}</h3>
                  <div className="mt-1 text-sm font-medium text-blue-700">{opp.organization}</div>
                  <p className="mt-3 text-sm text-slate-600 line-clamp-3 leading-relaxed">{opp.description}</p>
                  <div className="mt-4 text-xs text-slate-500">
                    Skills: {opp.requiredSkills.slice(0, 4).join(' · ')}
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">Deadline {opp.deadline}</span>
                  <button
                    type="button"
                    onClick={() => setRoute('opportunities')}
                    className="px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    View & Match
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-blue-700">Impact Stories</div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              From displaced credentials to meaningful careers
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {successStories.map((story) => (
              <article key={story.name} className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                  <img
                    src={story.image}
                    alt={`${story.name}, ${story.role}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-slate-500">{story.origin}</div>
                    <h3 className="mt-1 text-lg font-semibold text-slate-900">{story.name}</h3>
                    <div className="text-xs font-medium text-blue-700">{story.role}</div>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">{story.beforeAfter}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Partners & Final CTA */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-xs font-semibold text-blue-700">Coalition Ecosystem</div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Built with humanitarian, legal, and hiring partners
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PARTNERS.map((partner) => (
              <div key={partner.name} className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <div className="text-sm font-semibold text-slate-900">{partner.name}</div>
                <div className="mt-1 text-xs font-medium text-blue-700">{partner.role}</div>
                <div className="mt-2 text-xs text-slate-500">{partner.region}</div>
              </div>
            ))}
          </div>

          {/* Closing Banner */}
          <div className="mt-14 bg-blue-700 rounded-2xl p-8 sm:p-10 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                Talent Has No Borders. Opportunity Should Have No Barriers.
              </h2>
              <p className="mt-2 text-sm sm:text-base text-blue-100 max-w-2xl">
                Register your skills, prepare with our Gemini-powered AI Career Assistant, or connect with an industry mentor today.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setRoute('dashboard')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-blue-800 bg-white rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Open Candidate Dashboard</span>
              </button>
              <button
                type="button"
                onClick={() => setRoute('assistant')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-800 border border-blue-500 rounded-lg hover:bg-blue-900 transition-colors whitespace-nowrap"
              >
                <Users className="w-4 h-4" />
                <span>Try AI Career Assistant</span>
              </button>
              <button
                type="button"
                onClick={() => setRoute('admin')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-blue-100 border border-blue-400 rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Console</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
