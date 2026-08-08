import React, { useState } from 'react';
import { useMarketing } from '../context/MarketingContext';
import { Platform, Tone, CTA } from '../types';
import { generateMarketingCaption } from '../utils/captionGenerator';
import {
  Sparkles,
  Copy,
  RotateCcw,
  Bookmark,
  Check,
  Hash,
  Share2,
  Sliders,
  Send,
  MessageSquare,
  Instagram,
  Facebook,
  Mail,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ContentCreator: React.FC = () => {
  const { saveContentItem, showToast, setActiveTab } = useMarketing();

  // Form Fields
  const [productName, setProductName] = useState('Cold Brew Coffee Sampler');
  const [targetAudience, setTargetAudience] = useState('Coffee lovers & office workers');
  const [promotionDetails, setPromotionDetails] = useState('20% OFF summer flight this week only');
  const [tone, setTone] = useState<Tone>('Friendly');
  const [cta, setCta] = useState<CTA>('Shop Now');
  const [platform, setPlatform] = useState<Platform>('Instagram');

  // Generated Caption Output State
  const [generatedCaption, setGeneratedCaption] = useState<string>('');
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  // Generate Caption logic
  const handleGenerate = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const result = generateMarketingCaption({
      productName,
      targetAudience,
      promotionDetails,
      tone,
      cta,
      platform,
    });
    setGeneratedCaption(result.caption);
    setHashtags(result.hashtags);
    setCopied(false);
  };

  // Initial generate on load or when fields change if user wants
  React.useEffect(() => {
    handleGenerate();
  }, []);

  const handleCopy = () => {
    if (!generatedCaption) return;
    const fullText = `${generatedCaption}\n\n${hashtags.join(' ')}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    showToast('Caption and hashtags copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleClear = () => {
    setProductName('');
    setTargetAudience('');
    setPromotionDetails('');
    setGeneratedCaption('');
    setHashtags([]);
    showToast('Form cleared', 'info');
  };

  const handleSaveToLibrary = () => {
    if (!generatedCaption) {
      showToast('Please generate a caption before saving.', 'warning');
      return;
    }

    saveContentItem({
      productName: productName || 'Untitled Promotion',
      targetAudience: targetAudience || 'General Audience',
      promotionDetails,
      tone,
      cta,
      platform,
      caption: generatedCaption,
      hashtags,
    });
  };

  const tonesList: Tone[] = ['Friendly', 'Professional', 'Fun', 'Premium', 'Urgent'];
  const ctaList: CTA[] = [
    'Shop Now',
    'Sign Up',
    'Contact Us',
    'DM to Order',
    'Visit Website',
    'Book Appointment',
    'Claim Offer',
  ];
  const platformList: Platform[] = [
    'Instagram',
    'WhatsApp',
    'Facebook',
    'Email',
    'TikTok',
    'Twitter/X',
    'Other',
  ];

  return (
    <div className="space-y-6 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Inputs Column */}
        <div className="lg:col-span-6 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
          <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100 dark:border-slate-800">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Promotional Content Generator
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Input your deal details to create tailored marketing copy
              </p>
            </div>
          </div>

          <form onSubmit={handleGenerate} className="space-y-4">
            {/* Product/Service Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Product or Service Name *
              </label>
              <input
                type="text"
                required
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="e.g. Summer Coffee Box, Spa Massage Package"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Target Audience */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Target Audience
              </label>
              <input
                type="text"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                placeholder="e.g. Local professionals, Parents, Fitness enthusiasts"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Promotion Details */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Promotion or Offer Details
              </label>
              <textarea
                rows={2}
                value={promotionDetails}
                onChange={(e) => setPromotionDetails(e.target.value)}
                placeholder="e.g. 20% OFF, Buy 1 Get 1 Free, Free Delivery on $50+"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Platform Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Target Platform
              </label>
              <div className="flex flex-wrap gap-2">
                {platformList.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPlatform(p)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                      platform === p
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Tone Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Brand Tone
              </label>
              <div className="flex flex-wrap gap-2">
                {tonesList.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTone(t)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                      tone === t
                        ? 'bg-purple-600 border-purple-600 text-white shadow-sm'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Call to Action */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Call-To-Action (CTA)
              </label>
              <select
                value={cta}
                onChange={(e) => setCta(e.target.value as CTA)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {ctaList.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Buttons Row */}
            <div className="pt-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleClear}
                className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>

              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-sm font-bold shadow-md shadow-indigo-500/20 transition-all active:scale-95"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate Caption</span>
              </button>
            </div>
          </form>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-6 space-y-4">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300">
                  {platform} Preview
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Tone: {tone}
                </span>
              </div>
              <span className="text-xs font-bold text-purple-600 dark:text-purple-400">
                Ready to Copy
              </span>
            </div>

            {/* Caption Text Box */}
            {!generatedCaption ? (
              <div className="p-12 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-slate-400">
                <Sparkles className="w-8 h-8 mx-auto mb-2 text-indigo-400 opacity-60" />
                <p className="text-xs font-medium">
                  Fill in the fields on the left and click "Generate Caption" to preview ready-to-use copy.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-slate-800 dark:text-slate-100 text-sm leading-relaxed whitespace-pre-wrap font-sans">
                  {generatedCaption}
                </div>

                {/* Hashtags display */}
                {hashtags.length > 0 && (
                  <div className="p-3 rounded-xl bg-purple-50/50 dark:bg-purple-950/30 border border-purple-100 dark:border-purple-900/40">
                    <p className="text-xs font-bold text-purple-700 dark:text-purple-300 mb-1.5 flex items-center gap-1">
                      <Hash className="w-3.5 h-3.5" /> Suggested Hashtags
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {hashtags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded text-[11px] font-semibold bg-white dark:bg-slate-800 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Main Output Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={handleCopy}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-bold text-xs transition-all active:scale-95 shadow-sm ${
                      copied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/20'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Caption & Hashtags</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleSaveToLibrary}
                    className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-bold text-xs bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-all active:scale-95"
                  >
                    <Bookmark className="w-4 h-4 text-amber-500" />
                    <span>Save Content</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Quick Tips Box */}
          <div className="p-5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 text-indigo-900 dark:text-indigo-200">
            <h4 className="font-bold text-xs mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Small Business Marketing Tip</span>
            </h4>
            <p className="text-xs text-indigo-800/80 dark:text-indigo-300/80 leading-relaxed">
              Including a clear, direct Call-To-Action like "DM to Order" or "Tap Link in Bio" increases customer response rate by up to 35% on social platforms!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
