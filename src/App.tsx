import React from 'react';
import { MarketingProvider, useMarketing } from './context/MarketingContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { MobileNav } from './components/MobileNav';
import { Dashboard } from './components/Dashboard';
import { Campaigns } from './components/Campaigns';
import { ContentCreator } from './components/ContentCreator';
import { ContentLibrary } from './components/ContentLibrary';
import { Leads } from './components/Leads';
import { Settings } from './components/Settings';
import { ToastContainer } from './components/ToastContainer';

const MainContent: React.FC = () => {
  const { activeTab } = useMarketing();

  const renderTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'campaigns':
        return <Campaigns />;
      case 'content-creator':
        return <ContentCreator />;
      case 'content-library':
        return <ContentLibrary />;
      case 'leads':
        return <Leads />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden font-sans transition-colors">
      {/* Desktop Navigation Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto px-4 md:px-8 py-6 max-w-7xl w-full mx-auto">
          {renderTab()}
        </main>

        {/* Mobile Navigation Bar */}
        <MobileNav />
      </div>

      {/* Floating Toast Alerts */}
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <MarketingProvider>
      <MainContent />
    </MarketingProvider>
  );
}
