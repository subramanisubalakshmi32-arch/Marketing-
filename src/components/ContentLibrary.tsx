import React, { useState } from 'react';
import { useMarketing } from '../context/MarketingContext';
import { SavedContent, Tone, Platform } from '../types';
import { ConfirmModal } from './ConfirmModal';
import {
  BookmarkCheck,
  Search,
  Filter,
  Copy,
  Check,
  Edit2,
  Trash2,
  Sparkles,
  Hash,
  X,
  Share2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ContentLibrary: React.FC = () => {
  const { savedContent, updateContentItem, deleteContentItem, showToast, setActiveTab } =
    useMarketing();

  const [search, setSearch] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('All');
  const [selectedTone, setSelectedTone] = useState<string>('All');

  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Edit Modal
  const [editingContent, setEditingContent] = useState<SavedContent | null>(null);
  // Delete Confirm Modal
  const [deleteTarget, setDeleteTarget] = useState<SavedContent | null>(null);

  const handleCopy = (item: SavedContent) => {
    const textToCopy = `${item.caption}\n\n${item.hashtags.join(' ')}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(item.id);
    showToast('Caption copied to clipboard!', 'success');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingContent) return;

    updateContentItem(editingContent.id, {
      productName: editingContent.productName,
      caption: editingContent.caption,
      tone: editingContent.tone,
      platform: editingContent.platform,
    });

    setEditingContent(null);
  };

  const filtered = savedContent.filter((item) => {
    const matchesSearch =
      item.productName.toLowerCase().includes(search.toLowerCase()) ||
      item.caption.toLowerCase().includes(search.toLowerCase()) ||
      item.hashtags.some((h) => h.toLowerCase().includes(search.toLowerCase()));

    const matchesPlatform = selectedPlatform === 'All' || item.platform === selectedPlatform;
    const matchesTone = selectedTone === 'All' || item.tone === selectedTone;

    return matchesSearch && matchesPlatform && matchesTone;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search saved captions, products, hashtags..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5 overflow-x-auto">
          <select
            value={selectedPlatform}
            onChange={(e) => setSelectedPlatform(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none"
          >
            <option value="All">All Platforms</option>
            <option value="Instagram">Instagram</option>
            <option value="WhatsApp">WhatsApp</option>
            <option value="Facebook">Facebook</option>
            <option value="Email">Email</option>
            <option value="TikTok">TikTok</option>
            <option value="Twitter/X">Twitter/X</option>
            <option value="Other">Other</option>
          </select>

          <select
            value={selectedTone}
            onChange={(e) => setSelectedTone(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none"
          >
            <option value="All">All Tones</option>
            <option value="Friendly">Friendly</option>
            <option value="Professional">Professional</option>
            <option value="Fun">Fun</option>
            <option value="Premium">Premium</option>
            <option value="Urgent">Urgent</option>
          </select>

          <button
            onClick={() => setActiveTab('content-creator')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-all shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generate Post</span>
          </button>
        </div>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <BookmarkCheck className="w-12 h-12 mx-auto mb-3 text-slate-300 dark:text-slate-600" />
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
            No Saved Captions
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto mb-6">
            {search || selectedPlatform !== 'All' || selectedTone !== 'All'
              ? 'Try adjusting your search query or filters.'
              : 'Save generated marketing copy here so you can reuse or post them anytime.'}
          </p>
          <button
            onClick={() => setActiveTab('content-creator')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold shadow-md hover:bg-indigo-700 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Go to Content Creator</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300">
                    {item.platform}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-purple-50 text-purple-700 dark:bg-purple-950/80 dark:text-purple-300">
                    {item.tone}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-2 line-clamp-1">
                  {item.productName}
                </h3>

                {/* Caption preview */}
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs leading-relaxed whitespace-pre-wrap max-h-40 overflow-y-auto mb-3 font-sans">
                  {item.caption}
                </div>

                {/* Hashtags */}
                {item.hashtags && item.hashtags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {item.hashtags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold text-purple-600 dark:text-purple-400 bg-purple-50/60 dark:bg-purple-950/40 px-1.5 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                    {item.hashtags.length > 4 && (
                      <span className="text-[10px] text-slate-400">
                        +{item.hashtags.length - 4} more
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <button
                  onClick={() => handleCopy(item)}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold transition-all active:scale-95 ${
                    copiedId === item.id
                      ? 'bg-emerald-600 text-white'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  }`}
                >
                  {copiedId === item.id ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Caption</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => setEditingContent(item)}
                  className="p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setDeleteTarget(item)}
                  className="p-2 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Edit Content Modal */}
      <AnimatePresence>
        {editingContent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100"
            >
              <button
                onClick={() => setEditingContent(null)}
                className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-lg font-bold mb-4">Edit Saved Caption</h3>

              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Product Title
                  </label>
                  <input
                    type="text"
                    required
                    value={editingContent.productName}
                    onChange={(e) =>
                      setEditingContent({ ...editingContent, productName: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Caption Text
                  </label>
                  <textarea
                    rows={6}
                    required
                    value={editingContent.caption}
                    onChange={(e) =>
                      setEditingContent({ ...editingContent, caption: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingContent(null)}
                    className="px-4 py-2 text-sm font-medium rounded-xl border border-slate-300 dark:border-slate-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-sm font-bold rounded-xl bg-indigo-600 text-white hover:bg-indigo-700"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirm Modal */}
      <ConfirmModal
        isOpen={!!deleteTarget}
        title="Delete Saved Caption?"
        message={`Are you sure you want to remove "${deleteTarget?.productName}" from your library?`}
        confirmText="Delete"
        isDanger={true}
        onConfirm={() => {
          if (deleteTarget) deleteContentItem(deleteTarget.id);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
