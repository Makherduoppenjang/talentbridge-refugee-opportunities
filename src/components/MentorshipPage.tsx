import React, { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Globe, MessageSquarePlus, Search, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MENTORSHIP_IMAGE, NETWORKING_EVENTS } from '../data/seedData';
import type { Mentor } from '../types';
import { WorkspaceShell } from './WorkspaceShell';

export function MentorshipPage() {
  const {
    mentors,
    mentorshipRequests,
    requestMentorship,
    candidateProfile,
    rsvpEventIds,
    toggleEventRsvp,
  } = useApp();

  const [sectorFilter, setSectorFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const sectors = useMemo(
    () => ['All', ...Array.from(new Set(mentors.map((m) => m.sector)))],
    [mentors]
  );

  const filteredMentors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return mentors.filter((m) => {
      const matchesSector = sectorFilter === 'All' || m.sector === sectorFilter;
      const matchesSearch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.expertise.some((e) => e.toLowerCase().includes(q)) ||
        m.languages.some((l) => l.toLowerCase().includes(q));
      return matchesSector && matchesSearch;
    });
  }, [mentors, sectorFilter, searchQuery]);

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMentor || !topic.trim() || !message.trim()) return;
    setSubmitting(true);
    try {
      await requestMentorship(selectedMentor, topic.trim(), message.trim());
      setSelectedMentor(null);
      setTopic('');
      setMessage('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <WorkspaceShell
      title="Mentorship & Professional Networks"
      subtitle="Connect with experienced professionals across technology, engineering, healthcare, business, and education for career guidance and referrals."
    >
      {/* Editorial Banner */}
      <div className="mb-6 bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
          <div className="text-xs font-semibold text-blue-700">Peer & Executive Coaching</div>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 text-balance">
            Build trusted professional connections across borders
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Mentors volunteer 2–4 sessions per month to review portfolios, explain local licensing standards, conduct mock interviews, and open doors into host-country networks.
          </p>
          <div className="mt-4 flex flex-wrap gap-6 text-xs text-slate-600">
            <div>
              <span className="font-mono-num text-lg font-bold text-blue-700 tabular-nums">{mentors.length}</span>{' '}
              Active Mentors
            </div>
            <div>
              <span className="font-mono-num text-lg font-bold text-slate-900 tabular-nums">
                {mentorshipRequests.length}
              </span>{' '}
              Your Mentorship Connections
            </div>
            <div>
              <span className="font-mono-num text-lg font-bold text-slate-900 tabular-nums">
                {NETWORKING_EVENTS.length}
              </span>{' '}
              Upcoming Networking Clinics
            </div>
          </div>
        </div>
        <div className="lg:col-span-5 min-h-[210px] bg-slate-100">
          <img
            src={MENTORSHIP_IMAGE}
            alt="Executive mentor and displaced professional reviewing career materials together"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 bg-white border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {sectors.map((sector) => (
            <button
              key={sector}
              type="button"
              onClick={() => setSectorFilter(sector)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                sectorFilter === sector
                  ? 'bg-blue-700 text-white font-semibold'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {sector}
            </button>
          ))}
        </div>

        <div className="relative md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search expertise or language..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
          />
        </div>
      </div>

      {/* Mentor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMentors.map((mentor) => {
          const existingReq = mentorshipRequests.find(
            (r) =>
              r.mentorId === mentor.id &&
              (!candidateProfile || r.candidateId === candidateProfile.uid)
          );
          return (
            <article key={mentor.id} className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>{mentor.sector}</span>
                  <span aria-hidden="true">·</span>
                  <span>{mentor.country}</span>
                </div>
                <h3 className="mt-1.5 text-lg font-semibold text-slate-900">{mentor.name}</h3>
                <div className="text-sm font-medium text-blue-700">
                  {mentor.role}, {mentor.organization}
                </div>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{mentor.bio}</p>

                <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>Languages: {mentor.languages.join(', ')}</span>
                  </div>
                  <div>
                    <span className="font-medium text-slate-700">Focus:</span>{' '}
                    {mentor.expertise.join(' · ')}
                  </div>
                  <div className="text-slate-500">Availability: {mentor.availability}</div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                {existingReq ? (
                  <div className="flex items-center justify-between text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Request {existingReq.status}</span>
                    </span>
                    <span className="truncate max-w-[120px] text-slate-600 font-normal">{existingReq.topic}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMentor(mentor);
                      setTopic(`${mentor.sector} Career Guidance`);
                      setMessage('');
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors"
                  >
                    <MessageSquarePlus className="w-4 h-4" />
                    <span>Request Mentorship</span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Networking Events Section */}
      <section className="mt-10 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-200">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-700" />
              <span>Professional Networking Events & Career Clinics</span>
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Live virtual clinics covering credential recognition, contracting, and employer introductions.
            </p>
          </div>
        </div>

        <div className="mt-4 divide-y divide-slate-200">
          {NETWORKING_EVENTS.map((evt) => {
            const isRegistered = rsvpEventIds.includes(evt.id);
            return (
              <div key={evt.id} className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1 text-blue-700 font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      {evt.date}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{evt.format}</span>
                    <span aria-hidden="true">·</span>
                    <span>{evt.sector}</span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{evt.title}</h3>
                  <p className="text-sm text-slate-600">{evt.description}</p>
                  <div className="text-xs text-slate-500">Hosted by {evt.host}</div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleEventRsvp(evt.id)}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                    isRegistered
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                      : 'bg-white text-blue-700 border-blue-200 hover:bg-blue-50'
                  }`}
                >
                  {isRegistered ? 'RSVP Confirmed ✓' : 'RSVP to Attend'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Request Mentorship Modal */}
      {selectedMentor && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mentor-modal-title"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6">
            <h2 id="mentor-modal-title" className="text-lg font-bold text-slate-900">
              Request Mentorship with {selectedMentor.name}
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              {selectedMentor.role}, {selectedMentor.organization} · {selectedMentor.availability}
            </p>
            <form onSubmit={handleRequestSubmit} className="mt-4 space-y-4">
              <div>
                <label htmlFor="mentor-topic" className="block text-sm font-medium text-slate-800">
                  Discussion Topic
                </label>
                <input
                  id="mentor-topic"
                  type="text"
                  required
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                />
              </div>
              <div>
                <label htmlFor="mentor-msg" className="block text-sm font-medium text-slate-800">
                  Short Introduction & Goals
                </label>
                <textarea
                  id="mentor-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your background and 1–2 specific questions for your first session..."
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedMentor(null)}
                  className="px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
                >
                  {submitting ? 'Sending...' : 'Send Request'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </WorkspaceShell>
  );
}
