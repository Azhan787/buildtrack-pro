// Shared types used across frontend and backend

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  meta?: PaginationMeta;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
}

export interface DashboardStats {
  totalRevenue: number;
  revenueGrowth: number;
  activeProjects: number;
  projectsGrowth: number;
  totalExpenses: number;
  expensesGrowth: number;
  teamMembers: number;
  membersGrowth: number;
  delayedProjects: number;
  completionRate: number;
  budgetUtilization: number;
  laborCosts: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}

export interface TimeSeriesData {
  date: string;
  value: number;
  label?: string;
}

export interface ProjectSummary {
  id: string;
  name: string;
  code: string;
  status: string;
  progress: number;
  budget: number;
  spent: number;
  startDate: string;
  endDate: string;
  teamSize: number;
  tasksCompleted: number;
  totalTasks: number;
}

export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: string;
  organizationId: string;
  organizationName: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface NavItem {
  title: string;
  href: string;
  icon: string;
  badge?: number;
  children?: NavItem[];
  roles?: string[];
}

export type ThemeMode = 'light' | 'dark' | 'system';
