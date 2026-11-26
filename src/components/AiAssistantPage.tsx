import React, { useState } from 'react';
import {
  AlertCircle,
  Briefcase,
  Check,
  Copy,
  FileText,
  FolderKanban,
  Layers,
  MessageSquare,
  Send,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { WorkspaceShell } from './WorkspaceShell';

type AssistantMode =
  | 'cv'
  | 'skills'
  | 'interview'
  | 'cover_letter'
  | 'career_paths'
  | 'portfolio'
  | 'general';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const ASSISTANT_MODES: {
  id: AssistantMode;
  label: string;
  starterPrompt: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'cv',
    label: 'Improve CV',
    starterPrompt: 'Review my background and rewrite 4 impact-driven CV bullet points tailored for international employers.',
    icon: FileText,
  },
  {
    id: 'skills',
    label: 'Identify Skills',
    starterPrompt: 'Identify my strongest transferable skills and recommend 3 practical micro-skills that boost employability.',
    icon: Layers,
  },
  {
    id: 'interview',
    label: 'Interview Prep',
    starterPrompt: 'Give me 3 realistic interview questions for my field and help me structure STAR-method answers, including explaining relocation gaps.',
    icon: MessageSquare,
  },
  {
    id: 'cover_letter',
    label: 'Write Cover Letter',
    starterPrompt: 'Draft a concise, confident cover letter for a role matching my skills and experience.',
    icon: Sparkles,
  },
  {
    id: 'career_paths',
    label: 'Career Paths',
    starterPrompt: 'Suggest 3 realistic bridge roles and long-term career pathways in my host country or remote global market.',
    icon: Briefcase,
  },
  {
    id: 'portfolio',
    label: 'Portfolio Prep',
    starterPrompt: 'Help me structure a clear 2-project portfolio case study even if prior employer files are unavailable.',
    icon: FolderKanban,
  },
];

export function AiAssistantPage() {
  const { candidateProfile } = useApp();

  const [mode, setMode] = useState<AssistantMode>('cv');
  const [includeProfile, setIncludeProfile] = useState(true);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Welcome to the TalentBridge AI Career Assistant. Choose a focus area above or ask any question about CV improvements, interview preparation, cover letters, skill gaps, career pathways, or portfolio case studies.',
    },
  ]);

  const sendMessage = async (textToSend: string, activeMode: AssistantMode = mode) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          mode: activeMode,
          candidateProfile:
            includeProfile && candidateProfile
              ? {
                  fullName: candidateProfile.fullName,
                  professionalField: candidateProfile.professionalField,
                  yearsExperience: candidateProfile.yearsExperience,
                  educationLevel: candidateProfile.educationLevel,
                  countryOfOrigin: candidateProfile.countryOfOrigin,
                  currentCountry: candidateProfile.currentCountry,
                  skills: candidateProfile.skills,
                  softSkills: candidateProfile.softSkills,
                  bio: candidateProfile.bio,
                  cvSummary: candidateProfile.cvSummary,
                }
              : undefined,
          history: nextHistory
            .filter((m) => m.id !== 'welcome')
            .slice(-8)
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        setErrorMsg(data.error || 'Unable to generate a response from the AI Career Assistant.');
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          content: data.reply as string,
        },
      ]);
    } catch {
      setErrorMsg('Network error reaching the AI Career Assistant server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (id: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <WorkspaceShell
      title="AI Career Assistant"
      subtitle="Personalized coaching powered by Google Gemini on the server—helping refine CVs, prepare interviews, write cover letters, and map career pathways."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Coaching Modes & Context */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-slate-900">Coaching Focus Areas</h2>
            <p className="mt-1 text-xs text-slate-500">
              Select a specialty to tailor responses or launch a starter prompt.
            </p>
            <div className="mt-4 space-y-2">
              {ASSISTANT_MODES.map((m) => {
                const Icon = m.icon;
                const active = mode === m.id;
                return (
                  <div key={m.id} className="space-y-1">
                    <button
                      type="button"
                      onClick={() => setMode(m.id)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${
                        active
                          ? 'bg-blue-50 text-blue-800 border-blue-200 font-semibold'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-blue-700" />
                        <span>{m.label}</span>
                      </span>
                      {active && (
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            void sendMessage(m.starterPrompt, m.id);
                          }}
                          className="text-[11px] font-semibold text-blue-700 hover:underline cursor-pointer"
                        >
                          Run Prompt →
                        </span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={includeProfile}
                onChange={(e) => setIncludeProfile(e.target.checked)}
                className="mt-0.5"
              />
              <div>
                <div className="text-xs font-semibold text-slate-900">
                  Attach Profile Context
                </div>
                <div className="mt-0.5 text-xs text-slate-500">
                  {candidateProfile
                    ? `Sharing ${candidateProfile.fullName}'s field (${candidateProfile.professionalField}) and ${candidateProfile.skills.length} skills.`
                    : 'No candidate profile found yet.'}
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* Right Conversation Panel */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl flex flex-col min-h-[560px] max-h-[720px]">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Career Coaching Session · {ASSISTANT_MODES.find((m) => m.id === mode)?.label}
              </h2>
              <p className="text-xs text-slate-500">
                Practical, plain-language guidance tailored to displaced professionals.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const starter = ASSISTANT_MODES.find((m) => m.id === mode)?.starterPrompt;
                if (starter) void sendMessage(starter, mode);
              }}
              disabled={loading}
              className="px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 whitespace-nowrap shrink-0"
            >
              Use Suggested Prompt
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-blue-700 text-white'
                      : 'bg-slate-50 border border-slate-200 text-slate-800'
                  }`}
                >
                  <div>{msg.content}</div>
                  {msg.role === 'assistant' && msg.id !== 'welcome' && (
                    <div className="mt-2 pt-2 border-t border-slate-200/70 flex justify-end">
                      <button
                        type="button"
                        onClick={() => void handleCopy(msg.id, msg.content)}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-slate-900"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-500">
                  Drafting tailored career guidance...
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs sm:text-sm text-red-800">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input, mode);
            }}
            className="p-4 border-t border-slate-200 flex items-end gap-3"
          >
            <textarea
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  void sendMessage(input, mode);
                }
              }}
              placeholder="Ask about rewriting your CV, preparing for a technical interview, or writing a cover letter..."
              className="flex-1 px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-700 resize-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-50 shrink-0"
            >
              <Send className="w-4 h-4" />
              <span>Send</span>
            </button>
          </form>
        </div>
      </div>
    </WorkspaceShell>
  );
}
