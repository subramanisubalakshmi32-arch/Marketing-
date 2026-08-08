import React, { useState } from 'react';
import { useMarketing } from '../context/MarketingContext';
import { ConfirmModal } from './ConfirmModal';
import {
  Settings as SettingsIcon,
  Moon,
  Sun,
  Trash2,
  RotateCcw,
  Download,
  Upload,
  Database,
  ShieldCheck,
  CheckCircle2,
  HardDrive,
} from 'lucide-react';

export const Settings: React.FC = () => {
  const {
    theme,
    toggleTheme,
    campaigns,
    leads,
    savedContent,
    resetDemoData,
    clearAllData,
    showToast,
  } = useMarketing();

  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  // Export Data to JSON file download
  const handleExportData = () => {
    const backupData = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      campaigns,
      leads,
      savedContent,
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(backupData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `marketpulse_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    showToast('Data exported successfully!', 'success');
  };

  // Import JSON file
  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], 'UTF-8');
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (parsed && (parsed.campaigns || parsed.leads || parsed.savedContent)) {
            if (parsed.campaigns) localStorage.setItem('mkt_app_campaigns_v1', JSON.stringify(parsed.campaigns));
            if (parsed.leads) localStorage.setItem('mkt_app_leads_v1', JSON.stringify(parsed.leads));
            if (parsed.savedContent) localStorage.setItem('mkt_app_content_v1', JSON.stringify(parsed.savedContent));
            showToast('Backup restored successfully! Reloading...', 'success');
            setTimeout(() => window.location.reload(), 1000);
          } else {
            showToast('Invalid backup file format.', 'error');
          }
        } catch (err) {
          showToast('Failed to parse import file.', 'error');
        }
      };
    }
  };

  // Calculate LocalStorage Size estimate
  const getStorageSizeKB = () => {
    let total = 0;
    for (const key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        total += (localStorage[key].length + key.length) * 2;
      }
    }
    return (total / 1024).toFixed(1);
  };

  return (
    <div className="max-w-4xl space-y-6 pb-12">
      {/* Theme Card */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">
          Appearance & Visual Theme
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Choose light or dark mode interface preference (saved in your browser).
        </p>

        <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-100 text-amber-600 dark:bg-slate-700 dark:text-amber-400">
              {theme === 'dark' ? <Moon className="w-5 h-5 text-indigo-400" /> : <Sun className="w-5 h-5" />}
            </div>
            <div>
              <p className="font-bold text-sm text-slate-900 dark:text-white">
                {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Current theme is {theme}
              </p>
            </div>
          </div>

          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition-all active:scale-95 shadow-sm"
          >
            Toggle Theme
          </button>
        </div>
      </div>

      {/* Local Data Storage Backup & Restore */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">
          Data Export & Backup
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Export your campaigns, saved captions, and leads as a JSON backup file to save offline or transfer.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          {/* Export button */}
          <button
            onClick={handleExportData}
            className="flex items-center justify-center gap-2 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-800 dark:text-slate-100 font-bold text-xs"
          >
            <Download className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>Download Data Backup (JSON)</span>
          </button>

          {/* Import button */}
          <label className="flex items-center justify-center gap-2 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-800 dark:text-slate-100 font-bold text-xs cursor-pointer">
            <Upload className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <span>Restore Backup File</span>
            <input
              type="file"
              accept=".json"
              onChange={handleImportData}
              className="hidden"
            />
          </label>
        </div>

        {/* Demo Data Reset */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
              Restore Demo Sample Data
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Populate initial sample campaigns, captions, and leads.
            </p>
          </div>
          <button
            onClick={() => setConfirmResetOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restore Sample</span>
          </button>
        </div>
      </div>

      {/* Storage Information & Purge */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900 dark:text-white text-base">
          Storage Status & Privacy
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
            <p className="text-[11px] text-slate-500 font-medium">Storage Engine</p>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 mt-0.5">
              <HardDrive className="w-3.5 h-3.5 text-indigo-500" />
              <span>Browser LocalStorage</span>
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
            <p className="text-[11px] text-slate-500 font-medium">Estimated Usage</p>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 mt-0.5">
              <Database className="w-3.5 h-3.5 text-amber-500" />
              <span>{getStorageSizeKB()} KB</span>
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60">
            <p className="text-[11px] text-slate-500 font-medium">Server Sync</p>
            <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 mt-0.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>100% Client-Side Private</span>
            </p>
          </div>
        </div>

        {/* Clear All LocalStorage Button */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-rose-600 dark:text-rose-400">
              Clear All Data
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Permanently delete all campaigns, saved captions, and lead entries from browser local storage.
            </p>
          </div>

          <button
            onClick={() => setConfirmClearOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-sm transition-all active:scale-95 shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All Data</span>
          </button>
        </div>
      </div>

      {/* Confirmation Dialogs */}
      <ConfirmModal
        isOpen={confirmClearOpen}
        title="Clear All Local Storage Data?"
        message="This will permanently delete all your campaigns, saved promotional copy, and leads stored on this device. This action cannot be undone."
        confirmText="Clear Everything"
        isDanger={true}
        onConfirm={clearAllData}
        onCancel={() => setConfirmClearOpen(false)}
      />

      <ConfirmModal
        isOpen={confirmResetOpen}
        title="Restore Demo Sample Data?"
        message="This will replace current local entries with initial sample marketing campaigns, captions, and customer leads."
        confirmText="Restore Demo Data"
        isDanger={false}
        onConfirm={resetDemoData}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
};
