import React from 'react';
import {
  Award,
  Briefcase,
  LayoutDashboard,
  LogIn,
  LogOut,
  MessageSquare,
  Scale,
  Shield,
  UserPlus,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ViewRoute } from '../types';

interface WorkspaceShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const WORKSPACE_NAV: { label: string; route: ViewRoute; icon: React.ComponentType<{ className?: string }> }[] = [
  { label: 'Candidate Dashboard', route: 'dashboard', icon: LayoutDashboard },
  { label: 'Profile & Registration', route: 'register', icon: UserPlus },
  { label: 'Skills Verification', route: 'verification', icon: Award },
  { label: 'Job Opportunities', route: 'opportunities', icon: Briefcase },
  { label: 'Mentorship & Networks', route: 'mentorship', icon: Users },
  { label: 'Legal & Finance Guide', route: 'legal', icon: Scale },
  { label: 'AI Career Assistant', route: 'assistant', icon: MessageSquare },
  { label: 'Admin Dashboard', route: 'admin', icon: Shield },
];

export function WorkspaceShell({ title, subtitle, children }: WorkspaceShellProps) {
  const {
    route,
    setRoute,
    user,
    isRealAdmin,
    isDemoMode,
    signInWithGoogle,
    signOutUser,
    candidateProfile,
  } = useApp();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
          {/* Desktop Sidebar */}
          <aside className="w-full lg:w-64 shrink-0 bg-white border border-slate-200 rounded-xl p-4">
            <div className="pb-3 mb-3 border-b border-slate-100">
              <div className="text-xs font-medium text-slate-500">Active Workspace</div>
              <div className="mt-1 text-sm font-semibold text-slate-900 truncate">
                {candidateProfile?.fullName || user?.displayName || 'Guest Evaluator'}
              </div>
              <div className="mt-0.5 text-xs text-slate-500">
                {isDemoMode
                  ? 'Local Demo Preview'
                  : isRealAdmin
                    ? 'Cloud Synced · Admin'
                    : 'Cloud Synced · Candidate'}
              </div>
            </div>

            <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0" aria-label="Workspace navigation">
              {WORKSPACE_NAV.map((item) => {
                const Icon = item.icon;
                const active = route === item.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => setRoute(item.route)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors text-left ${
                      active
                        ? 'bg-blue-50 text-blue-700 font-semibold'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-blue-700' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-4 pt-4 border-t border-slate-100">
              {user ? (
                <button
                  type="button"
                  onClick={signOutUser}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              ) : (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={signInWithGoogle}
                    className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Sign In with Google</span>
                  </button>
                  <p className="text-[11px] text-slate-500 leading-snug">
                    Demo data is saved locally. Sign in with Google to persist profiles and verifications to Firebase.
                  </p>
                </div>
              )}
            </div>
          </aside>

          {/* Main Workspace Content */}
          <main className="flex-1 min-w-0 w-full">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <div className="text-xs font-medium text-slate-500">
                  TalentBridge <span aria-hidden="true">/</span> {title}
                </div>
                <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  {title}
                </h1>
                <p className="mt-1 text-sm text-slate-600 max-w-2xl">{subtitle}</p>
              </div>
              {isDemoMode && (
                <div className="px-3 py-2 rounded-lg bg-blue-50 border border-blue-200 text-xs text-blue-900 max-w-xs">
                  Demo Mode active using local sample data. Connect Google Sign-In for cloud persistence.
                </div>
              )}
            </div>
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
