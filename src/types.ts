export type Platform = 'Instagram' | 'WhatsApp' | 'Facebook' | 'Email' | 'TikTok' | 'Twitter/X' | 'Google Ads' | 'Other';

export type CampaignStatus = 'Draft' | 'Active' | 'Completed';

export type Tone = 'Professional' | 'Friendly' | 'Fun' | 'Premium' | 'Urgent';

export type CTA = 'Shop Now' | 'Sign Up' | 'Contact Us' | 'DM to Order' | 'Visit Website' | 'Book Appointment' | 'Claim Offer';

export type LeadStatus = 'New' | 'Contacted' | 'Converted' | 'Lost';

export type LeadSource = 'Instagram' | 'Facebook' | 'WhatsApp' | 'Website' | 'Email' | 'Referral' | 'Event' | 'Other';

export interface Campaign {
  id: string;
  name: string;
  description: string;
  platform: Platform;
  startDate: string;
  endDate: string;
  budget: number;
  spent?: number;
  status: CampaignStatus;
  reach: number;
  clicks: number;
  leadsGenerated: number;
  createdAt: string;
}

export interface SavedContent {
  id: string;
  productName: string;
  targetAudience: string;
  promotionDetails: string;
  tone: Tone;
  cta: CTA;
  platform: Platform;
  caption: string;
  hashtags: string[];
  createdAt: string;
}

export interface Lead {
  id: string;
  name: string;
  contact: string;
  email?: string;
  phone?: string;
  source: LeadSource;
  status: LeadStatus;
  dealValue?: number;
  notes: string;
  createdAt: string;
}

export type ThemeMode = 'light' | 'dark';

export interface Toast {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
}

export type ActiveTab = 'dashboard' | 'campaigns' | 'content-creator' | 'content-library' | 'leads' | 'settings';
