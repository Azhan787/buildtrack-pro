// Application-wide constants

export const APP_NAME = 'BuildTrack Pro';
export const APP_DESCRIPTION = 'Enterprise Construction Management Platform';
export const APP_VERSION = '1.0.0';

export const ROLES = {
  OWNER: 'OWNER',
  ADMIN: 'ADMIN',
  MANAGER: 'MANAGER',
  MEMBER: 'MEMBER',
  VIEWER: 'VIEWER',
  CLIENT: 'CLIENT',
} as const;

export const ROLE_HIERARCHY: Record<string, number> = {
  OWNER: 100,
  ADMIN: 80,
  MANAGER: 60,
  MEMBER: 40,
  VIEWER: 20,
  CLIENT: 10,
};

export const PROJECT_STATUSES = {
  PLANNING: { label: 'Planning', color: '#6366F1', bgColor: '#EEF2FF' },
  IN_PROGRESS: { label: 'In Progress', color: '#3B82F6', bgColor: '#EFF6FF' },
  ON_HOLD: { label: 'On Hold', color: '#F59E0B', bgColor: '#FFFBEB' },
  COMPLETED: { label: 'Completed', color: '#10B981', bgColor: '#ECFDF5' },
  CANCELLED: { label: 'Cancelled', color: '#EF4444', bgColor: '#FEF2F2' },
} as const;

export const TASK_STATUSES = {
  BACKLOG: { label: 'Backlog', color: '#94A3B8' },
  TODO: { label: 'To Do', color: '#6366F1' },
  IN_PROGRESS: { label: 'In Progress', color: '#3B82F6' },
  IN_REVIEW: { label: 'In Review', color: '#F59E0B' },
  COMPLETED: { label: 'Completed', color: '#10B981' },
  CANCELLED: { label: 'Cancelled', color: '#EF4444' },
} as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
} as const;

export const SUBSCRIPTION_PLANS = {
  FREE: {
    name: 'Free',
    price: 0,
    seats: 3,
    projects: 2,
    storage: '500MB',
    features: ['Basic project tracking', 'Task management', 'Team chat'],
  },
  STARTER: {
    name: 'Starter',
    price: 29,
    seats: 10,
    projects: 10,
    storage: '5GB',
    features: ['Everything in Free', 'Material tracking', 'Expense management', 'Basic reports', 'Client portal'],
  },
  PROFESSIONAL: {
    name: 'Professional',
    price: 79,
    seats: 50,
    projects: -1, // unlimited
    storage: '50GB',
    features: ['Everything in Starter', 'AI Copilot', 'Advanced analytics', 'Gantt charts', 'Custom roles', 'API access'],
  },
  ENTERPRISE: {
    name: 'Enterprise',
    price: -1, // custom
    seats: -1,
    projects: -1,
    storage: 'Unlimited',
    features: ['Everything in Professional', 'SSO/SAML', 'Dedicated support', 'Custom integrations', 'SLA guarantee', 'On-premise option'],
  },
} as const;

export const FILE_SIZE_LIMITS = {
  AVATAR: 5 * 1024 * 1024, // 5MB
  DOCUMENT: 50 * 1024 * 1024, // 50MB
  IMAGE: 10 * 1024 * 1024, // 10MB
} as const;
