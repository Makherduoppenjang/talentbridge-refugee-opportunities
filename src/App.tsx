import { AnimatePresence, motion } from 'motion/react';
import { AdminDashboardPage } from './components/AdminDashboardPage';
import { AiAssistantPage } from './components/AiAssistantPage';
import { CandidateDashboard } from './components/CandidateDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { LegalGuidancePage } from './components/LegalGuidancePage';
import { MentorshipPage } from './components/MentorshipPage';
import { Navbar } from './components/Navbar';
import { OpportunitiesPage } from './components/OpportunitiesPage';
import { RegistrationPage } from './components/RegistrationPage';
import { VerificationPage } from './components/VerificationPage';
import { AppProvider, useApp } from './context/AppContext';

function AppShell() {
  const { route, toast } = useApp();

  const renderRoute = () => {
    switch (route) {
      case 'home':
        return <HomePage />;
      case 'register':
        return <RegistrationPage />;
      case 'dashboard':
        return <CandidateDashboard />;
      case 'verification':
        return <VerificationPage />;
      case 'opportunities':
        return <OpportunitiesPage />;
      case 'mentorship':
        return <MentorshipPage />;
      case 'legal':
        return <LegalGuidancePage />;
      case 'assistant':
        return <AiAssistantPage />;
      case 'admin':
        return <AdminDashboardPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderRoute()}
          </motion.div>
        </AnimatePresence>
      </div>
      <Footer />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium shadow-md max-w-sm ${
            toast.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-900'
              : toast.type === 'info'
                ? 'bg-blue-50 border-blue-200 text-blue-900'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900'
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </ErrorBoundary>
  );
}
