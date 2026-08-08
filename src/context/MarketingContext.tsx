import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Campaign, Lead, SavedContent, ThemeMode, Toast, ActiveTab } from '../types';
import { INITIAL_CAMPAIGNS, INITIAL_LEADS, INITIAL_CONTENT } from '../data/initialData';

interface MarketingContextType {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  
  // Theme
  theme: ThemeMode;
  toggleTheme: () => void;
  
  // Data
  campaigns: Campaign[];
  leads: Lead[];
  savedContent: SavedContent[];
  
  // Campaign Actions
  addCampaign: (campaign: Omit<Campaign, 'id' | 'createdAt'>) => void;
  updateCampaign: (id: string, campaign: Partial<Campaign>) => void;
  deleteCampaign: (id: string) => void;
  
  // Lead Actions
  addLead: (lead: Omit<Lead, 'id' | 'createdAt'>) => void;
  updateLead: (id: string, lead: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  
  // Content Actions
  saveContentItem: (content: Omit<SavedContent, 'id' | 'createdAt'>) => void;
  updateContentItem: (id: string, content: Partial<SavedContent>) => void;
  deleteContentItem: (id: string) => void;
  
  // Data Management
  resetDemoData: () => void;
  clearAllData: () => void;
  
  // Toast
  toasts: Toast[];
  showToast: (message: string, type?: Toast['type']) => void;
  removeToast: (id: string) => void;
}

const MarketingContext = createContext<MarketingContextType | undefined>(undefined);

const CAMPAIGNS_KEY = 'mkt_app_campaigns_v1';
const LEADS_KEY = 'mkt_app_leads_v1';
const CONTENT_KEY = 'mkt_app_content_v1';
const THEME_KEY = 'mkt_app_theme_v1';

export const MarketingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Theme state
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    showToast(`Switched to ${theme === 'light' ? 'Dark' : 'Light'} theme`, 'info');
  };

  // Campaigns state
  const [campaigns, setCampaigns] = useState<Campaign[]>(() => {
    try {
      const saved = localStorage.getItem(CAMPAIGNS_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse campaigns', e);
    }
    return INITIAL_CAMPAIGNS;
  });

  useEffect(() => {
    localStorage.setItem(CAMPAIGNS_KEY, JSON.stringify(campaigns));
  }, [campaigns]);

  // Leads state
  const [leads, setLeads] = useState<Lead[]>(() => {
    try {
      const saved = localStorage.getItem(LEADS_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse leads', e);
    }
    return INITIAL_LEADS;
  });

  useEffect(() => {
    localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
  }, [leads]);

  // Saved Content state
  const [savedContent, setSavedContent] = useState<SavedContent[]>(() => {
    try {
      const saved = localStorage.getItem(CONTENT_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse saved content', e);
    }
    return INITIAL_CONTENT;
  });

  useEffect(() => {
    localStorage.setItem(CONTENT_KEY, JSON.stringify(savedContent));
  }, [savedContent]);

  // Toast Helper
  const showToast = (message: string, type: Toast['type'] = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Campaign Handlers
  const addCampaign = (campaignData: Omit<Campaign, 'id' | 'createdAt'>) => {
    const newCamp: Campaign = {
      ...campaignData,
      id: 'camp-' + Date.now(),
      createdAt: new Date().toISOString(),
      spent: campaignData.spent ?? 0,
      reach: campaignData.reach ?? 0,
      clicks: campaignData.clicks ?? 0,
      leadsGenerated: campaignData.leadsGenerated ?? 0,
    };
    setCampaigns((prev) => [newCamp, ...prev]);
    showToast(`Campaign "${newCamp.name}" saved successfully!`, 'success');
  };

  const updateCampaign = (id: string, updatedFields: Partial<Campaign>) => {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updatedFields } : c))
    );
    showToast('Campaign updated successfully!', 'success');
  };

  const deleteCampaign = (id: string) => {
    const target = campaigns.find((c) => c.id === id);
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
    showToast(`Campaign "${target?.name || 'Item'}" deleted.`, 'info');
  };

  // Lead Handlers
  const addLead = (leadData: Omit<Lead, 'id' | 'createdAt'>) => {
    const newLead: Lead = {
      ...leadData,
      id: 'lead-' + Date.now(),
      createdAt: new Date().toISOString(),
    };
    setLeads((prev) => [newLead, ...prev]);
    showToast(`Lead "${newLead.name}" added successfully!`, 'success');
  };

  const updateLead = (id: string, updatedFields: Partial<Lead>) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, ...updatedFields } : l))
    );
    showToast('Lead updated successfully!', 'success');
  };

  const deleteLead = (id: string) => {
    const target = leads.find((l) => l.id === id);
    setLeads((prev) => prev.filter((l) => l.id !== id));
    showToast(`Lead "${target?.name || 'Contact'}" removed.`, 'info');
  };

  // Saved Content Handlers
  const saveContentItem = (contentData: Omit<SavedContent, 'id' | 'createdAt'>) => {
    const newContent: SavedContent = {
      ...contentData,
      id: 'content-' + Date.now(),
      createdAt: new Date().toISOString(),
    };
    setSavedContent((prev) => [newContent, ...prev]);
    showToast('Marketing content saved to library!', 'success');
  };

  const updateContentItem = (id: string, updatedFields: Partial<SavedContent>) => {
    setSavedContent((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updatedFields } : c))
    );
    showToast('Content updated successfully!', 'success');
  };

  const deleteContentItem = (id: string) => {
    setSavedContent((prev) => prev.filter((c) => c.id !== id));
    showToast('Content removed from library.', 'info');
  };

  // Data Management
  const resetDemoData = () => {
    setCampaigns(INITIAL_CAMPAIGNS);
    setLeads(INITIAL_LEADS);
    setSavedContent(INITIAL_CONTENT);
    showToast('Demo data restored successfully!', 'info');
  };

  const clearAllData = () => {
    setCampaigns([]);
    setLeads([]);
    setSavedContent([]);
    localStorage.removeItem(CAMPAIGNS_KEY);
    localStorage.removeItem(LEADS_KEY);
    localStorage.removeItem(CONTENT_KEY);
    showToast('All local storage data has been cleared.', 'warning');
  };

  return (
    <MarketingContext.Provider
      value={{
        activeTab,
        setActiveTab,
        theme,
        toggleTheme,
        campaigns,
        leads,
        savedContent,
        addCampaign,
        updateCampaign,
        deleteCampaign,
        addLead,
        updateLead,
        deleteLead,
        saveContentItem,
        updateContentItem,
        deleteContentItem,
        resetDemoData,
        clearAllData,
        toasts,
        showToast,
        removeToast,
      }}
    >
      {children}
    </MarketingContext.Provider>
  );
};

export const useMarketing = () => {
  const context = useContext(MarketingContext);
  if (!context) {
    throw new Error('useMarketing must be used within a MarketingProvider');
  }
  return context;
};
