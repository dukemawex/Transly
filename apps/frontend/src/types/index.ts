export type ProjectStatus = 'draft' | 'pending' | 'in_progress' | 'completed' | 'failed';
export type ProjectType = 'document' | 'website' | 'software' | 'marketing' | 'legal';
export type QualityLevel = 'ai' | 'ai_human' | 'human';
export type OrderStatus = 'pending' | 'processing' | 'delivered' | 'cancelled';
export type UserRole = 'user' | 'admin';
export type PlanType = 'free' | 'pro' | 'business' | 'enterprise';

export interface User {
  id: string;
  name: string;
  email: string;
  company?: string;
  role: UserRole;
  plan: PlanType;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  status: ProjectStatus;
  type?: ProjectType;
  quality?: QualityLevel;
  sourceLanguage: string;
  targetLanguages: string[];
  wordCount: number;
  translatedWordCount: number;
  estimatedCost?: number;
  glossaryEnabled?: boolean;
  tmEnabled?: boolean;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  projectId: string;
  projectName: string;
  status: OrderStatus;
  wordCount: number;
  amount: number;
  currency: string;
  sourceLanguage: string;
  targetLanguages: string[];
  quality: QualityLevel;
  userId: string;
  createdAt: string;
  updatedAt: string;
  deliveredAt?: string;
}

export interface UsagePeriod {
  wordsUsed: number;
  wordLimit: number;
  periodStart: string;
  periodEnd: string;
  daysRemaining: number;
}

export interface MonthlyUsage {
  month: string;
  words: number;
  cost: number;
}

export interface LanguageUsage {
  language: string;
  words: number;
  percentage: number;
}

export interface UsageData {
  currentPeriod: UsagePeriod;
  monthly: MonthlyUsage[];
  topLanguages: LanguageUsage[];
}

export interface Subscription {
  id: string;
  plan: PlanType;
  status: 'active' | 'cancelled' | 'past_due' | 'trialing';
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  wordLimit: number;
  price: number | null;
}

export interface Invoice {
  id: string;
  date: string;
  amount: number;
  currency: string;
  status: 'paid' | 'open' | 'void' | 'uncollectible';
  pdfUrl?: string;
}

export interface ApiKey {
  id: string;
  name: string;
  keyPreview: string;
  createdAt: string;
  lastUsedAt?: string;
  isActive: boolean;
}

export interface Glossary {
  id: string;
  name: string;
  sourceLanguage: string;
  targetLanguage: string;
  entries: GlossaryEntry[];
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface GlossaryEntry {
  source: string;
  target: string;
  description?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
