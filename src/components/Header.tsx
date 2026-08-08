import React from 'react';
import { useMarketing } from '../context/MarketingContext';
import { Sun, Moon, Plus, Megaphone, Users, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  const { activeTab, setActiveTab, theme, toggleTheme } = useMarketing();

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard':
        return { title: 'Marketing Overview', subtitle: 'Track campaign reach, budget, and customer leads' };
      case 'campaigns':
        return { title: 'Campaign Management', subtitle: 'Create, organize, and analyze marketing initiatives' };
      case 'content-creator':
        return { title: 'AI Content Creator', subtitle: 'Generate promotional captions tailored for your business' };
      case 'content-library':
        return { title: 'Content Library', subtitle: 'Manage and copy your saved marketing captions' };
      case 'leads':
        return { title: 'Lead Management', subtitle: 'Organize and track customer interactions and deal pipeline' };
      case 'settings':
        return { title: 'App Settings', subtitle: 'Configure theme, manage storage, and export data' };
      default:
        return { title: 'MarketPulse', subtitle: 'Small Business Marketing Suite' };
    }
  };

  const page = getPageTitle();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-4 md:px-8 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {page.title}
        </h2>
        <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 hidden sm:block">
          {page.subtitle}
        </p>
      </div>

      <div className="flex items-center gap-2.5">
        {/* Quick Action Button based on tab */}
        {activeTab === 'dashboard' && (
          <button
            onClick={() => setActiveTab('campaigns')}
            className="flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-500/20 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Campaign</span>
            <span className="sm:hidden">New</span>
          </button>
        )}

        {activeTab === 'campaigns' && (
          <button
            onClick={() => {
              // Handled by campaign create modal trigger on campaigns view
              const event = new CustomEvent('open-new-campaign');
              window.dispatchEvent(event);
            }}
            className="flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-500/20 transition-all active:scale-95"
          >
            <Megaphone className="w-4 h-4" />
            <span>Create Campaign</span>
          </button>
        )}

        {activeTab === 'leads' && (
          <button
            onClick={() => {
              const event = new CustomEvent('open-new-lead');
              window.dispatchEvent(event);
            }}
            className="flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-500/20 transition-all active:scale-95"
          >
            <Users className="w-4 h-4" />
            <span>Add Lead</span>
          </button>
        )}

        {activeTab === 'content-library' && (
          <button
            onClick={() => setActiveTab('content-creator')}
            className="flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-500/20 transition-all active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Post</span>
          </button>
        )}

        {/* Theme Toggle Button for Mobile / Quick Access */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-600" />
          )}
        </button>
      </div>
    </header>
  );
};
