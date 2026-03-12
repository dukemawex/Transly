import type { User, Project, Order, UsageData, Subscription, Invoice, PaginatedResponse } from './index';

// ─── Auth ────────────────────────────────────────────────────────────────────

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface SignupRequest {
  name: string;
  email: string;
  password: string;
  company?: string;
}

export interface SignupResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}

// ─── Projects ────────────────────────────────────────────────────────────────

export interface CreateProjectRequest {
  name: string;
  description?: string;
  type: string;
  sourceLanguage: string;
  targetLanguages: string[];
  quality: 'ai' | 'ai_human' | 'human';
  glossaryEnabled: boolean;
  tmEnabled: boolean;
}

export interface UpdateProjectRequest {
  name?: string;
  description?: string;
  status?: string;
}

export type ProjectsResponse = PaginatedResponse<Project>;

// ─── Orders ──────────────────────────────────────────────────────────────────

export type OrdersResponse = PaginatedResponse<Order>;

// ─── Usage ───────────────────────────────────────────────────────────────────

export type UsageResponse = UsageData;

// ─── Billing ─────────────────────────────────────────────────────────────────

export interface SubscriptionResponse extends Subscription {}

export interface InvoicesResponse {
  invoices: Invoice[];
}

export interface UpgradePlanRequest {
  plan: string;
  paymentMethodId?: string;
}

// ─── Admin ───────────────────────────────────────────────────────────────────

export interface AdminStats {
  totalUsers: number;
  activeUsers: number;
  totalProjects: number;
  mrr: number;
  mrrGrowth: number;
  wordsTranslated: number;
  newUsersToday: number;
}

// ─── Errors ──────────────────────────────────────────────────────────────────

export interface ApiErrorResponse {
  message: string;
  code?: string;
  errors?: Record<string, string[]>;
}
