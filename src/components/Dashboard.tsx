import React from 'react';
import { useMarketing } from '../context/MarketingContext';
import {
  Megaphone,
  CheckCircle2,
  Users,
  Eye,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Plus,
  DollarSign,
  Share2,
  BookmarkCheck,
} from 'lucide-react';
import { motion } from 'motion/react';

export const Dashboard: React.FC = () => {
  const { campaigns, leads, savedContent, setActiveTab } = useMarketing();

  // Metrics Calculations
  const totalCampaigns = campaigns.length;
  const activeCampaigns = campaigns.filter((c) => c.status === 'Active').length;
  const totalLeads = leads.length;
  const totalReach = campaigns.reduce((acc, c) => acc + (c.reach || 0), 0);
  const totalBudget = campaigns.reduce((acc, c) => acc + (c.budget || 0), 0);
  const convertedLeads = leads.filter((l) => l.status === 'Converted').length;
  const conversionRate = totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(1) : '0';

  // Platform Distribution
  const platformCounts: Record<string, number> = {};
  campaigns.forEach((c) => {
    platformCounts[c.platform] = (platformCounts[c.platform] || 0) + 1;
  });

  const topPlatforms = Object.entries(platformCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  // Recent Active Campaigns
  const activeList = campaigns.filter((c) => c.status === 'Active').slice(0, 3);
  // Recent Leads
  const recentLeads = [...leads].reverse().slice(0, 4);

  return (
    <div className="space-y-6 pb-12">
      {/* Top Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 p-6 md:p-8 text-white shadow-xl shadow-indigo-500/10"
      >
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Small Business Growth Engine</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight mb-2">
            Supercharge Your Marketing Results
          </h1>
          <p className="text-indigo-100 text-sm md:text-base leading-relaxed mb-6">
            Create high-converting social captions, track active campaign reach, and convert new customer leads all in one place.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveTab('content-creator')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-indigo-700 font-bold text-sm shadow-md hover:bg-indigo-50 transition-all active:scale-95"
            >
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>Generate Caption</span>
            </button>
            <button
              onClick={() => setActiveTab('campaigns')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-800/60 hover:bg-indigo-800/80 text-white font-semibold text-sm border border-white/20 transition-all active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>New Campaign</span>
            </button>
          </div>
        </div>

        {/* Decorative background shapes */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 -mb-10 w-48 h-48 rounded-full bg-purple-500/20 blur-xl pointer-events-none" />
      </motion.div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Total Campaigns */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Total Campaigns
            </span>
            <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <Megaphone className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
              {totalCampaigns}
            </span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              ${totalBudget.toLocaleString()} budget
            </span>
          </div>
        </motion.div>

        {/* Active Campaigns */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Active Campaigns
            </span>
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
              {activeCampaigns}
            </span>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-md">
              Live Now
            </span>
          </div>
        </motion.div>

        {/* Total Reach */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Total Reach
            </span>
            <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400">
              <Eye className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
              {totalReach >= 1000 ? `${(totalReach / 1000).toFixed(1)}k` : totalReach}
            </span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Impressions
            </span>
          </div>
        </motion.div>

        {/* Total Leads */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md transition-all"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Total Leads
            </span>
            <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">
              {totalLeads}
            </span>
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              {conversionRate}% Conv. Rate
            </span>
          </div>
        </motion.div>
      </div>

      {/* Main Charts & Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Campaign Performance Visual Chart Card */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Campaign Performance Metrics
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Audience reach vs generated leads across top campaigns
              </p>
            </div>
            <button
              onClick={() => setActiveTab('campaigns')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {campaigns.length === 0 ? (
            <div className="py-12 text-center text-slate-500 dark:text-slate-400">
              <Megaphone className="w-10 h-10 mx-auto mb-3 opacity-40" />
              <p className="text-sm font-medium">No campaign performance data available.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {campaigns.slice(0, 4).map((camp) => {
                const maxReach = Math.max(...campaigns.map((c) => c.reach || 1), 100);
                const reachPercent = Math.min(100, Math.round(((camp.reach || 0) / maxReach) * 100));

                return (
                  <div key={camp.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                    <div className="flex items-center justify-between text-xs font-medium mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-800 dark:text-slate-200">
                          {camp.name}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-100 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300">
                          {camp.platform}
                        </span>
                      </div>
                      <div className="text-slate-500 dark:text-slate-400 flex items-center gap-3">
                        <span>{camp.reach.toLocaleString()} Reach</span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          {camp.leadsGenerated} Leads
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${reachPercent}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Quick Metrics Bar at Bottom */}
          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 text-center gap-2">
            <div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Avg. Budget/Camp
              </p>
              <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                ${totalCampaigns > 0 ? (totalBudget / totalCampaigns).toFixed(0) : 0}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Total Leads Closed
              </p>
              <p className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                {convertedLeads}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Saved Captions
              </p>
              <p className="text-sm font-extrabold text-purple-600 dark:text-purple-400">
                {savedContent.length}
              </p>
            </div>
          </div>
        </div>

        {/* Active Platforms & Quick Actions Sidebar */}
        <div className="space-y-6">
          {/* Active Campaigns Highlights */}
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <h3 className="font-bold text-slate-900 dark:text-white text-base mb-4 flex items-center justify-between">
              <span>Active Campaigns</span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                {activeList.length} Live
              </span>
            </h3>

            {activeList.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 py-4 text-center">
                No active campaigns right now.
              </p>
            ) : (
              <div className="space-y-3">
                {activeList.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-800/40"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        {item.name}
                      </span>
                      <span className="text-[10px] font-medium text-indigo-600 dark:text-indigo-400">
                        {item.platform}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions Shortcuts */}
          <div className="p-6 rounded-2xl bg-slate-900 text-white shadow-md">
            <h3 className="font-bold text-sm mb-3 flex items-center gap-2 text-indigo-300">
              <Sparkles className="w-4 h-4" />
              <span>Quick Shortcuts</span>
            </h3>
            <div className="space-y-2">
              <button
                onClick={() => setActiveTab('content-creator')}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Draft New Marketing Post</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
              </button>

              <button
                onClick={() => setActiveTab('leads')}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Log New Customer Lead</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
              </button>

              <button
                onClick={() => setActiveTab('content-library')}
                className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium transition-colors"
              >
                <span className="flex items-center gap-2">
                  <BookmarkCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>Browse Saved Captions ({savedContent.length})</span>
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Leads Feed */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              Recent Customer Leads
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Latest prospects and inquiries from campaigns
            </p>
          </div>
          <button
            onClick={() => setActiveTab('leads')}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            <span>Manage Leads ({leads.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {recentLeads.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400 py-6 text-center">
            No leads recorded yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {recentLeads.map((lead) => (
              <div
                key={lead.id}
                className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-slate-900 dark:text-white text-sm">
                      {lead.name}
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        lead.status === 'Converted'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300'
                          : lead.status === 'Contacted'
                          ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300'
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-950/80 dark:text-amber-300'
                      }`}
                    >
                      {lead.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate mb-2">
                    {lead.contact}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-200/50 dark:border-slate-700/50 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">Source: {lead.source}</span>
                  {lead.dealValue ? (
                    <span className="font-bold text-slate-700 dark:text-slate-200">
                      ${lead.dealValue}
                    </span>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
